-- TRIVORA V2 — Supabase Database Schema & Row Level Security
-- Run this migration in your Supabase SQL Editor (or via `supabase db push`).

-- 1. Authorized founder accounts table (server-enforced authorization for /admin dashboard)
CREATE TABLE IF NOT EXISTS public.trivora_admins (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  founder_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.trivora_admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view own admin record"
  ON public.trivora_admins
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 2. Main client inquiries table
CREATE TABLE IF NOT EXISTS public.trivora_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT UNIQUE NOT NULL,
  idempotency_key TEXT UNIQUE,
  kind TEXT NOT NULL DEFAULT 'project' CHECK (kind IN ('project', 'general')),

  -- Client information
  client_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  existing_website TEXT,
  country TEXT,
  preferred_contact TEXT DEFAULT 'Email',

  -- Project scope
  project_categories TEXT[] NOT NULL DEFAULT '{}',
  project_type_other TEXT,
  project_name TEXT NOT NULL,
  project_description TEXT NOT NULL,
  main_problem TEXT,
  target_audience TEXT,
  project_goals TEXT,
  existing_solution TEXT,
  reference_websites TEXT,
  additional_requirements TEXT,

  -- Features & preferences
  required_features JSONB NOT NULL DEFAULT '{}'::jsonb,
  design_preferences JSONB NOT NULL DEFAULT '{}'::jsonb,

  -- Planning
  budget_range TEXT,
  timeline TEXT,
  preferred_launch_date DATE,
  delivery_support TEXT[] NOT NULL DEFAULT '{}',
  attachment_refs TEXT[] NOT NULL DEFAULT '{}',

  -- Internal management (only modifiable by authorized founders)
  status TEXT NOT NULL DEFAULT 'New' CHECK (
    status IN (
      'New',
      'Under Review',
      'Contacted',
      'Quotation Prepared',
      'Accepted',
      'In Development',
      'Completed',
      'Declined'
    )
  ),
  assigned_founder TEXT CHECK (
    assigned_founder IS NULL OR assigned_founder IN ('Shri Nithish', 'Pavinesh', 'Murasoli')
  ),
  internal_notes TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Keep updated_at current automatically
CREATE OR REPLACE FUNCTION public.trivora_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_trivora_inquiries_updated_at ON public.trivora_inquiries;
CREATE TRIGGER trg_trivora_inquiries_updated_at
  BEFORE UPDATE ON public.trivora_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.trivora_set_updated_at();

-- Strict Row Level Security:
-- Anonymous visitors CANNOT read, insert directly, update, or delete inquiries.
-- Public submissions go exclusively through the `submit-inquiry` Edge Function (using service role).
ALTER TABLE public.trivora_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authorized founders can view inquiries"
  ON public.trivora_inquiries
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.trivora_admins a WHERE a.user_id = auth.uid()
    )
  );

CREATE POLICY "Authorized founders can update inquiries"
  ON public.trivora_inquiries
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.trivora_admins a WHERE a.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.trivora_admins a WHERE a.user_id = auth.uid()
    )
  );

-- Optional private bucket for project attachments (create manually as PRIVATE bucket named `inquiry-attachments`)
-- Anonymous users may only upload into fresh paths (never list or read).
-- Only authenticated founders may read/download attachments.
CREATE POLICY "Founders can read private inquiry attachments"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'inquiry-attachments'
    AND EXISTS (SELECT 1 FROM public.trivora_admins a WHERE a.user_id = auth.uid())
  );

CREATE POLICY "Public can upload inquiry attachments only"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'inquiry-attachments'
    AND (storage.extension(name) IN ('pdf', 'png', 'jpg', 'jpeg', 'docx'))
  );

-- Helpful index for dashboard filtering & sorting
CREATE INDEX IF NOT EXISTS idx_trivora_inquiries_created_at
  ON public.trivora_inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_trivora_inquiries_status
  ON public.trivora_inquiries (status);
