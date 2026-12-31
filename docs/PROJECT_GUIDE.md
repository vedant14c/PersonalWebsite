# Personal Portfolio — Project Guide

[Live portfolio](https://personal-website-mauve-one-84.vercel.app/) · [Repository](https://github.com/vedant14c/PersonalWebsite)

**Baseline:** production and repository main verified against `f1b03636e7cb785d6334ac4def201710545928de` on 31 December 2026. The documentation describes that application, not a proposed architecture. Hosting settings can change; recheck the dashboard when restoring a deployment.

## 1. Purpose and scope

This is a public, responsive portfolio presenting selected software projects, technical skills, academic qualifications, credentials, social links and a downloadable résumé. The intended audience is recruiters, collaborators and anyone reviewing the author's work. It is a static, read-only portfolio. No accounts, admin panel, API server or database are needed by the deployed application. Project technologies displayed on the website (such as Spring Boot and MySQL) describe the author's projects, not the portfolio's runtime requirements.

The former Express server remains in the repository for reference. It is **not** part of the current public deployment. Do not restore it or connect a database just to make the portfolio work.

## 2. Technology stack

| Layer | Technology |
| --- | --- |
| UI | React 19.2.8, React DOM 19.2.8; JSX, hooks, HTML and CSS |
| Build | Vite 8.2.1, `@vitejs/plugin-react` 6.0.5 |
| Styles | `src/index.css`; responsive grids, CSS custom properties, media queries |
| Data | Public JSON bundled during the build, plus a small profile configuration |
| Dependencies | Motion 13.1.0 is in the manifest/lockfile but is not imported by the active App |
| Lint | ESLint 10.8.1 with hooks and React refresh rules |
| Toolchain | Node.js 24.x (Vercel runtime setting), npm with lockfile v3 |
| Hosting | Vercel project `personal-website`, Vite preset, HTTPS/CDN |
| Legacy only | Express 5, mysql2 3; neither runs on Vercel for this site |

Exact dependency versions are from the source lockfile at the baseline. Use `npm ci`; do not replace the lockfile with an unreviewed upgrade.

## 3. Architecture and data flow

```mermaid
flowchart LR
    A["GitHub main: client source"] --> B["Vercel Vite build"]
    B --> C["Static HTML, JS, CSS and public assets"]
    C --> D["Visitor browser"]
    D --> E["React App"]
    E --> F["Bundled portfolio JSON + profile config"]
    E --> G["Public project images and résumé"]
    E --> H["Hash navigation and external links"]
    E --> I["Validated mailto draft"]
    I --> J["Visitor's email client"]
```

1. Vite transforms JSX and CSS, bundles the local JSON and copies public assets into `dist/`.
2. Vercel serves that output. `main.jsx` mounts `App` in the browser; no network data fetch is required to render projects, skills, education or certifications.
3. Visitors navigate sections by URL hash, follow project or social links, or open the public résumé.
4. Contact submission creates a URL-encoded `mailto:` draft with name, email, subject and message in the visitor's mail application. The visitor must review and send it. The website does not transmit it to an API or store it.

## 4. Source map

The following paths are the important ones for maintaining the deployed site (not an exhaustive listing).

```text
PersonalWebsite/
├── README.md
├── docs/PROJECT_GUIDE.md
├── changelog/CHANGELOG.md          # repository release notes
├── client/                         # deployed application root
│   ├── package.json                # dependencies and commands
│   ├── package-lock.json           # reproducible dependency resolution
│   ├── eslint.config.js
│   ├── vite.config.js              # React plugin; unused legacy dev /api proxy
│   ├── vercel.json                 # old PNG URL redirects to WebP
│   ├── index.html                  # entry point, title and SEO metadata
│   ├── public/                     # shipped exactly as public static assets
│   │   ├── projects/               # project screenshots, including WebP
│   │   ├── assets/                 # workspace image and other public images
│   │   ├── certificates/           # deliberately public credentials
│   │   ├── resume/                 # public PDF
│   │   └── robots.txt, sitemap.xml # search engine metadata
│   └── src/
│       ├── main.jsx                # React entry point
│       ├── App.jsx                 # active sections, navigation and contact form
│       ├── index.css               # active responsive theme and layout
│       ├── config/profile.js       # public profile and link settings
│       ├── components/, pages/, sections/ # earlier components/admin UI; not active
│       └── api/
│           ├── portfolio-data.json # active content source
│           └── api.js              # legacy fetch helpers, not used by App
├── database/schema.sql             # legacy schema, not required by current site
└── server/                         # legacy Express backend only; not deployed
```

`App.css` also exists but is not imported by the current entry point or App. For changes to the active design, begin with `App.jsx` and `index.css`.

## 5. Navigation and features

The only page route is `/`; sections are document anchors, not React Router pages or server endpoints.

| Anchor | Purpose |
| --- | --- |
| `#top` | Hero, introduction, résumé/socials, SpaceHub spotlight |
| `#projects` | Featured project, additional project cards, source/demo links |
| `#skills` | Skills grouped by category |
| `#about` | Developer biography and focus areas |
| `#education` | Academic records and percentages |
| `#certifications` | Credential entries and optional verification links |
| `#contact` | Direct email, résumé and validated email draft form |

The mobile menu uses React state; selecting an anchor closes it. The design includes a skip-to-content link, focus-visible outlines, semantic sections and reduced-motion CSS. Review these after design changes.

## 6. Public data model and editing

Edit `client/src/api/portfolio-data.json`. Current schema:

| Collection | Record fields |
| --- | --- |
| `projects` | `id`, `title`, `description`, `tech_stack` (array of strings), `github_url`, `live_url`, `image_url`, `is_featured` (boolean), `display_order` |
| `skills` | `id`, `category`, `name`, `display_order` |
| `education` | `id`, `degree`, `institution`, `start_date`, `end_date`, `percentage`, `description`, `display_order` |
| `certifications` | `id`, `name`, `issuer`, `issue_date`, `credential_url`, `display_order` |

**Editing rules**

- Preserve valid JSON, stable unique IDs, numeric percentages, and ISO dates (YYYY-MM-DD). Date rendering takes the first four characters. Optional URLs should be empty/null when no public destination exists.
- Keep exactly one featured project; the component expects it to exist.
- Array order determines presentation; `display_order` is retained as metadata and is not sorted by the active App.
- The hero spotlight artwork, project images for the featured card and proof-strip counts (3 projects, 18 skills, 2 qualifications at baseline) are hard-coded in `App.jsx`. Update these alongside content when needed. A new `image_url` alone does not change the spotlight artwork.
- Public profile links are in `client/src/config/profile.js`. Several visible names, descriptions and copyright lines are hard-coded in App and HTML; review them when changing identity or branding.
- Place optimized WebP images and a deliberately public résumé PDF under `client/public/`. Use root-relative URLs with forward slashes and matching filename case.
- Check academic results against the authoritative résumé/certificates before updating values. Only publish credential files approved for public viewing; omit sensitive identifiers and private document scans.
- Preview and review changes in a browser before merging, then verify production.

## 7. Local development

Prerequisites: Git, Node.js 24.x, npm. No MySQL, Docker, backend service, .env file or paid account is required for normal frontend development.

```sh
git clone https://github.com/vedant14c/PersonalWebsite.git
cd PersonalWebsite
git switch main
cd client
node --version
npm --version
npm ci
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`). Stop with Ctrl+C.

