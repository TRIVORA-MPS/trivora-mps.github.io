# TRIVORA V2 — Multi-Page Digital Agency Website

> **Three Minds. One Vision.**  
> **Your Vision. Our Engineering.**  
> *Innovation Begins Here.*

Production-ready multi-page website and client requirement portal for **TRIVORA**, built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **React Router (`HashRouter`)**, and optional **Supabase** backend integration.

- Live GitHub Pages URL: `https://trivora-mps.github.io/`
- Intended custom domain: `https://trivora.company/`
- Repository: `TRIVORA-MPS/trivora-mps.github.io`

---

## Multi-Page Routes

All routes use `HashRouter` for zero refresh 404 errors on GitHub Pages with route-level code splitting:

- `/#/` — Home (brushed-titanium sculptural hero, alternating obsidian/platinum chapters)
- `/#/about` — About TRIVORA (editorial atrium photo, vision, mission, convergence artwork)
- `/#/services` — Services overview & alternating showcase
- `/#/services/:slug` — Dedicated detail page for all 8 services (auto-preselects portal)
- `/#/process` — 6-stage lifecycle with sticky visual showcase
- `/#/projects` — Filterable showcase with studio product mockups (`Concept Project` / `Internal Prototype`)
- `/#/projects/:slug` — Dedicated case study pages
- `/#/founders` — Equal-prominence founders overview
- `/#/founders/:slug` — Dedicated founder profile with biography and social links
- `/#/contact` — Two-column general inquiry page & FAQ accordion
- `/#/start-project` — 7-step split-screen Client Project Requirement Portal (INR budgets, dynamic features, style previews, PDF export)
- `/#/admin` — Protected Founder Admin Dashboard (server-enforced Supabase Auth + RLS)
- `/#/privacy` & `/#/terms` — Legal pages
- Custom `404` page for unknown routes

---

## Local Development

```bash
npm install
cp .env.example .env.local # optional: add Supabase anon credentials
npm run dev
```

Type-check and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Supabase Backend Setup (Real Inquiry Portal & Founder Dashboard)

The public website runs cleanly as a static site on GitHub Pages. When Supabase is not configured, the portal and dashboard honestly inform visitors and let clients download/print or copy their structured project brief instead of faking success.

### 1. Run Database Migration & RLS Policies
Open your Supabase project → **SQL Editor** → run:
```
supabase/migrations/001_trivora_inquiries.sql
```
This creates `public.trivora_admins` and `public.trivora_inquiries` with strict Row Level Security:
- Anonymous visitors **cannot** read, edit, or delete submitted inquiries.
- Only authorized founders listed in `public.trivora_admins` can view/update inquiries inside `/#/admin`.

### 2. Deploy the Secure Edge Function
```bash
supabase functions deploy submit-inquiry --no-verify-jwt
```
Optional Edge Function secrets:
- `ALLOWED_ORIGINS` (comma-separated, e.g. `https://trivora-mps.github.io,https://trivora.company`)
- `RESEND_API_KEY` (optional email notifications)
- `NOTIFY_TO_EMAIL` & `NOTIFY_FROM_EMAIL`

### 3. Configure Authorized Founder Accounts
1. In Supabase → **Authentication → Users**, create accounts for **Shri Nithish**, **Pavinesh**, and **Murasoli** (never hardcode passwords in the repo).
2. Insert their Auth UUIDs into `public.trivora_admins`:
```sql
INSERT INTO public.trivora_admins (user_id, founder_name, email) VALUES
  ('<shri-nithish-uuid>', 'Shri Nithish', '<email>'),
  ('<pavinesh-uuid>', 'Pavinesh', '<email>'),
  ('<murasoli-uuid>', 'Murasoli', '<email>');
```

### 4. Optional Private File Uploads
Create a **PRIVATE** Storage bucket named `inquiry-attachments` in Supabase, then set repository variable `VITE_ENABLE_ATTACHMENTS=true`.

### 5. Set GitHub Actions Repository Variables
In GitHub → **Settings → Secrets and variables → Actions → Variables**:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY` *(public anon key only — NEVER add `service_role` keys to frontend variables!)*
- `VITE_INQUIRY_FUNCTION_NAME` (default: `submit-inquiry`)
- `VITE_ENABLE_ATTACHMENTS` (`true` or `false`)

---

## Visual Assets Replacement

High-resolution studio assets live in `public/images/`:
- `hero-sculpture.jpg` — Homepage brushed-titanium tri-convergence sculpture
- `about-atrium.jpg` — About page architectural photograph
- `process-titanium.jpg` — Process page machined titanium geometry
- `project-ops-laptop.jpg` — Operations Command Architecture concept visual
- `project-ai-mobile.jpg` — Intelligent Document Flow prototype visual
- `project-editorial-desktop.jpg` — Editorial Digital Flagship concept visual

Replace any image file with a verified real screenshot or photograph keeping the same filename (or updating `src/data/projects.ts` and `src/data/founders.ts`).

---

## GitHub Pages & Custom Domain (`trivora.company`)

- Push to `main` triggers `.github/workflows/deploy.yml` (Node 22, `npm ci`, `npm run typecheck`, `npm run build`, deploy `./dist`).
- Ensure **Settings → Pages → Source** is set to **GitHub Actions**.
- Only configure `trivora.company` DNS (`A` records to GitHub Pages IPs + `www` `CNAME` to `trivora-mps.github.io`) and **Enforce HTTPS** after the domain is registered and verified.
