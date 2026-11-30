# One Piece fan page

A landing page for *One Piece* built as a showcase of [mangacn](https://www.mangacn.com) components:
a hero spread, a wanted-poster crew wall, a page per Straw Hat (`/crew/[slug]`) and a saga chart (`/story`).

**Unofficial fan page.** Not affiliated with or endorsed by Eiichiro Oda, Shueisha or Toei Animation.
*One Piece* and its characters belong to their owners.

## Artwork is not in this repo

This repository is public, so the series artwork (wanted posters, character forms, story stills) is
not committed. `public/posters/`, `public/forms/` and `public/story/` are git-ignored and ship empty.
Without them the site renders typeset stand-ins (e.g. `components/poster-fallback.tsx`),
so it builds and runs as-is. The live demo adds the files locally: `.vercelignore` replaces
`.gitignore` for `vercel deploy`, so a deploy from a machine that has the artwork uploads it.

## mangacn items used

Installed from the `@mangacn` registry (see `components.json`):
`theme`, `ink-frame`, `button`, `badge`, `card`, `panel`, `panel-grid`, `speech-bubble`, `sfx-text`,
`sfx-ticker`, `vertical-text`, `speed-lines`, `focus-lines`, `halftone-background`, `emanata`,
`stamp`, `ink-splatter`, `caption-box`, `power-gauge`.

Design notes: [`DESIGN.md`](./DESIGN.md).

## Run

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # production build
```

Next.js 16, React 19, Tailwind CSS 4.

## Deploy

Vercel, its own project, **deployed from a local checkout that has the artwork**, not from git:

1. New Vercel project, **Root Directory** `onepiece` (framework preset Next.js, default build settings).
2. Environment variable for Production: `NEXT_PUBLIC_SITE_URL=https://onepiece.mangacn.com`.
3. Domain: add `onepiece.mangacn.com` to the project.
4. Put the artwork in `public/posters/`, `public/forms/` and `public/story/` locally.
5. From the repository root: `vercel link --repo` once and pick this project, then
   `vercel deploy --prod`. Vercel's monorepo docs say to run `vercel link --repo` from the
   repository root and that Root Directory applies to the CLI; they do not say where `deploy` must
   run, so this is the documented route, not a tested one. They also say a project-level
   `.vercelignore` takes precedence over one at the repository root; `onepiece/.vercelignore` does
   not exclude the artwork folders (`.gitignore` does). After the first deploy, open one poster URL
   (e.g. `/posters/luffy.<ext>`) on the live site: if it 404s, the art did not upload.

Do not rely on a git-connected deploy for production: the artwork is not in the repository, so a
deploy built from git renders the typeset fallback art instead. Turn off automatic production
deploys from git (or leave the project unconnected) so a push does not replace the CLI deploy.

`NEXT_PUBLIC_SITE_URL` sets `metadataBase` (canonical links, Open Graph image URLs), `robots.txt`
and `sitemap.xml` (`lib/site.ts`). Without it a Vercel deploy falls back to `https://$VERCEL_URL`
and a local build to `http://localhost:3000`. It is read at build time: redeploy after changing it.