Before pushing:

```sh
npm run lint
npm run build
npm run preview
```

Open the printed preview URL (usually `http://localhost:4173`). Preview serves the production build from `client/dist/`. Commands run in the `client/` directory. For documentation-only updates, no rebuild is intrinsically necessary; app changes should always pass lint and build.

## 8. Hosting and deployment

| Setting | Current value / restore recommendation |
| --- | --- |
| Vercel project | `personal-website` |
| Production domain | https://personal-website-mauve-one-84.vercel.app/ |
| Secondary alias | https://personal-website-vedant2002.vercel.app/ |
| Git source | `vedant14c/PersonalWebsite`, production branch `main` |
| Framework | Vite |
| Node.js version | 24.x |
| Root directory for restoration | `client` |
| Install command | `npm ci` (reproducible recommended; Vercel install default also reads lockfile) |
| Build command | `npm run build` |
| Output directory | `dist` relative to `client` |
| Runtime API/database | None |
| Required environment variables | None |
| Legacy variable found on project | `VITE_API_BASE_URL`, configured for Preview/Production; current App does not read it |

At baseline the canonical domain resolved to a READY Git production deployment from `main` at the baseline commit. The project framework and Node version were confirmed in Vercel. The root/install/build/output values above are the verified source-compatible restore configuration; check dashboard overrides before changing anything.

