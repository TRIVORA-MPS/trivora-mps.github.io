import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Download,
  Loader2,
  LogOut,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { AdminInquiryRecord } from '../lib/inquiryApi';
import { exportInquiriesCsv } from '../lib/pdfExport';
import { INQUIRY_STATUSES, type InquiryStatus } from '../data/portal';
import { FOUNDERS } from '../data/founders';
import { TrivoraMark } from '../components/TrivoraMark';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AdminDashboardPage() {
  usePageMeta({
    title: 'Founder Portal — TRIVORA',
    description: 'Authenticated TRIVORA founder administration workspace.',
  });

  const configured = isSupabaseConfigured();
  const client = getSupabaseClient();

  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(configured);
  const [isAuthorized, setIsAuthorized] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selected, setSelected] = useState<AdminInquiryRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!client) return;
    client.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: sub } = client.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => sub.subscription.unsubscribe();
  }, [client]);

  useEffect(() => {
    if (!client || !session) {
      setIsAuthorized(false);
      setInquiries([]);
      return;
    }

    const loadData = async () => {
      setLoadingRows(true);
      // Server-enforced authorization check against trivora_admins via RLS
      const { data: adminRow } = await client
        .from('trivora_admins')
        .select('user_id, founder_name')
        .eq('user_id', session.user.id)
        .maybeSingle();

      if (!adminRow) {
        setIsAuthorized(false);
        setLoadingRows(false);
        return;
      }

      setIsAuthorized(true);
      const { data: rows } = await client
        .from('trivora_inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      setInquiries((rows as AdminInquiryRecord[]) ?? []);
      setLoadingRows(false);
    };

    loadData();
  }, [client, session]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!client) return;
    setLoginError('');
    setSigningIn(true);
    const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
    setSigningIn(false);
    if (error) setLoginError(error.message);
  };

  const handleLogout = async () => {
    if (!client) return;
    await client.auth.signOut();
    setSelected(null);
  };

  const handleUpdateInquiry = async (
    id: string,
    updates: Partial<Pick<AdminInquiryRecord, 'status' | 'assigned_founder' | 'internal_notes'>>
  ) => {
    if (!client) return;
    setSaving(true);
    const { data, error } = await client
      .from('trivora_inquiries')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    setSaving(false);

    if (!error && data) {
      const updated = data as AdminInquiryRecord;
      setInquiries((prev) => prev.map((row) => (row.id === id ? updated : row)));
      if (selected?.id === id) setSelected(updated);
    }
  };

  const filtered = inquiries.filter((row) => {
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.reference_id.toLowerCase().includes(q) ||
      row.client_name.toLowerCase().includes(q) ||
      row.email.toLowerCase().includes(q) ||
      row.project_name.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  // Backend unconfigured state — honest & zero fake records
  if (!configured) {
    return (
      <div className="min-h-screen bg-[#050505] pt-28 pb-24 flex items-center">
        <div className="section-container max-w-2xl">
          <div className="border border-[#262626] bg-[#0B0B0B] p-8 sm:p-12 space-y-6">
            <div className="flex items-center gap-3 text-white">
              <AlertCircle className="w-5 h-5" />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase">
                Founder Portal — Backend Not Configured
              </span>
            </div>
            <h1 className="font-display text-3xl font-semibold text-white">
              Connect Supabase to enable the Founder Dashboard.
            </h1>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              This dashboard is protected by server-enforced Supabase Auth and Row Level Security
              for <strong>Shri Nithish</strong>, <strong>Pavinesh</strong>, and{' '}
              <strong>Murasoli</strong>. No mock records, demo passwords, or fake stats are shown.
            </p>
            <ol className="space-y-2 text-xs text-[#D4D4D8] list-decimal list-inside bg-[#111111] border border-[#1E1E1E] p-5 font-mono">
              <li>Create a Supabase project and run supabase/migrations/001_trivora_inquiries.sql</li>
              <li>Deploy supabase/functions/submit-inquiry</li>
              <li>Create auth users for the 3 founders &amp; insert their UUIDs in public.trivora_admins</li>
              <li>Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY at build time</li>
            </ol>
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-[#3F3F46] hover:border-white px-5 py-2.5 text-xs font-mono uppercase tracking-[0.14em] text-white"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-white" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-[#050505] pt-28 pb-24 flex items-center">
        <div className="section-container max-w-md">
          <form
            onSubmit={handleLogin}
            className="border border-[#262626] bg-[#0B0B0B] p-8 sm:p-10 space-y-6"
          >
            <div className="flex items-center gap-3">
              <TrivoraMark size={24} />
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#A1A1AA]">
                Authorized Founders Only
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Founder Sign In
            </h1>

            <div>
              <label htmlFor="ad-email" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] mb-2">
                Email
              </label>
              <input
                id="ad-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#111111] border border-[#262626] focus:border-white px-4 py-3 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="ad-pass" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] mb-2">
                Password
              </label>
              <input
                id="ad-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#111111] border border-[#262626] focus:border-white px-4 py-3 text-sm text-white outline-none"
              />
            </div>

            {loginError && <p className="text-xs text-white border-l-2 border-white pl-3">{loginError}</p>}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] py-3 text-sm font-medium cursor-pointer"
            >
              {signingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#050505] pt-28 flex items-center justify-center px-6">
        <div className="border border-[#262626] bg-[#0B0B0B] p-10 max-w-md text-center space-y-5">
          <h1 className="font-display text-2xl font-medium text-white">Access Restricted</h1>
          <p className="text-sm text-[#A1A1AA]">
            This account is authenticated but not registered in <code>public.trivora_admins</code>.
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 border border-[#3F3F46] hover:border-white px-5 py-2.5 text-sm text-white cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-28 pb-20">
      <div className="section-container space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#1E1E1E]">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A] mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span>Authenticated Founder Workspace</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Client Inquiries ({inquiries.length})
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => exportInquiriesCsv(filtered)}
              className="inline-flex items-center gap-2 border border-[#2E2E2E] hover:border-white px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] text-white cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border border-[#2E2E2E] hover:border-white px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] text-[#A1A1AA] hover:text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reference ID, client, email or project..."
              className="w-full bg-[#0E0E0E] border border-[#262626] focus:border-white pl-10 pr-4 py-2.5 text-sm text-white outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0E0E0E] border border-[#262626] focus:border-white px-4 py-2.5 text-sm text-white outline-none"
          >
            <option value="All" className="bg-[#111111]">All Statuses</option>
            {INQUIRY_STATUSES.map((s) => (
              <option key={s} value={s} className="bg-[#111111]">{s}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="border border-[#1E1E1E] bg-[#0B0B0B] overflow-x-auto">
          {loadingRows ? (
            <div className="p-16 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-white" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-14 text-center text-sm text-[#71717A]">
              No matching inquiries in the database yet.
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#1E1E1E] font-mono text-[10px] tracking-[0.16em] uppercase text-[#71717A]">
                  <th className="p-4">Reference</th>
                  <th className="p-4">Client</th>
                  <th className="p-4">Project</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Owner</th>
                  <th className="p-4">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                {filtered.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => {
                      setSelected(row);
                      setNotesDraft(row.internal_notes ?? '');
                    }}
                    className="hover:bg-[#141414] cursor-pointer transition-colors"
                  >
                    <td className="p-4 font-mono text-xs text-white whitespace-nowrap">
                      {row.reference_id}
                    </td>
                    <td className="p-4">
                      <span className="block text-white">{row.client_name}</span>
                      <span className="block text-xs text-[#71717A]">{row.email}</span>
                    </td>
                    <td className="p-4 text-[#D4D4D8]">{row.project_name}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 border border-[#2E2E2E] font-mono text-[10px] uppercase tracking-[0.12em] text-[#E4E4E7]">
                        {row.status}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-[#A1A1AA]">{row.assigned_founder || 'Unassigned'}</td>
                    <td className="p-4 font-mono text-xs text-[#71717A] whitespace-nowrap">
                      {new Date(row.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Detail Slide-over */}
      {selected && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <div className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative z-10 w-full max-w-xl bg-[#0D0D0D] border-l border-[#262626] h-full overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1E1E1E]">
              <div>
                <span className="font-mono text-[11px] text-[#71717A]">{selected.reference_id}</span>
                <h2 className="font-display text-2xl font-medium text-white mt-1">
                  {selected.project_name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close inquiry details"
                className="w-9 h-9 border border-[#262626] flex items-center justify-center text-[#A1A1AA] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] mb-1.5">
                  Status
                </label>
                <select
                  value={selected.status}
                  disabled={saving}
                  onChange={(e) =>
                    handleUpdateInquiry(selected.id, { status: e.target.value as InquiryStatus })
                  }
                  className="w-full bg-[#141414] border border-[#2E2E2E] px-3 py-2 text-xs text-white outline-none"
                >
                  {INQUIRY_STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-[#141414]">{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] mb-1.5">
                  Assigned Founder
                </label>
                <select
                  value={selected.assigned_founder ?? ''}
                  disabled={saving}
                  onChange={(e) =>
                    handleUpdateInquiry(selected.id, {
                      assigned_founder: e.target.value || null,
                    })
                  }
                  className="w-full bg-[#141414] border border-[#2E2E2E] px-3 py-2 text-xs text-white outline-none"
                >
                  <option value="" className="bg-[#141414]">Unassigned</option>
                  {FOUNDERS.map((f) => (
                    <option key={f.id} value={f.name} className="bg-[#141414]">{f.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[#D4D4D8] border-t border-[#1E1E1E] pt-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] block">Client</span>
                {selected.client_name} · {selected.email} {selected.phone ? `· ${selected.phone}` : ''}
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] block">Categories</span>
                {selected.project_categories.join(', ') || '—'}
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] block">Description</span>
                <p className="mt-1 whitespace-pre-wrap text-[#A1A1AA]">{selected.project_description}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] block">Budget &amp; Timeline</span>
                {selected.budget_range || '—'} · {selected.timeline || '—'}
              </div>
            </div>

            <div className="border-t border-[#1E1E1E] pt-5 space-y-3">
              <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                Private Internal Notes
              </label>
              <textarea
                rows={4}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                className="w-full bg-[#141414] border border-[#262626] focus:border-white px-3.5 py-2.5 text-sm text-white outline-none resize-y"
              />
              <button
                type="button"
                disabled={saving}
                onClick={() => handleUpdateInquiry(selected.id, { internal_notes: notesDraft })}
                className="inline-flex items-center gap-2 bg-white text-[#050505] hover:bg-[#E4E4E7] px-5 py-2 text-xs font-medium cursor-pointer"
              >
                {saving ? 'Saving…' : 'Save Internal Notes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
