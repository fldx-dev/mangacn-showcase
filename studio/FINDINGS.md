# mangacn findings: Studio

Things found while building Studio with mangacn items used as installed. Each item was worked
around in site code; no installed file was edited.

**Update 2026-11-29:** the items were re-installed from the public registry after mangacn PRs
#55–#61. Each entry now starts with its status: **Fixed upstream in mangacn PR #NN (workaround
removed)**, or **Still open** with the reason. Entries 20 and 21 are new, found while moving to
the fixed items.

## 1. login-02 / signup-02: the route page cannot pass anything to the form

**Fixed upstream in mangacn PR #60 and #61 (workaround removed).** The block's page now
installs as an example under `app/(mangacn-examples)/examples/`, which Studio deletes, so
`/login` and `/signup` are Studio's own routes by design rather than replacements; the forms take
`title`, `description`, `providers` and `footer`.

- **What happened:** `app/login/page.tsx` renders `<LoginForm />` with no props (same for
  `app/signup/page.tsx` and `<SignupForm />`). The form spreads `form` props, so it can take an
  `action`, but the page gives no way in. The page also hardcodes the sample brand
  ("Inkpot Studio") and its link home.
- **Repro:** `npx shadcn@latest add @mangacn/login-02`, then try to wire a server action without
  editing `app/login/page.tsx`.
- **Workaround (before):** Studio replaced both route pages with site code composing the
  untouched form. **Now:** the pages pass `action`, `title`, `description` and `providers={null}`.
- **Suggested fix:** keep the forms as the reusable part and say in the page comment that the page
  is a demo to replace; or ship the page as a component that takes `formProps` and a `brand` slot.

## 2. login-02 / signup-02: inputs have no `name`

**Fixed upstream in mangacn PR #55 (no workaround to remove).** Every input submits under its
`id` (`email`, `password`; `name`, `confirm-password` on signup). Studio's fake auth still
ignores the values on purpose.

- **What happened:** the inputs carry `id` but no `name`, so a submitted `FormData` is empty and a
  server action cannot read the email or password.
- **Workaround:** none was needed.

## 3. login-02: "Forgot your password?" links to a route the block does not ship

**Fixed upstream in mangacn PR #55 (workaround removed).** The link is drawn only when
`forgotPasswordHref` is set. Studio does not set it and `app/forgot-password/` is deleted.

- **What happened:** the form linked to `/forgot-password`, which 404s after install.
- **Workaround (before):** Studio added `app/forgot-password/page.tsx` (a short memo).

## 4. login-02 / signup-02: copy and the GitHub button are fixed

**Fixed upstream in mangacn PR #55 and #61 (workaround removed), except the placeholders:
Still open.** `title`, `description` and `providers` are props now, and signup's password has
`minLength={8}`. Studio puts its "demo desk" note in `description` (the extra paragraph under
each form is gone) and passes `providers={null}` to drop the dead GitHub button. Still open: the
placeholders ("John Doe", "m@example.com") and the field labels are fixed. Studio leaves them.

- **What happened:** title, description, placeholders and the "with GitHub" button were
  hardcoded; the GitHub button had no handler; the "at least 8 characters" hint had no
  `minLength`.
- **Repro (open part):** read `components/signup-form.tsx`: `placeholder="John Doe"` and
  `placeholder="m@example.com"` are literals.
- **Suggested fix:** take the placeholders as props, or drop them (the labels already name the
  fields).

## 5. sidebar-08: `AppSidebar` hardcodes its sample data

**Fixed upstream in mangacn PR #61 (workaround removed).** `components/studio/studio-sidebar.tsx`
is now a thin client wrapper that renders the installed `AppSidebar` with Studio's `brand`,
`navMain`, `projects`, `navSecondary` and `user` (and `collapsible="icon"`), instead of a sidebar
composed from `ui/sidebar` parts. Two side effects are logged as 20 and 21.

- **What happened:** the nav sections, projects, support links and user lived in a `const data`
  inside `components/app-sidebar.tsx`; the component took only `Sidebar` props.

## 6. sidebar-08: `NavMain` has no current-page state and uses plain `<a>`

