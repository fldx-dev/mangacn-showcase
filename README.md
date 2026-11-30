# mangacn showcase

Example apps built with [mangacn](https://www.mangacn.com) components, installed from the public `@mangacn` shadcn registry.

| App | What it is |
|---|---|
| `reader/` | Inkwell: webcomic reader (library, series, chapter reader) |
| `studio/` | Studio: creator dashboard (auth, sidebar shell, charts, files, settings) |
| `portfolio/` | Manga artist portfolio and blog |
| `onepiece/` | Unofficial One Piece fan page (crew wanted posters, saga chart); series artwork not in repo |

Each app is standalone: `cd <app> && npm ci && npm run dev`. All content is original, except `onepiece/`, an unofficial fan page whose series artwork is not committed.

## Deploy

Each app is its own Vercel project with **Root Directory** set to the app folder, on a subdomain of
mangacn.com:

| App | Root Directory | `NEXT_PUBLIC_SITE_URL` (Production) | Domain |
|---|---|---|---|
| Inkwell | `reader` | `https://reader.mangacn.com` | `reader.mangacn.com` |
| Studio | `studio` | `https://studio.mangacn.com` | `studio.mangacn.com` |
| Portfolio | `portfolio` | `https://portfolio.mangacn.com` | `portfolio.mangacn.com` |
| One Piece fan page | none (CLI run inside `onepiece/`, no Git connection) | `https://onepiece.mangacn.com` | `onepiece.mangacn.com` |

Steps for `reader`, `studio` and `portfolio` (Git-connected projects):

1. Create a Vercel project from this repository and set Root Directory to the app folder
   (framework preset Next.js, default build settings).
2. Add `NEXT_PUBLIC_SITE_URL` for Production with the URL above. It drives canonical links,
   Open Graph image URLs, `robots.txt` and `sitemap.xml`; it is read at build time. Without it,
   production falls back to `https://$VERCEL_PROJECT_PRODUCTION_URL` and previews to
   `https://$VERCEL_URL`.
3. Add the domain to the project and point its DNS at Vercel.

`onepiece` goes live with its series artwork, which is not in Git, so it is a separate project
that **must stay unconnected to Git** (a Git deploy would replace production with fallback art).
From inside a local `onepiece/` folder that has the artwork, run `vercel link` (new project, no Root
Directory) and then `vercel deploy --prod` for each release; set the env var and domain above on
that project. This flow is untested; check that a poster URL returns 200 after the first deploy.
Details: [onepiece/README.md](onepiece/README.md#deploy).
