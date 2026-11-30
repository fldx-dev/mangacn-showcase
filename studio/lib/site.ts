// Made-up studio, creator and series: Studio's sample data. Nothing here is a real person or IP.
export const STUDIO = {
  name: "Hollow Kite Studio",
  tagline: "Weekly serial desk",
  creator: { name: "Noa Kirishima", email: "noa@hollowkite.example" },
  series: "Lantern Tide",
} as const;

/**
 * Where the site is served from, without a trailing slash. Set NEXT_PUBLIC_SITE_URL in production.
 * Without it, a Vercel production deploy uses the project's production domain (never its own
 * *.vercel.app deployment host), a preview its deployment URL, and a local build localhost.
 * The VERCEL_* variables are server-only, so import this from server code (metadata, robots, sitemap).
 */
const VERCEL_HOST =
  process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL
    : process.env.VERCEL_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (VERCEL_HOST ? `https://${VERCEL_HOST}` : "http://localhost:3000")
).replace(/\/+$/, "");
