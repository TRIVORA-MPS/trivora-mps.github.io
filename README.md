# TRIVORA — Official Corporate Website

> **Your Vision. Our Engineering.**  
> *Innovation Begins Here.*

Production-ready static corporate website for **TRIVORA**, built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, configured for automated deployment via **GitHub Pages**.

- Initial hosting URL: `https://trivora-mps.github.io/`
- Intended custom domain: `https://trivora.company/`
- Repository: `TRIVORA-MPS/trivora-mps.github.io`

---

## Local Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Editable Configuration & Content

All brand metadata, founding team profiles, service descriptions, projects, technologies, FAQs, and contact settings live in centralized files so updates never require editing layout components:

- `src/config/site.ts` — Company name, taglines, contact details, social links, and project inquiry endpoint.
- `src/data/founders.ts` — Founding team profiles (`Shri Nithish`, `Pavinesh`, `Murasoli`, all Co-Founders with equal visual weight). Add portrait URLs (`public/founders/...`), bios, LinkedIn, and GitHub links when ready.
- `src/data/services.ts` — Capabilities, expandable scope details, and inquiry category mappings.
- `src/data/requirements.ts` — Interactive requirement selector options and workflow stages.
- `src/data/process.ts` — Six-stage development timeline (`Discover` → `Deliver`).
- `src/data/projects.ts` — Project showcase entries (transparently labeled `Concept Exploration` until real client case studies are published).
- `src/data/technologies.ts` — Categorized technology stack (editable as tools evolve).
- `src/data/principles.ts` — Brand philosophy principles, core values, and "Why Choose TRIVORA" items.
- `src/data/faq.ts` — FAQ accordion content.
- `src/data/legal.ts` — Privacy Policy and Terms of Service notices.

---

## Enabling Live Project Inquiry Submission

The 5-step inquiry form works end-to-end on static hosting using an external HTTPS endpoint. When unconfigured, it clearly notifies visitors that live submission is disabled and lets them copy a structured brief.

To enable live delivery:

1. Create a form endpoint using a static-compatible service such as **Formspree** (`https://formspree.io/f/yourFormId`) or **Web3Forms** (`https://api.web3forms.com/submit`).
2. Either set the URL in `src/config/site.ts`:
   ```ts
   inquiry: {
     endpoint: 'https://formspree.io/f/yourFormId',
     web3FormsAccessKey: '',
   }
   ```
   **OR** configure repository secrets/variables (`VITE_INQUIRY_ENDPOINT`, optional `VITE_WEB3FORMS_KEY`) and pass them in `.github/workflows/deploy.yml` during `npm run build`.
3. Push to `main`.

---

## GitHub Pages Deployment

The included workflow at `.github/workflows/deploy.yml` runs on every push to `main`:

1. Installs dependencies (`npm ci`)
2. Runs TypeScript checking (`npm run typecheck`)
3. Builds the production site (`npm run build`)
4. Uploads `./dist` and deploys to GitHub Pages

### First-Time Repository Setup

In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.

---

## Connecting the Custom Domain (`trivora.company`)

> **Important:** Only activate the custom domain after `trivora.company` is registered and DNS records are configured and verified.

1. At your DNS provider, configure:
   - **A records** for `@` pointing to GitHub Pages IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **CNAME record** for `www` pointing to `trivora-mps.github.io`.
2. In GitHub: **Settings → Pages → Custom domain**, enter `trivora.company` and click **Save** (or add `public/CNAME` containing `trivora.company`).
3. Wait for DNS verification, then enable **Enforce HTTPS**.
4. Update canonical URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` from `https://trivora-mps.github.io/` to `https://trivora.company/`.
