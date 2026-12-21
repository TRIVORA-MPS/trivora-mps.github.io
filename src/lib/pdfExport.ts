import type { ProjectInquiryPayload } from './inquiryApi';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildBriefPlainText(data: ProjectInquiryPayload, referenceId?: string): string {
  const lines = [
    'TRIVORA — Project Requirement Brief',
    '====================================',
    referenceId ? `Reference ID: ${referenceId}` : 'Status: Prepared Locally (Not Yet Transmitted)',
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    '1. Client Information',
    `   Name: ${data.clientName || '—'}`,
    `   Email: ${data.email || '—'}`,
    data.phone ? `   Phone: ${data.phone}` : null,
    data.company ? `   Company: ${data.company}` : null,
    data.existingWebsite ? `   Existing Website: ${data.existingWebsite}` : null,
    data.country ? `   Country: ${data.country}` : null,
    `   Preferred Contact: ${data.preferredContact}`,
    '',
    '2. Project Type',
    `   ${data.projectTypes.join(', ') || '—'}`,
    data.projectTypeOther ? `   Other Details: ${data.projectTypeOther}` : null,
    '',
    '3. Project Overview',
    `   Project Name: ${data.projectName || '—'}`,
    `   Description: ${data.projectDescription || '—'}`,
    data.mainProblem ? `   Main Problem: ${data.mainProblem}` : null,
    data.targetAudience ? `   Target Audience: ${data.targetAudience}` : null,
    data.projectGoals ? `   Goals: ${data.projectGoals}` : null,
    data.existingSolution ? `   Existing Solution: ${data.existingSolution}` : null,
    data.referenceWebsites ? `   References: ${data.referenceWebsites}` : null,
    data.additionalRequirements ? `   Additional Requirements: ${data.additionalRequirements}` : null,
    '',
    '4. Features & Functionality',
    `   Essential: ${data.essentialFeatures.join(', ') || 'None specified'}`,
    `   Optional: ${data.optionalFeatures.join(', ') || 'None specified'}`,
    data.otherFeatures ? `   Other Features: ${data.otherFeatures}` : null,
    '',
    '5. Design Preferences',
    `   Visual Styles: ${data.visualStyles.join(', ') || 'Open to suggestions'}`,
    data.colorPalette ? `   Color Palette: ${data.colorPalette}` : null,
    `   Existing Logo: ${data.hasLogo || '—'}`,
    `   Brand Guidelines: ${data.hasBrandGuidelines || '—'}`,
    `   Animation Preference: ${data.animationPreference || '—'}`,
    data.designReferences ? `   Design References: ${data.designReferences}` : null,
    data.designInstructions ? `   Design Notes: ${data.designInstructions}` : null,
    '',
    '6. Budget & Timeline',
    `   Budget Preference: ${data.budgetRange || '—'}`,
    `   Expected Timeline: ${data.timeline || '—'}`,
    data.preferredLaunchDate ? `   Preferred Launch Date: ${data.preferredLaunchDate}` : null,
    `   Delivery Support: ${data.deliverySupport.join(', ') || 'None selected'}`,
  ];

  return lines.filter((line): line is string => line !== null).join('\n');
}

/**
 * Opens a clean monochrome print-to-PDF sheet containing the structured project brief.
 */
