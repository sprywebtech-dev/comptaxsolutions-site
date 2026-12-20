# comptaxsolutions (Comprehensive Tax & Financial Solutions, comptaxsolutions.com)

Agency: Sprywebtech (accounts in `../CLAUDE.md`). Repo (planned): `sprywebtech-dev/comptaxsolutions-site`.
Worker name: `comptaxsolutions`. D1: `comptaxsolutions-leads`. GA4 `G-VLGFBQNQFL` via Zaraz.

- Converted from WordPress/Breakdance with the wp-to-astro skill. The export is in `exports/` (git-ignored); it holds
  form submissions (personal data): never copy them into the project.
- Public office: 13478 Carrollton Blvd, Suite Q1, Carrollton, VA 23314 (not a service-area business).
- Typos from the original were fixed at the user's request (2026-12-20), including the URL: `/tax-preperation/`
  301s to `/tax-preparation/`. Misspelled image file names were renamed too.
- Fixed from the original: phone links dialled 757-745-7384 on the contact page (now 757-745-7348); the fax number
  is no longer a tel: link; list items on service pages that linked to 404 URLs are plain text.
- Service pages share one layout and data file (`src/data/servicePages.ts`, generated from the original pages).
- Footer form requires a message; the Contact Us form does not (as on the original). Keep `REQUIRED` in
  `worker/index.js` in sync with `src/data/forms.ts`.
- Location pages: `/tax-preparation-<city>-va/` for 9 cities + `/service-areas/` hub (linked in the footer).
