# Findings

Issues met while building Inkwell with mangacn items as installed. No registry file was edited;
each workaround lives in site code. Each entry's **Status** line records what happened after the
items were re-installed from mangacn main (PRs #55 to #61).

## 1. `library-page` / `series-page` (and `sidebar-07`) install sample routes

- **Status:** **Fixed upstream in mangacn PR #60 (workaround removed).** Example pages now install under `app/(mangacn-examples)/examples/<block>/page.tsx`, so nothing collides with `/series/...` and no sample takes `/library` or `/dashboard`. The re-install wrote `examples/library-page`, `examples/series-page` and `examples/sidebar-07`; Inkwell does not want example routes, so the `app/(mangacn-examples)/` folder is deleted after each add (a choice, not a workaround).

- **What happened:** `npx shadcn@latest add @mangacn/library-page @mangacn/series-page` writes
  `app/library/page.tsx` and `app/series/page.tsx`; sidebar-07 (pulled in by library-page) writes
  `app/dashboard/page.tsx`. All three ship as live routes full of sample data ("Hana Mori",
  "Lantern Keepers", `#` links), and `app/series/page.tsx` collides with a real `/series/...` tree.
- **Repro:** `npx shadcn@latest add @mangacn/library-page` in a fresh Next app, `npm run build`:
  `/library` and `/dashboard` appear in the route list.
- **Workaround:** deleted the three sample pages; `app/page.tsx` and `app/series/[slug]/page.tsx`
  compose the blocks' parts (`ContinueReading`, `Shelf`, `SeriesHeader`, `VolumeGrid`,
  `ChapterList`, `CharacterCard`) unchanged.
- **Suggested fix:** install the sample page as an example under `components/` (or behind a flag),
  or document that the page file is meant to be moved/replaced.

## 2. `sidebar-07`'s `AppSidebar` hardcodes a studio's sample data

