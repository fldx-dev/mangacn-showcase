# Studio

A demo creator dashboard for a made-up manga studio, built with
[mangacn](https://www.mangacn.com) components from the `@mangacn` shadcn registry. All names and
content are invented. Auth is fake: any email and password log in (sign-up asks for an 8-character password).

## Routes

| Route | What |
|---|---|
| `/` | Small landing page, links to log in and sign up |
| `/login`, `/signup` | Split-screen auth forms; any input sets a session cookie (already signed in: off to `/app`) |
| `/welcome` | First-run onboarding, shown once after sign-up; skippable |
| `/app` | Overview: stat cards, two screentone charts, the readers' activity feed; an ink-splash loader while the (fake, delayed) data streams in. Redirects to `/login` without the cookie |
| `/app/files` | Folder tree and file table, plus a chapter upload; picked files stay in the browser |
| `/app/settings` | Public profile, password, notification and reading settings; saving shows a toast, nothing is sent |

## mangacn items

| Item | Used on |
|---|---|
| `theme`, `theme-blueline` | Every page (site theme) |
| `login-02` (`LoginForm`) | `/login` |
| `signup-02` (`SignupForm`) | `/signup` |
| `sidebar-08` (`AppSidebar` with Studio's data, `ui/sidebar`, header pattern) | `/app/*` |
| `link` (`lib/link.tsx`, swapped to `next/link`) | every block link |
| `manga-frame`, `halftone-background`, `focus-lines`, `sfx-text` | `/`, `/login`, `/signup` |
| `panel` | `/`, `/app` (chart panels) |
| `chart`, `chart-tones` | `/app` (bar charts filled with screentone) |
| `activity-01` (`ActivityStats`, `ActivityFeed`; `stat-card`, `timeline`, `toggle-group`, `badge`) | `/app` |
| `ink-splash-loader` | `/app` (Suspense fallback) |
| `file-manager-01` (`FileManager`; `tree-view`, `table`, `file-upload`, `empty`, `alert-dialog`) | `/app/files` |
| `upload-01` (`UploadForm`; `progress`, `select`, `number-input`, `alert`) | `/app/files` |
| `profile-01` (`ProfileForm`; `tags-input`, `password-input`, `input-group`, `textarea`) | `/app/settings` |
| `settings-01` (`SettingsForm`; `switch`, `radio-group`, `select`) | `/app/settings` |
| `sonner` (`Toaster`) | `/app/*` (save confirmations) |
| `onboarding-01` (`OnboardingFlow`; `stepper`, `checkbox`, `time-picker`) | `/welcome` |
| `button`, `avatar`, `breadcrumb`, `separator` (and the blocks' other ui deps) | across pages |

Studio's sample data (series, files, readers, settings) lives in `lib/studio-data.ts`; the
blocks' own `*-data.ts` samples stay installed and unused. Installed files are kept as shipped (except `lib/link.tsx`, swapped to `next/link` as mangacn's installation docs say); workarounds are logged in [FINDINGS.md](FINDINGS.md).
Design notes: [DESIGN.md](DESIGN.md).

## Run

```bash
npm ci
npm run dev    # http://localhost:3000
npm run lint
npm run build
```

## Deploy

Vercel, one project per app:

1. New Vercel project from this repository, **Root Directory** `studio` (framework preset Next.js, default build settings).
2. Environment variable for Production: `NEXT_PUBLIC_SITE_URL=https://studio.mangacn.com`.
3. Domain: add `studio.mangacn.com` to the project.

`NEXT_PUBLIC_SITE_URL` sets `metadataBase` (canonical links, Open Graph image URLs), `robots.txt`
and `sitemap.xml` (`lib/site.ts`). Without it a Vercel production deploy falls back to
`https://$VERCEL_PROJECT_PRODUCTION_URL` and a preview to `https://$VERCEL_URL` (so previews work
without config) and a local build to `http://localhost:3000`. It is read at
build time: redeploy after changing it.

`/login`, `/signup`, `/welcome` and everything under `/app` carry `noindex, nofollow` (the dashboard
is fake); `robots.txt` still allows crawling so that tag can be read, and the sitemap lists `/` only.
