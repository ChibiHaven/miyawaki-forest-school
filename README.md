# Miyawaki Forest School — static website preview

Local preview of the Miyawaki Forest School (MFS) public website through Phase 2 (homepage). This is a static Astro + TypeScript site. It has no backend, database, authentication, payments, CMS, or registration.

**Not ready for public publication.** See `CONTENT_REVIEW.md`.

## Run locally

```bash
cd /agent/mfs-website
npm install
npm run dev
```

Open `http://localhost:4321/`. The root path redirects to the Thai homepage at `/th/`.

Other locales: `/en/`, `/zh/`, `/ja/`.

## Build

```bash
npm run build
npm run preview
```

Static output is written to `dist/`. Source PDFs in `source/` are not copied into the public build.

## Architecture

- `source/` — supplied PDFs, the asset zip, and unzipped originals. Not publicly served.
- `source/mfs-web-assets/` — unzipped poster extracts: logo, icons, photographs, QR, README, and manifest.
- `src/data/` — shared public facts, navigation, events, courses, impact figures, assets.
- `src/i18n/` — UI strings for `th`, `en`, `zh`, `ja`.
- `src/pages/[lang]/` — localized static marketing routes.
- `src/layouts/` and `src/components/` — public layout and UI only.
- `src/styles/tokens.css` — shared design tokens.
- `src/platform/` — future application boundary. Types, IDs, and feature flags only.
- `public/media/` — web-optimized logo, icons, photographs, remaining placeholders, and subset fonts. The Channel section uses the verified Facebook reel embed instead of the channel placeholder image.
- Registration and seed requests are modelled as `closed` in `src/data/site.ts`.

The master spec recommended Astro + TypeScript + static output. That stack is used here.

The public marketing site stays static. Layout, tokens, and public content are separate from `src/platform/`, which is the seam for a later Learning Management System. This preview does **not** include login, a database, payments, video hosting, quizzes, certificates, progress tracking, or an admin dashboard.

## Future LMS seams

Do not rebuild the public website to add learning features later. Attach them beside the current static routes.

| Future capability | Seam now | Reserved later path | Status now |
|---|---|---|---|
| Authentication | `features.auth = false` | `/account/` | Not built |
| Database | none; public data stays in `src/data/` | application store behind `src/platform/` | Not built |
| Course catalog | stable IDs in `src/platform/ids.ts` and `src/data/courses.ts` | same IDs reused by learner records | Public marketing only |
| Enrollment | `enrollment: 'closed'` on courses and offerings | `/learn/` | Closed; no form |
| Online video courses | course ID `course-online` | `/learn/` | Public description only |
| Progress tracking | `FutureProgress` type only | `/learn/` | Not built |
| Quizzes | `FutureQuiz` type only | `/learn/` | Not built |
| PDF certificates | `FutureCertificate` type only | `/certificates/` | Not built |
| Certificate verification | reserved prefix only | `/certificates/` | Not built |
| Admin dashboard | `features.adminDashboard = false` | `/admin/` | Not built |

Rules for later work:

1. Keep public pages on `/th/`, `/en/`, `/zh/`, and `/ja/`.
2. Reuse course IDs such as `course-onsite`, `course-online`, and `course-ebook`.
3. Import `src/styles/tokens.css` so learner and admin screens can match the public design.
4. Leave marketing navigation unchanged; do not add account, learn, or admin links until those features exist.
5. Keep registration closed until MFS explicitly opens it.

Feature flags live in `src/platform/features.ts`. Reserved prefixes live in `src/platform/seams.ts`. Future record shapes live in `src/platform/models.ts` and are not persisted.

## Editing content

- Facts and dates: `src/data/*.ts`
- Homepage and UI copy: `src/i18n/th.ts`, `en.ts`, `zh.ts`, `ja.ts`
- Photographs: replace files in `public/media/photos/` and update `src/data/assets.ts`
- After adding Chinese or Japanese characters, re-subset fonts so new glyphs are included

## Replacing media

1. Keep package originals in `source/mfs-web-assets/`. Do not publish the zip, poster PDF, or QR image.
2. Put web-optimized copies in `public/media/brand/`, `public/media/icons/`, and `public/media/photos/`.
3. The header and footer use `brand/mfs-logo-tree.png` from the package. Do not redraw, recolour, or crop that tree symbol. Render the school name as separate text.
4. Update width, height, alt text, and approval status in `src/data/assets.ts`.
5. Do not label placeholders as MFS photographs. The channel panel embeds the verified Facebook reel without autoplay, and also lists the official Facebook page and the checked YouTube video link.
6. Poster colour samples in the asset README are approximate. Keep the current design-system tokens unless MFS supplies official guidelines.
7. Do not publish photographs of identifiable people, including children, until MFS confirms permission.

## Changing the domain

Set `PUBLIC_SITE_URL` at build time, for example:

```bash
PUBLIC_SITE_URL=https://preview.example npm run build
```

Do not hard-code the unconfirmed site-map domain. Remove `noindex` only after MFS approves publication.

## Preview hosting

Build a static site and deploy `dist/` to a static host after MFS approval. Cloudflare Pages is a reasonable candidate. Do not publish or attach a domain without client approval.

GitHub Pages for this project repository is built with `GITHUB_PAGES=true`. That sets `site` to `https://miyawakiforestschool.com` and serves the site from the domain root, so pages and media resolve under `/th/`, `/en/`, and the other locale paths. Local preview stays at the site root. The workflow is `.github/workflows/deploy-github-pages.yml`. Source PDFs, the asset zip, and the QR image stay out of the repository.

## Source audit

Phase 0 notes: `source/audit/PHASE0.md`.