- **Status:** **Still open (partly fixed by mangacn PR #61).** `AppSidebar` now takes `label`, `teams`, `navMain`, `projects`, `user` and `userActions`, with the studio sample only as defaults, and `teams={[]}` hides the switcher. It still does not fit a reading site without hacks: `NavUser` always renders (`user` falls back to the sample editor, there is no way to omit the account menu); `NavMain`'s group label is hardcoded "Studio" and its top-level items are collapsible triggers, not links, with no active state on the sub-links; `NavProjects`' label is hardcoded "Projects", each row carries a View/Share/Delete menu with no handlers plus a trailing "More" item, and rows have no active state. `components/reader-sidebar.tsx` stays. Suggested: optional `user` (no footer when absent), group labels as props, and an active state (`isActive` or a current `href`) on project rows and sub-links.

- **What happened:** library-page imports `AppSidebar`, which has its data (teams, a creator's
  nav, "Projects", user "Hana Mori") as a module constant, takes no data props, and labels its
  landmark `aria-label="Studio"`. A reader site cannot use it as is.
- **Repro:** render `app/library/page.tsx` as installed: the library sits beside "Inkpot Studio",
  "Drafts", "Storyboards", "Billing".
- **Workaround:** `components/reader-sidebar.tsx` rebuilds the nav from the `ui/sidebar`
  primitives (header link, Library, one entry per series with active state). `app-sidebar.tsx`,
  `nav-*.tsx` and `team-switcher.tsx` stay installed but unused.
- **Suggested fix:** have `AppSidebar` take `data` (and `label`) as props, with the sample as a
  default; or give library-page a reader-flavoured sidebar.

## 3. `hooks/use-mobile.ts` fails `next lint` (react-hooks/set-state-in-effect)

- **Status:** **Fixed upstream in mangacn PR #57 + #59 (workaround removed).** The re-installed `hooks/use-mobile.ts` passes lint; the `globalIgnores` entry is gone from `eslint.config.mjs`.

- **What happened:** the hook installed with `@mangacn/sidebar` calls `setIsMobile(...)`
  synchronously in `useEffect`; `eslint-config-next` 16 errors on it, so `npm run lint` exits 1.
- **Repro:** fresh create-next-app + `npx shadcn@latest add @mangacn/library-page`, `npm run lint`:
  `hooks/use-mobile.ts 17:5 error ... react-hooks/set-state-in-effect`.
- **Workaround:** `hooks/use-mobile.ts` is in `eslint.config.mjs`'s `globalIgnores`.
- **Suggested fix:** implement it with `useSyncExternalStore` over `matchMedia` (no effect, no
  hydration flash).

## 4. `Series` (series-header) has no genres or tags

- **Status:** **Still open.** No upstream change; the genres row under `<SeriesHeader>` stays.

- **What happened:** the header takes title, credits, synopsis, status, cover; there is nowhere
  for genres, and nothing like a `children`/`extra` slot to add a row inside the header's text
  column.
- **Workaround:** the series page renders genres as a row of `CaptionBox`es plus a totals line
  ("3 volumes · 12 chapters · 294 pages") directly under `<SeriesHeader>`.
- **Suggested fix:** an optional `genres?: string[]` on `Series`, or a `children` slot rendered
  under the synopsis.

## 5. `Chapter` (chapter-list) has no page count

- **Status:** **Still open.** No upstream change; the page count stays in `date`.

- **What happened:** a webcomic index usually shows page counts; `Chapter` has number, title,
  href, date, read only.
- **Workaround:** `lib/series.ts` writes the count into `date` ("Jun 29, 2026 · 28 pages"), which
  chapter-list prints as given.
- **Suggested fix:** an optional `pages?: number` (or a free `meta?: ReactNode`) on `Chapter`.

## 6. Stamps sit on the cover's top-right corner, over a cover's own title

- **Status:** **Still open.** No upstream change; covers keep the title in a bottom band.

- **What happened:** volume-grid's NEW stamp (`absolute -top-3 right-2`) and series-header's status
  stamp (`-top-4 -right-4`) are fixed to the top-right; there is no prop to move them. A cover with
  its title across the top (the usual manga layout) has the stamp covering the title's end.
- **Workaround:** Inkwell's generated covers put the title in a bottom band and the folio top-left
  (`lib/covers.ts`), leaving the top-right corner to the stamps.
- **Suggested fix:** a `stampSide` / `stampClassName` prop on both.

## 7. Blocks render plain `<a href>`; no way to use `next/link`

- **Status:** **Fixed upstream in mangacn PR #58 (the site had accepted full page loads; nothing to remove).** Blocks render internal links through `lib/link.tsx` (`@mangacn/link`); Inkwell's copy is the one-line `export { default as Link } from "next/link";` from the installation docs. Checked with Playwright on `next start`: Resume, a volume cover, the empty shelf's action, Start reading and a chapter-list row each navigate with zero document requests and keep a `window` marker. Note: every later `shadcn add ... --overwrite` writes the plain-`<a>` default back over `lib/link.tsx` (documented upstream); check `git diff lib/link.tsx` after an add.

- **What happened:** `Shelf`/`VolumeGrid` covers, `ContinueReading`'s Resume, `ChapterList` rows
  and `SeriesHeader`'s Start reading are plain anchors (some via Button `render={<a />}`), with
  no `linkComponent`/`renderLink` prop. In a Next app every one of those clicks is a full page
  load with no prefetch, while the site's own sidebar and breadcrumbs (`next/link`) navigate
  client-side.
- **Repro:** `/` → click a cover: the network panel shows a document request, not an RSC fetch.
- **Workaround:** none; accepted the full loads.
- **Suggested fix:** a `linkAs`/`render` prop for the link element on each block (Base UI style).

## 8. `shadcn add` stops on an overwrite prompt after `shadcn init`

- **Status:** **Documented upstream, no site workaround to remove.** mangacn's install lines print `--overwrite` (commit db1dc58, which predates this finding; not one of PRs #55 to #61). The re-install here used `--overwrite`.

- **What happened:** `shadcn init` installs stock `components/ui/button.tsx`; the first
  `npx shadcn@latest add @mangacn/library-page ... -y` then asks "button.tsx already exists.
  Would you like to overwrite?" (`-y` does not answer it). Non-interactive, it declines and keeps
  stock button.
- **Repro:** `create-next-app` → `shadcn init -d` → `shadcn add @mangacn/library-page -y`.
- **Workaround:** re-ran with `--overwrite` so mangacn's inked button replaced stock's.
- **Suggested fix:** document `--overwrite` in the install instructions.

## 9. `use-spread.ts` (spread-viewer) fails `next lint` (react-hooks/preserve-manual-memoization)

- **Status:** **Fixed upstream in mangacn PR #57 + #59 (workaround removed).** The re-installed `use-spread.ts` passes lint; the per-file `react-hooks/preserve-manual-memoization` override is gone from `eslint.config.mjs`.

- **What happened:** `npx shadcn@latest add @mangacn/reader` installs spread-viewer's
  `use-spread.ts`, whose `useCallback`s (`goToSpread` and the ones built on it) trip the React
  Compiler rule in `eslint-config-next` 16: two errors, `npm run lint` exits 1.
- **Repro:** fresh create-next-app + `npx shadcn@latest add @mangacn/spread-viewer`, `npm run lint`:
  `use-spread.ts 195:5 error Compilation Skipped: Existing memoization could not be preserved`.
- **Workaround:** `eslint.config.mjs` turns off only `react-hooks/preserve-manual-memoization`,
  only for that file; the rest of the file is still linted.
- **Suggested fix:** drop the manual `useCallback`s (the compiler memoizes), or shape them so the
  compiler can preserve them.

## 10. `Reader` is a `main` with an h1, or a `section` with an h2; nothing in between

- **Status:** **Still open.** No `headingLevel` yet; the visually hidden h1 stays.

- **What happened:** `Reader` defaults to `as="main"` and an h1. Inside the sidebar shell
  (`SidebarInset` already renders the page's `<main>`) it has to be `as="section"`, which also
  demotes its title to an h2, so the page is left without an h1.
- **Workaround:** `components/chapter-reader.tsx` renders a visually hidden h1 (series, chapter
  and title) before `<Reader as="section">`.
- **Suggested fix:** a `headingLevel` prop independent of `as`.

## 11. Arrow keys only work once the pages have focus

- **Status:** **Still open.** The window `keydown` fallback stays.

- **What happened:** spread-viewer handles its keys on its own focusable region ("nothing else
  takes the arrow keys"). On a fresh page load nothing is focused, so Left/Right/Home/End do
  nothing until the reader clicks or tabs into the pages.
- **Repro:** render `<Reader>` as installed, load the page and press Left without clicking or
  tabbing first: no turn.
- **Workaround:** a window `keydown` listener in `chapter-reader.tsx` turns the page when the key
  lands on `body` (or a non-interactive part of the reader) and the viewer has not already
  handled it (`defaultPrevented`). It turns with the exported `spreadStarts` / `spreadIndexOf`.
- **Suggested fix:** a `globalKeys` (or `keyTarget="document"`) option on spread-viewer / `Reader`.

## 12. No tap zones on the pages, and no slot to add them

- **Status:** **Still open.** The delegated tap zones stay.

- **What happened:** spread-viewer turns with its buttons, the keys and a swipe; tapping the left
  or right of a page (what most web readers do) does nothing, and neither `Reader` nor
  `SpreadViewer` takes children or an overlay to put zones over the pages.
- **Workaround:** `chapter-reader.tsx` delegates `click` on its wrapper, finds
  `[data-slot="spread-viewer-pages"]` and turns by which half was hit (left reads on, right to
  left). A swipe also ends in a click, so a press that moved more than 10px is ignored, or a swipe
  would turn twice.
- **Suggested fix:** a `tapToTurn` option on spread-viewer, next to its swipe handler.

## 13. A page can only be an image (`SpreadPage` is `{ src, alt }`)

- **Status:** **Still open.** Pages stay generated SVG.

- **What happened:** manga-frame takes a lettered scene as `children` (real text, theme fonts),
  but spread-viewer passes only `src`/`alt` to it. Pages built from mangacn's own `panel`,
  `speech-bubble` and `sfx-text` cannot go in the reader; dialogue has to be drawn into the image,
  so it is not selectable or translatable, and screen readers get only the alt text.
- **Workaround:** `lib/pages.ts` draws each page as SVG (panels, screentone, figures, lettered
  bubbles and sound effects), served by `app/art/[slug]/[chapter]/[page]/route.ts`; each page's
  alt text lists its dialogue. `panel`, `speech-bubble` and `sfx-text` are used as real
  components in the end-of-chapter card instead.
- **Suggested fix:** `SpreadPage` as `{ src, alt } | { content: ReactNode; label: string }`,
  rendered through manga-frame's scene mode.

## 14. `Reader` has no chapter-to-chapter navigation and does not forward inner-block options

- **Status:** **Partly fixed upstream in mangacn PR #56 (drawer workaround removed); rest still open.** `Reader` now takes `latest` and passes it to the drawer's chapter-list; `chapter-reader.tsx` passes `latest={!complete}`, so a finished series' last chapter is no longer stamped NEW in the drawer (`.shots/drawer-series-end-*.png`; the ongoing series still shows NEW in `chapter-drawer-*`). Still open: no previous/next-chapter props or end slot, no `blank` pass-through, no current-chapter mark in the drawer; the Chapters nav and end card stay.

- **What happened:** at the last page `Next` just disables; there is no next/previous chapter link
  or end-of-chapter slot. `Reader` also does not pass through spread-viewer's `blank` (a lone first
  or last page faces plain paper) or chapter-list's `latest`, and the drawer's list does not mark
  the open chapter: a finished series' last chapter is stamped NEW in the drawer.
- **Workaround:** `chapter-reader.tsx` puts a "Chapters" nav (next / previous chapter) under the
  reader, and an end card (panel, sfx-text, speech-bubble, button) once the last page is open.
  The drawer is left as is.
- **Suggested fix:** `previousChapter` / `nextChapter` props (or an `end` slot), and pass-through
  props for the inner blocks (`blank`, `latest`, a current chapter).

## 15. `single` needs JavaScript, so the server renders the wrong layout for half the readers

- **Status:** **Still open.** The `useSyncExternalStore` media query stays.

- **What happened:** one page vs. a spread is a `single` prop "from a media query"; the server
  cannot know the width. Whatever it renders, phones or desktops see the other layout until
  hydration, then the reader re-lays out. The `?page=` address (`useReader`'s `url`) is also read
  only after mount, so a deep link renders page 1 and then plays a page turn to the asked page.
- **Workaround:** `useSyncExternalStore` over `matchMedia("(max-width: 767px)")` with the single
  page as the server snapshot. Accepted the switch and the turn.
- **Suggested fix:** a CSS-driven `single="auto"` (container query: one page below a width), and
  no page-turn animation for the first sync from the address.

## 16. `Button` rendered as a link is announced as a button

- **Status:** **Still open.** No upstream change; the button-styled links still render `role="button"` (series-header's Start reading sets `role="link"` itself).

- **What happened:** the documented way to make a mangacn `Button` a link,
  `<Button nativeButton={false} render={<Link href="..." />}>`, renders
  `<a role="button" href="...">` (Base UI adds the role for non-native buttons). Screen readers
  announce the chapter links, the end card's "Read chapter 4" and the 404's "Back to the library"
  as buttons, and `getByRole("link")` does not find them.
- **Repro:** `/series/the-saltglass-keeper/3`: the "Next: chapter 4" link's outerHTML starts
  `<a role="button" ...`.
- **Workaround:** none; accepted (the links work with mouse, touch and Enter).
- **Suggested fix:** a `ButtonLink` (or `asLink`) that keeps the inked frame and the button
  classes on a plain anchor, without `role="button"`.

---

Items installed and where they are used:

| Item | Used in |
|---|---|
| theme, theme-sepia | `app/globals.css` (site theme), fonts in `app/layout.tsx` |
| library-page (`ContinueReading`, `Shelf`) | `/` |
| series-page (`SeriesHeader`) | `/series/[slug]` |
| chapter-list | `/series/[slug]` Chapters tab; the reader's chapter drawer |
| volume-grid | `/` shelves (via `Shelf`), `/series/[slug]` Volumes tab |
| character-card (via series-page) | `/series/[slug]` Cast tab |
| sidebar, breadcrumb, separator (via sidebar-07) | every page's shell (`components/reader-shell.tsx`) |
| tabs (via series-page) | `/series/[slug]` |
| reader (`Reader`, `useReader`) | `/series/[slug]/[chapter]` (`components/chapter-reader.tsx`) |
| spread-viewer, page-turn, page-number (via reader) | `/series/[slug]/[chapter]`: the pages, the turn, the folios |
| drawer, kbd (via reader) | `/series/[slug]/[chapter]`: chapter drawer, key help |
| panel | 404 page; end-of-chapter card |
| caption-box | genres row on `/series/[slug]`; 404 page |
| speech-bubble | `/` intro; 404 page; end-of-chapter card |
| sfx-text | end-of-chapter card |
| button, empty, progress, card, manga-frame, stamp, item, ink-mark, page-number, panel-grid, aspect-ratio, ink-frame | inside the blocks above |
| sheet, tooltip, input, skeleton, use-mobile (via sidebar) | inside the sidebar (sheet on phones, tooltips when collapsed) |
| sidebar-07 (`app-sidebar`, `nav-*`, `team-switcher`) with avatar, dropdown-menu, collapsible | installed, unused (see 2) |
| link (`lib/link.tsx`, swapped to `next/link`) | every block's internal links (see 7) |
| power-gauge, power-gauge-burst, emanata | pulled in as dependencies, not used by Inkwell pages |