**Fixed upstream in mangacn PR #56 and #58 (workaround removed).** `isActive` on an item now
inks the button and sets `aria-current="page"`; Studio sets it from `usePathname()`. Links go
through `lib/link.tsx`, which Studio swaps to `next/link` as the installation docs say; a
Playwright click on the sidebar's Files link changes the route without a document reload.

- **What happened:** `isActive` only set the collapsible's `defaultOpen`; links were `<a href>`,
  so every click was a full page load.

## 7. sidebar-08: `NavUser`'s "Log out" does nothing

**Fixed upstream in mangacn PR #61 (workaround removed).** Studio passes
`userActions={{ onLogout, onAccount, onNotifications }}`: Log out calls the `signOut` server
action (lands on `/login`), Account and Notifications open `/app/settings`. The site footer
(user row plus a `Log out` form button) is gone; the block's account menu is back. "Upgrade to
Pro" and "Billing" have no Studio meaning and still do nothing: see 21.

## 8. sidebar-08: installs an unguarded demo route

**Fixed upstream in mangacn PR #60 (workaround kept: Studio still deletes the example).** The page now installs at
`app/(mangacn-examples)/examples/sidebar-08/page.tsx` instead of `app/dashboard/`, so it no longer
takes an app route; it is still a public route, and Studio deletes the whole
`app/(mangacn-examples)/` group after each add.

## 9. Installed files fail `next lint` defaults (eslint-config-next 16)

**Fixed upstream in mangacn PR #57, #58 and #59 (workaround removed).** `app-sidebar.tsx` renders
its links through `lib/link.tsx`, and `hooks/use-mobile.ts` reads the media query with
`useSyncExternalStore`. Both per-file rule overrides are gone from `eslint.config.mjs`;
`npm run lint` passes with eslint-config-next's defaults only.

- **What happened:** `@next/next/no-html-link-for-pages` on `<a href="/">` in the blocks, and
  `react-hooks/set-state-in-effect` on `hooks/use-mobile.ts`.

## 10. `shadcn add` stops on an overwrite prompt after `shadcn init`

**Documented upstream (installation docs, commit 363a76b; no code change).** The installation
page explains the prompt and every install line on the site carries `--overwrite`. Studio's
re-install used `--overwrite` as documented; nothing to remove.

## 11. Vertical `Separator` at small heights draws as a curve

**Fixed upstream in mangacn PR #56 (no workaround to remove).** `ink-frame` scales a line's
roughness and bowing by its length under 64 px; the header separator beside the trigger is now
a straight stroke (`.shots/app-overview-1280.png`).

## 12. Dashboard blocks each install an unguarded demo route

**Fixed upstream in mangacn PR #60 (workaround kept: Studio still deletes the examples).** activity-01,
file-manager-01, upload-01, settings-01, profile-01 and onboarding-01 (and login-02, signup-02)
now write `app/(mangacn-examples)/examples/<block>/page.tsx` instead of `app/activity` and
friends, so nothing collides with Studio's routes. They are still public pages, and Studio
deletes the group.

## 13. profile-01 / upload-01 fail `react-hooks/set-state-in-effect`

**Fixed upstream in mangacn PR #57 and #59 (workaround removed).** Both files lint clean; the override
for them in `eslint.config.mjs` is gone.

## 14. settings-01 / profile-01 / upload-01: a save is announced to screen readers only

**Still open.** The re-installed forms still put "Settings saved" / "Profile saved" in an
`sr-only` `role="status"` and show nothing visible; no PR in #55–#61 touched it. Studio keeps the
sonner toasts on `onSave` / `onSaveProfile` / `onSavePassword` / `onPublish`
(`components/studio/desk-forms.tsx`).

- **Suggested fix:** a visible inline status beside the button (or a toast option), keeping the
  live region.

## 15. onboarding-01: no skip, and its last link 404s by default

