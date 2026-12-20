# comptaxsolutions.com — Astro

A native Astro rebuild of https://comptaxsolutions.com (Comprehensive Tax & Financial Solutions, Carrollton, VA),
formerly WordPress/Breakdance. It has the same content, layout, fonts and colors, but no WordPress code: pages are
Astro components with scoped CSS, images are optimized by `astro:assets`, and posts are Markdown. It adds FAQs to the
service pages and local pages for nine Hampton Roads cities.

## Run locally

```bash
npm install
npm run dev              # http://localhost:4321 (forms only simulate success)
npm run build            # static site in dist/
npm run preview:worker   # build + the real Worker (forms, redirects) on http://localhost:8788
```

## Forms

Two forms: **Footer Form** ("Reach Out", every page; name, email, message required) and **Contact Us Form**
(/contact-us/; message optional, as on the original). Both post to `/forms/submit/`, handled by the Cloudflare Worker
in `worker/index.js`, which:

1. Checks for spam: honeypot field (`swt_hp`), minimum fill time, 5 leads per IP per 10 minutes, and Cloudflare
   Turnstile once it is turned on at go-live (`TURNSTILE_SITEKEY` in `src/data/site.ts`, `TURNSTILE_HOSTNAMES` in
   `wrangler.jsonc`, secret `TURNSTILE_SECRET`).
2. Validates the email and each form's required fields.
3. Emails the lead through Brevo (Reply-To = visitor). The email opens with "The below information was submitted
   through the [form name], at [page link]."
4. Saves every lead to the D1 database `comptaxsolutions-leads`.

| Setting | Where |
|---|---|
| `BREVO_API_KEY`, `FORM_RECIPIENTS` (comma-separated), `TURNSTILE_SECRET` | Worker secrets: `npx wrangler secret put NAME` |
| Sender address/name, subject | `wrangler.jsonc` → `vars` (sending domain must be authenticated in Brevo) |
| Form fields | `src/data/forms.ts`, rendered by `src/components/ui/Form.astro` |
| Required fields per form | `REQUIRED` in `worker/index.js` |

`npm run leads` shows the latest leads; `email_sent = 0` means Brevo did not accept that email (see the Worker logs).

## Where things live

| What | Where |
|---|---|
| Name, address, phone, hours, menus | `src/data/site.ts` |
| Service pages (sections, lists, images) | `src/data/servicePages.ts` → `src/layouts/ServicePageLayout.astro` |
| Service FAQs (page + FAQPage schema) | `src/data/faqs.ts` |
| Location pages + /service-areas/ | `src/data/locations.ts` → `src/layouts/LocationPageLayout.astro` |
| Testimonials | `src/data/testimonials.ts` |
| Blog posts | `src/content/blog/*.md(x)` (`draft: true` hides a post) |
| Images | `src/assets/images/` (optimized at build); icons in `src/assets/icons/*.svg` |
| Header, footer | `src/components/layout/` |
| Sections (page header, service section, FAQ, testimonials) | `src/components/sections/` |
| Global styles and design tokens | `src/styles/global.css` |
| Header behavior, highlights, fades | `src/scripts/site.ts`; forms in `src/scripts/forms.ts` |
| SEO tags, analytics | `src/layouts/BaseLayout.astro`, `src/components/seo/Analytics.astro` |
| Schema | `src/lib/schema.ts` |
| Redirects from WordPress URLs | `astro.config.mjs` (`redirects`) and `public/_redirects` |

**New blog post:** add a `.md` file to `src/content/blog/` with its images in `src/assets/images/blog/`. It appears on
/blog/, the home page "Latest Articles" (newest three) and the sitemap.

## SEO

- Titles and descriptions carried over from the original / Rank Math; new descriptions where the original had none.
- `AccountingService` schema with the Carrollton office address, hours and the nine cities in `areaServed`;
  `Service` + `FAQPage` + `BreadcrumbList` on service and location pages; `BlogPosting` on posts.
- `sitemap-index.xml`, `robots.txt`, canonical URLs, Open Graph/Twitter tags.
- Google Analytics 4 (`G-VLGFBQNQFL`) runs through Cloudflare Zaraz (Auto-inject off); the site loads Zaraz itself.

## Deploying

Pushing to `main` deploys (Cloudflare Workers Builds). Static pages come from `dist/`; the Worker only runs for
`/forms/*`. Setup steps are in `~/Astro Site Projects/CLAUDE.md` ("New site on Cloudflare: who does what").
Security headers: `public/_headers`.