export function openPrintableBriefPdf(data: ProjectInquiryPayload, referenceId?: string): void {
  const win = window.open('', '_blank', 'width=900,height=1000');
  if (!win) return;

  const row = (label: string, val: string) =>
    val
      ? `<div class="row"><div class="label">${escapeHtml(label)}</div><div class="val">${escapeHtml(val)}</div></div>`
      : '';

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>TRIVORA Project Brief${referenceId ? ` — ${escapeHtml(referenceId)}` : ''}</title>
  <style>
    body { font-family: Inter, Arial, sans-serif; color: #080808; margin: 48px; line-height: 1.55; }
    header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #080808; padding-bottom: 18px; margin-bottom: 28px; }
    .brand { font-size: 22px; font-weight: 700; letter-spacing: 0.24em; }
    .meta { font-size: 11px; color: #52525B; text-align: right; }
    h2 { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #52525B; border-bottom: 1px solid #E4E4E7; padding-bottom: 6px; margin: 26px 0 12px; }
    .row { display: grid; grid-template-columns: 180px 1fr; gap: 16px; padding: 5px 0; font-size: 13px; }
    .label { color: #71717A; font-weight: 500; }
    .val { color: #080808; white-space: pre-wrap; }
    footer { margin-top: 40px; padding-top: 14px; border-top: 1px solid #E4E4E7; font-size: 11px; color: #71717A; }
    @media print { body { margin: 24px; } }
  </style>
</head>
<body>
  <header>
    <div class="brand">TRIVORA</div>
    <div class="meta">
      <div>PROJECT REQUIREMENT BRIEF</div>
      <div>${referenceId ? `Ref: ${escapeHtml(referenceId)}` : 'Draft Brief — Not Yet Submitted'}</div>
      <div>${new Date().toLocaleDateString()}</div>
    </div>
  </header>

  <h2>01 — Client Information</h2>
  ${row('Full Name', data.clientName)}
  ${row('Email', data.email)}
  ${row('Phone', data.phone)}
  ${row('Company', data.company)}
  ${row('Existing Website', data.existingWebsite)}
  ${row('Country', data.country)}
  ${row('Preferred Contact', data.preferredContact)}

  <h2>02 — Project Scope</h2>
  ${row('Selected Types', data.projectTypes.join(', '))}
  ${row('Other Details', data.projectTypeOther)}

  <h2>03 — Project Overview</h2>
  ${row('Project Name', data.projectName)}
  ${row('Description', data.projectDescription)}
  ${row('Main Problem', data.mainProblem)}
  ${row('Target Audience', data.targetAudience)}
  ${row('Goals', data.projectGoals)}
  ${row('Existing Solution', data.existingSolution)}
  ${row('Reference Sites', data.referenceWebsites)}
  ${row('Additional Notes', data.additionalRequirements)}

  <h2>04 — Features & Functionality</h2>
  ${row('Essential Features', data.essentialFeatures.join(', '))}
  ${row('Optional Features', data.optionalFeatures.join(', '))}
  ${row('Other Features', data.otherFeatures)}

  <h2>05 — Design Preferences</h2>
  ${row('Visual Styles', data.visualStyles.join(', '))}
  ${row('Color Palette', data.colorPalette)}
  ${row('Existing Logo', data.hasLogo)}
  ${row('Brand Guidelines', data.hasBrandGuidelines)}
  ${row('Animation Style', data.animationPreference)}
  ${row('Design References', data.designReferences)}
  ${row('Design Notes', data.designInstructions)}

  <h2>06 — Budget & Timeline</h2>
  ${row('Budget Preference', data.budgetRange)}
  ${row('Timeline', data.timeline)}
  ${row('Launch Date', data.preferredLaunchDate)}
  ${row('Support Requested', data.deliverySupport.join(', '))}

  <footer>TRIVORA — Your Vision. Our Engineering. · Budget ranges and timelines indicate client preferences, not binding quotations.</footer>
  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`;

  win.document.write(html);
  win.document.close();
}

export function exportInquiriesCsv(
  rows: Array<{
    reference_id: string;
    created_at: string;
    status: string;
    client_name: string;
    email: string;
    phone: string | null;
    company: string | null;
    project_name: string;
    project_categories: string[];
    budget_range: string | null;
    timeline: string | null;
    assigned_founder: string | null;
  }>
): void {
  const headers = [
    'Reference ID',
    'Submitted At',
    'Status',
    'Client Name',
    'Email',
    'Phone',
    'Company',
    'Project Name',
    'Categories',
    'Budget',
    'Timeline',
    'Assigned Founder',
  ];
  const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const csvLines = [
    headers.map(escapeCsv).join(','),
    ...rows.map((r) =>
      [
        r.reference_id,
        r.created_at,
        r.status,
        r.client_name,
        r.email,
        r.phone ?? '',
        r.company ?? '',
        r.project_name,
        r.project_categories.join('; '),
        r.budget_range ?? '',
        r.timeline ?? '',
        r.assigned_founder ?? '',
      ]
        .map(escapeCsv)
        .join(',')
    ),
  ];

  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `trivora-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