**Fixed upstream in mangacn PR #61 (workaround removed) for the skip; the default href: Still
open.**
Studio passes `onSkip`, which runs the `skipOnboarding` server action (clears the first-run
cookie, redirects to `/app`); the page header's own Skip form is gone. Studio uses `onSkip`, not
`skipHref="/app"`, so the cookie is cleared before `/app` is requested and the proxy does not
bounce back to `/welcome`. Still open: `libraryHref` defaults to `/library`, so Studio still
passes `libraryHref="/app"`.

- **Repro (open part):** install onboarding-01 without library-page, finish the flow, click
  "Go to library": 404.
- **Suggested fix:** default `libraryHref` to `/`, or make it required.

## 16. onboarding-01 / settings-01 / profile-01 / activity-01: reader copy is fixed

**Still open, except activity-01's filters (fixed upstream in mangacn PR #61; Studio needed no
workaround there).** activity-01's `ActivityFeed` now
takes `filters` and `kindLabels`; Studio's feed is readers reading, commenting and following, so
the reader defaults fit and it passes neither. Still open: the feed's "Recent activity" heading,
onboarding-01's title, intro, device question and genres, settings-01's and profile-01's card
copy ("Your shelves, comments and reading history", "What other readers see") are not props.
Studio keeps that copy.

- **Repro (open part):** read `components/activity-feed.tsx` (`Recent activity` literal) and
  `components/onboarding-flow.tsx` (title and genres from `onboarding-data.ts`, no props).
- **Suggested fix:** `title` / `description` props per block (and a `heading` on
  `ActivityFeed`), reader copy as the default.

## 17. activity-01: `ActivityStats` uses a fixed element id

**Fixed upstream in mangacn PR #56 (no workaround to remove).** The heading id comes from
`React.useId()`.

## 18. sonner: follows `next-themes`, but nothing installs its provider

**Still open in code (docs fixed upstream in mangacn PR #56); workaround kept on purpose.** `components/ui/sonner.tsx`
is unchanged (the re-install skipped it as identical); the docs now show wrapping the app in
`next-themes`' `ThemeProvider`. Studio has no dark mode, so it keeps `theme="light"` on the
Toaster rather than adding a provider.

- **Repro:** `components/ui/sonner.tsx` still reads `const { theme = "system" } = useTheme()`;
  without a provider the toast follows the OS theme.
- **Suggested fix:** read the `.dark` class on `<html>` when there is no provider.

## 19. settings-01 and profile-01 both edit the display name

**Fixed upstream in mangacn PR #61 (workaround removed).** Studio passes
`sections={["notifications", "reading", "danger"]}` to `SettingsForm`, so the display name is
edited once, in profile-01's Public profile. Sections are all-or-nothing: dropping `account` also
drops email, language and time zone, which Studio's settings page no longer shows.

## 20. sidebar-08 with client-side links: the phone sheet stays open after a navigation (new)

**Still open.** With `lib/link.tsx` swapped to `next/link`, the layout (and `SidebarProvider`'s
`openMobile`) survives a navigation, so at 375 px picking Files in the sheet changes the page
underneath while the sheet stays open. Before the swap every click was a full load, which closed
it. Checked with Playwright on a build without the workaround: the dialog was still open after
the route changed.

- **Workaround:** `studio-sidebar.tsx` calls `setOpenMobile(false)` in an effect on
  `usePathname()`. It is narrower than the old site code (which closed on any click): tapping
  the item for the page already shown changes no pathname, so the sheet stays open.
- **Suggested fix:** `NavMain`, `NavProjects`, `NavSecondary` and the brand button close the
  mobile sheet on click (as the old site code did), or `ui/sidebar` closes it on navigation.

## 21. sidebar-08: no way to drop the Projects group or unused account-menu items (new)

**Still open.** `NavProjects` always draws its "Projects" label and a "More" row with no handler;
each project's menu (View, Share, Delete) has no handlers either, and `projects={[]}` leaves the
label and "More". In the account menu, an item without its handler still shows and does nothing
("Upgrade to Pro", "Billing" in Studio).

- **Workaround:** Studio passes its one series as the only project (linking to `/app/files`) and
  leaves the dead rows as shipped.
- **Suggested fix:** hide `NavProjects` when `projects` is empty (or a `showMore` / `onMore`
  prop), and draw an account-menu item only when its handler is given.
