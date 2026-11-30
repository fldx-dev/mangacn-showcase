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

Vercel, its own project, **deployed with the CLI from a local `onepiece/` folder that has the
artwork. This project must stay unconnected to Git**: the artwork is not in the repository, so any
Git-triggered deploy would build without it and replace production with the typeset fallback art.
(The other three apps are Git-connected projects with Root Directory set; this one is not.)

1. Put the artwork in `public/posters/`, `public/forms/` and `public/story/` of your local
   `onepiece/` folder.
2. From inside `onepiece/`: `vercel link` and create a new project. No Root Directory setting is
   needed, because the CLI runs in the app folder. Do not connect a Git repository, now or later.
3. In the project: environment variable for Production `NEXT_PUBLIC_SITE_URL=https://onepiece.mangacn.com`,
   and the domain `onepiece.mangacn.com`.
4. From inside `onepiece/`: `vercel deploy --prod`. Only this folder is uploaded, filtered by
   `onepiece/.vercelignore`, which (unlike `.gitignore`) does not exclude the artwork folders.
   Repeat this step for every update; nothing redeploys the site from Git.

Untested: no `vercel` command was run while writing this, so the upload of the artwork, the
`.vercelignore` behaviour and the production env var are unverified. Check after the first deploy
(a poster must return 200; use the extension your file has):

```bash
curl -sI https://onepiece.mangacn.com/posters/luffy.webp | head -1   # expect HTTP/2 200
```

`NEXT_PUBLIC_SITE_URL` sets `metadataBase` (canonical links, Open Graph image URLs), `robots.txt`
and `sitemap.xml` (`lib/site.ts`). Without it a production deploy falls back to
`https://$VERCEL_PROJECT_PRODUCTION_URL`, a preview to `https://$VERCEL_URL` and a local build to
`http://localhost:3000`. It is read at build time: redeploy after changing it.
