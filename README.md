<<<<<<< HEAD
# RelSym website (Next.js, Vercel-ready)

Next.js 14 (App Router, plain JavaScript, no UI libraries). Visual system, palette, layout and templates are taken from `relsym-preview.html`; all copy comes from `Relsym_Website.pptx`, `Relsym_Website_Content_Brief.docx` and `RelSym_Website_Structure_Content_Outline.docx`.

## Pages

| Route | Content |
|---|---|
| `/` | Slide 1 hero + at-a-glance, slide 2 problem, **Solutions** cards (→ Fabs / Fabless / DTCO), slides 3–5 (products, use cases, advantage), Technology / Resources / About tiles, CTA |
| `/fabs` | Outline summary + slides 7–14 |
| `/fabless` | Outline summary + slides 15–24 |
| `/dtco` | Slides 25–30 |
| `/technology` | Aging mechanisms, why physics, stress & recovery, device-to-circuit chain, mission profiles, tool family |
| `/resources` | Articles, future topics, prior publications, news |
| `/about` | Company, leadership (slide 6), advisors, team, investors, **contact form + details + address** (`/about#contact`) |
| `/resources/technical-notes/[slug]` | Built but hidden (404) until `SHOW_TECH_NOTES=true` |

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

## Contact form → support@relsym.com

The form posts to `app/api/contact/route.js`, which emails **support@relsym.com** through [Resend](https://resend.com) (set as reply-to = the visitor's email). Setup:

1. Create a Resend account, add and verify the `relsym.com` domain, create an API key.
2. In Vercel → Project → Settings → Environment Variables add:
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL` e.g. `RelSym Website <website@relsym.com>` (address on the verified domain)
   - `CONTACT_TO_EMAIL` = `support@relsym.com` (default if omitted)
   - `NEXT_PUBLIC_SITE_URL` = `https://relsym.com` (or your Vercel URL)
3. Redeploy. Spam protection: honeypot field + simple per-IP rate limit.

## Deploy: GitHub → Vercel

```bash
git init && git add . && git commit -m "RelSym website"
git branch -M main
git remote add origin https://github.com/<org>/<repo>.git
git push -u origin main
```

In Vercel choose **Add New → Project → Import** the repository. Framework (Next.js), build command and output are auto-detected; add the environment variables above and deploy.

## Editing content

- Slide content for the solution pages and home slides 3–5: `lib/chapters.json`
- Solution page summaries (outline content): `lib/solutions.js`
- Nav, email, LinkedIn, address, contact areas, hidden technical notes: `lib/site.js`
- Advisors / company facts: `components/AboutData.js`
- Styles: `app/globals.css` (first block is the preview's CSS verbatim; additions are at the end)

## Items for RelSym to confirm

- Full postal address (only "Mumbai, India / IIT Bombay incubation" is in the files) — edit `lib/site.js`.
- Company LinkedIn URL (`linkedin.com/company/144796099`) — flagged as unverified in the brief.
- Management team / Board bios and investor names (outline mentions them; no content supplied).
- Publication abstracts/links and technical-note content.
=======
# relsym
Relsym website deployed
>>>>>>> 6072de7370a2c5345cce600790742f68a8afd4f5
