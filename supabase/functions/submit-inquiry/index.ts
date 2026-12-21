// TRIVORA V2 — Secure Inquiry Submission Edge Function (Supabase / Deno)
// Deploy with: supabase functions deploy submit-inquiry --no-verify-jwt
// Required Edge Function secrets:
//   SUPABASE_URL (auto-provided)
//   SUPABASE_SERVICE_ROLE_KEY (auto-provided)
// Optional secrets:
//   ALLOWED_ORIGINS (comma-separated, e.g. "https://trivora-mps.github.io,https://trivora.company")
//   RESEND_API_KEY (optional email notification provider)
//   NOTIFY_TO_EMAIL (optional destination founder notification address)
//   NOTIFY_FROM_EMAIL (optional verified sender address)

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const DEFAULT_ORIGINS = [
  'https://trivora-mps.github.io',
  'https://trivora.company',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
];

function getCorsHeaders(origin: string | null) {
  const configured = (Deno.env.get('ALLOWED_ORIGINS') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const allowed = configured.length > 0 ? configured : DEFAULT_ORIGINS;
  const allowOrigin = origin && allowed.includes(origin) ? origin : allowed[0];

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, maxLen);
}

function cleanStringArray(value: unknown, maxItems = 30, maxLen = 120): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => cleanText(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function generateReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomBytes = crypto.getRandomValues(new Uint8Array(3));
  const code = Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `TRV-${datePart}-${code}`;
}

// Simple per-instance rate limiter (pair with Cloudflare/edge WAF for high traffic)
const rateMap = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, maxRequests = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count += 1;
  return true;
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  const headers = getCorsHeaders(origin);

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
  }

  const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!checkRateLimit(clientIp)) {
    return new Response(
      JSON.stringify({ error: 'Too many submissions. Please wait a few minutes and try again.' }),
      { status: 429, headers }
    );
  }

  try {
    const body = await req.json();

    // Honeypot spam guard
    if (cleanText(body?.websiteHoneypot, 200).length > 0) {
      return new Response(JSON.stringify({ error: 'Rejected spam payload.' }), {
        status: 400,
        headers,
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(JSON.stringify({ error: 'Server configuration incomplete.' }), {
        status: 500,
        headers,
      });
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const kind = body?.kind === 'general' ? 'general' : 'project';

    const clientName = cleanText(kind === 'general' ? body?.fullName : body?.clientName, 140);
    const email = cleanText(body?.email, 180).toLowerCase();

    if (!clientName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: 'Valid name and email address are required.' }), {
        status: 400,
        headers,
      });
    }

    const idempotencyKey = cleanText(body?.idempotencyKey, 120) || null;
    if (idempotencyKey) {
      const { data: existing } = await supabase
        .from('trivora_inquiries')
        .select('reference_id')
        .eq('idempotency_key', idempotencyKey)
        .maybeSingle();

      if (existing?.reference_id) {
        return new Response(
          JSON.stringify({ referenceId: existing.reference_id, duplicate: true }),
          { status: 200, headers }
        );
      }
    }

    const referenceId = generateReferenceId();

    const record =
      kind === 'general'
        ? {
            reference_id: referenceId,
            idempotency_key: idempotencyKey,
            kind: 'general',
            client_name: clientName,
            email,
            project_name: cleanText(body?.subject, 180) || 'General Inquiry',
            project_description: cleanText(body?.message, 4000),
            project_categories: ['General Inquiry'],
          }
        : {
            reference_id: referenceId,
            idempotency_key: idempotencyKey,
            kind: 'project',
            client_name: clientName,
            email,
            phone: cleanText(body?.phone, 40) || null,
            company: cleanText(body?.company, 140) || null,
            existing_website: cleanText(body?.existingWebsite, 300) || null,
            country: cleanText(body?.country, 100) || null,
            preferred_contact: cleanText(body?.preferredContact, 40) || 'Email',
            project_categories: cleanStringArray(body?.projectTypes, 20, 80),
            project_type_other: cleanText(body?.projectTypeOther, 400) || null,
            project_name: cleanText(body?.projectName, 180),
            project_description: cleanText(body?.projectDescription, 5000),
            main_problem: cleanText(body?.mainProblem, 2500) || null,
            target_audience: cleanText(body?.targetAudience, 500) || null,
            project_goals: cleanText(body?.projectGoals, 2000) || null,
            existing_solution: cleanText(body?.existingSolution, 1500) || null,
            reference_websites: cleanText(body?.referenceWebsites, 1000) || null,
            additional_requirements: cleanText(body?.additionalRequirements, 3000) || null,
            required_features: {
              essential: cleanStringArray(body?.essentialFeatures, 40, 100),
              optional: cleanStringArray(body?.optionalFeatures, 40, 100),
              other: cleanText(body?.otherFeatures, 1000),
            },
            design_preferences: {
              visualStyles: cleanStringArray(body?.visualStyles, 10, 60),
              colorPalette: cleanText(body?.colorPalette, 200),
              hasLogo: cleanText(body?.hasLogo, 60),
              hasBrandGuidelines: cleanText(body?.hasBrandGuidelines, 60),
              animationPreference: cleanText(body?.animationPreference, 80),
              designReferences: cleanText(body?.designReferences, 1000),
              designInstructions: cleanText(body?.designInstructions, 2000),
            },
            budget_range: cleanText(body?.budgetRange, 100) || null,
            timeline: cleanText(body?.timeline, 100) || null,
            preferred_launch_date: /^\d{4}-\d{2}-\d{2}$/.test(cleanText(body?.preferredLaunchDate, 20))
              ? cleanText(body?.preferredLaunchDate, 20)
              : null,
            delivery_support: cleanStringArray(body?.deliverySupport, 12, 80),
            attachment_refs: cleanStringArray(body?.attachmentRefs, 10, 300),
          };

    if (!record.project_name || record.project_description.length < 10) {
      return new Response(
        JSON.stringify({ error: 'Project title/subject and description are required.' }),
        { status: 400, headers }
      );
    }

    const { error: insertError } = await supabase.from('trivora_inquiries').insert(record);
    if (insertError) {
      return new Response(JSON.stringify({ error: 'Failed to store inquiry.' }), {
        status: 500,
        headers,
      });
    }

    // Optional Resend email notification
    const resendKey = Deno.env.get('RESEND_API_KEY');
    const notifyTo = Deno.env.get('NOTIFY_TO_EMAIL');
    const notifyFrom = Deno.env.get('NOTIFY_FROM_EMAIL') || 'TRIVORA <onboarding@resend.dev>';
    if (resendKey && notifyTo) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: notifyFrom,
          to: [notifyTo],
          subject: `[${referenceId}] New TRIVORA Inquiry — ${record.project_name}`,
          text: `Reference: ${referenceId}\nClient: ${clientName} (${email})\nProject: ${record.project_name}\n\n${record.project_description}`,
        }),
      }).catch(() => {
        // Non-blocking notification failure
      });
    }

    return new Response(JSON.stringify({ referenceId }), { status: 201, headers });
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request payload.' }), {
      status: 400,
      headers,
    });
  }
});
