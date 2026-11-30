/**
 * Where the site is served from, without a trailing slash. Set NEXT_PUBLIC_SITE_URL in production;
 * a Vercel preview falls back to its own deployment URL, local builds to localhost.
 * VERCEL_URL is server-only, so import this from server code (metadata, robots, sitemap).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");