**Normal update:** create a branch → edit and test → commit → push → review a Vercel preview → merge to `main` after approval → check READY status and canonical site. Vercel's Git integration can trigger even a docs-only deployment; such a deployment must not change rendered functionality. Avoid duplicate Vercel projects or unnecessary services. Verify the existing alias instead of distributing an ephemeral deployment URL.

**Fresh deployment if needed:** import the repo in Vercel, select `client` as Root Directory and Vite as preset. Configure Node 24.x and output `dist`, deploy and confirm the custom/production domain. `client/vercel.json` keeps the old `spacehub.png` and `spacehubMobile.png` asset URLs redirected to their WebP counterparts. Do not deploy `server/`.

**Rollback/recovery:** use Vercel Deployments to identify the last working production build, compare its commit/aliases, and promote/roll back if needed. Revert the faulty source commit via normal Git history rather than force-pushing. Rebuild from a clean clone if needed. Static source and public assets are the backup; there is no production database to recover.

## 9. Verification checklist

No automated application test script is declared today. The practical regression checks are:

- `npm ci`, `npm run lint`, `npm run build` complete successfully.
- Homepage renders all six content sections with no blank data or browser console errors.
- Featured and other project cards render tags, descriptions and only appropriate external links.
- Source/demo links and the public résumé PDF open correctly; images load without 404.
- All anchor links scroll to the correct areas; keyboard navigation and skip link work.
- At narrow mobile width, menu opens/closes, content wraps, no horizontal overflow; desktop layout is also checked.
- Contact validation rejects blank required fields and invalid email; a harmless test form opens an email draft, without sending it. No `/api/contact` request is made.
- Inspect network requests: the main UI should not issue any legacy API calls. Third-party Google Fonts are optional styling resources with fallback fonts.
- Test reduced-motion preference, visible focus, readable contrast and reasonable text zoom.
- Confirm Vercel production state READY, canonical URL works without unexpected login, and `#education`/`#certifications` data matches the intended release.

## 10. Security, privacy and limitations

- Everything in the client bundle and `public/` is public. Never add secret keys, credentials, private contact submissions, database dumps, or personal documents intended to remain private. `VITE_*` variables, if imported, are client-exposed.
- Contact is intentionally non-persistent. It relies on a configured mail handler; an absent handler or cancelled draft means the user must email directly. There is no server-side mail delivery, spam inbox, login, analytics requirement or message storage.
- Legacy `api.js` references `VITE_API_BASE_URL` and `/api`; the Vite dev proxy points `/api` at local port 5000. Those paths are not an active backend dependency. The former server may require separate credentials and hardening if ever revived; do not copy credentials into the frontend.
- No server-side CMS/admin panel is active. All updates require a source commit/rebuild. External project or social links can become stale.
- Third-party fonts may be blocked or unavailable; local/system fonts provide a fallback.
- Preview deployments may be protected by Vercel authentication. Verify public access through the designated production domain.

## 11. Troubleshooting

| Symptom | What to inspect / action |
| --- | --- |
| Build fails after clone | Check Node 24.x, correct working directory `client`, lockfile, `npm ci`, and JSON syntax. |
| Blank screen after editing projects | Check for one `is_featured: true` record, valid arrays and console errors. |
| Education dates or counts incorrect | Check ISO dates and percentages in JSON; proof counts and year text may also require App updates. |
| Broken image or PDF | Verify exact case and public asset path; check `dist/` after build; keep older image redirects. |
| Old data after publish | Check production deployment's Git SHA, branch and domain aliases, then hard refresh. |
| Contact button does nothing | Browser must have a mailto handler; use the displayed email directly. No API/DB connection is needed. |
| Unexpected /api error | Check that the active App still imports public JSON rather than legacy helpers. Do not provision MySQL to fix static rendering. |
| Vercel shows build/output not found | Restore Root Directory `client`, Vite preset, build command `npm run build` and output `dist`. |
| Mobile nav/layout issue | Test 560px and 820px breakpoints, narrow device width and zoom; inspect `index.css`. |

## 12. Future maintenance

Keep maintenance focused on a low-cost portfolio: refresh résumé and actual project links, optimize screenshots and accessibility, periodically verify credentials and domain aliases, and run dependency/security reviews on a separate branch. Future improvements could derive hero/proof values from JSON, add automated JSON schema and browser smoke tests, or clean out unused legacy code after review. Only add a CMS, backend or message delivery when a real need exists and privacy/cost choices are explicit.

For each release, record the commit, date, functionality changed, lint/build results, preview verdict, and production deployment URL/state. Keep this guide current when deployment settings or data shape change.
