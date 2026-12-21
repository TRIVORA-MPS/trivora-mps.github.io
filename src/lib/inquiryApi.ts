import { SITE_CONFIG } from '../config/site';
import { getSupabaseClient, isSupabaseConfigured } from './supabase';
import type { ContactMethod, InquiryStatus } from '../data/portal';

export interface ProjectInquiryPayload {
  // Honeypot spam field (must stay empty)
  websiteHoneypot?: string;
  clientName: string;
  email: string;
  phone: string;
  company: string;
  existingWebsite: string;
  country: string;
  preferredContact: ContactMethod;
  projectTypes: string[];
  projectTypeOther: string;
  projectName: string;
  projectDescription: string;
  mainProblem: string;
  targetAudience: string;
  projectGoals: string;
  existingSolution: string;
  referenceWebsites: string;
  additionalRequirements: string;
  essentialFeatures: string[];
  optionalFeatures: string[];
  otherFeatures: string;
  visualStyles: string[];
  colorPalette: string;
  hasLogo: string;
  hasBrandGuidelines: string;
  designReferences: string;
  animationPreference: string;
  designInstructions: string;
  budgetRange: string;
  timeline: string;
  preferredLaunchDate: string;
  deliverySupport: string[];
  privacyConsent: boolean;
  attachmentNames?: string[];
  idempotencyKey: string;
}

export interface SubmissionResult {
  status: 'success' | 'unconfigured' | 'error';
  referenceId?: string;
  message: string;
}

export async function submitProjectInquiry(
  payload: ProjectInquiryPayload,
  attachmentFiles: File[] = []
): Promise<SubmissionResult> {
  if (!isSupabaseConfigured()) {
    return {
      status: 'unconfigured',
      message:
        'Live submission backend (Supabase) is not yet configured on this deployment. Your requirements remain safely in your browser — download or print your project brief below.',
    };
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      status: 'unconfigured',
      message: 'Backend client unavailable.',
    };
  }

  // Optional attachment upload only when explicitly enabled with a private bucket
  const uploadedPaths: string[] = [];
  if (SITE_CONFIG.supabase.enableAttachments && attachmentFiles.length > 0) {
    const allowedTypes = new Set([
      'application/pdf',
      'image/png',
      'image/jpeg',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]);
    for (const file of attachmentFiles) {
      if (!allowedTypes.has(file.type) || file.size > 10 * 1024 * 1024) {
        return {
          status: 'error',
          message: `Attachment "${file.name}" rejected. Only PDF, PNG, JPG or DOCX up to 10 MB are accepted.`,
        };
      }
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const path = `${payload.idempotencyKey}/${Date.now()}-${safeName}`;
      const { error: uploadError } = await client.storage
        .from('inquiry-attachments')
        .upload(path, file, { upsert: false });
      if (uploadError) {
        return {
          status: 'error',
          message: `Could not upload "${file.name}". Please remove the attachment or retry.`,
        };
      }
      uploadedPaths.push(path);
    }
  }

  try {
    const { data, error } = await client.functions.invoke(SITE_CONFIG.supabase.inquiryFunctionName, {
      body: {
        ...payload,
        attachmentRefs: uploadedPaths,
      },
    });

    if (error) {
      return {
        status: 'error',
        message: error.message || 'Submission could not be delivered. Please retry.',
      };
    }

    if (!data?.referenceId) {
      return {
        status: 'error',
        message: 'Unexpected server response. No confirmation ID was returned.',
      };
    }

    return {
      status: 'success',
      referenceId: data.referenceId as string,
      message: 'Thank you for sharing your project requirements with TRIVORA. Your inquiry has been received.',
    };
  } catch (err) {
    return {
      status: 'error',
      message:
        err instanceof Error
          ? `Network error while submitting (${err.message}). Your form data is preserved.`
          : 'Network error while submitting. Your form data is preserved.',
    };
  }
}

export interface GeneralContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  websiteHoneypot?: string;
}

export async function submitGeneralContact(
  payload: GeneralContactPayload
): Promise<SubmissionResult> {
  if (!isSupabaseConfigured()) {
    return {
      status: 'unconfigured',
      message:
        'Live contact delivery is not yet configured on this deployment. You can copy your message below or configure Supabase environment variables.',
    };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { status: 'unconfigured', message: 'Backend client unavailable.' };
  }

  try {
    const { data, error } = await client.functions.invoke(SITE_CONFIG.supabase.inquiryFunctionName, {
      body: {
        kind: 'general',
        ...payload,
      },
    });
    if (error) {
      return { status: 'error', message: error.message || 'Message could not be sent.' };
    }
    return {
      status: 'success',
      referenceId: data?.referenceId as string | undefined,
      message: 'Your message has been received by TRIVORA.',
    };
  } catch (err) {
    return {
      status: 'error',
      message: err instanceof Error ? err.message : 'Unable to reach submission service.',
    };
  }
}

export interface AdminInquiryRecord {
  id: string;
  reference_id: string;
  client_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  country: string | null;
  preferred_contact: string | null;
  project_categories: string[];
  project_name: string;
  project_description: string;
  required_features: {
    essential?: string[];
    optional?: string[];
    other?: string;
  } | null;
  design_preferences: Record<string, unknown> | null;
  budget_range: string | null;
  timeline: string | null;
  delivery_support: string[];
  attachment_refs: string[];
  status: InquiryStatus;
  assigned_founder: string | null;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}
