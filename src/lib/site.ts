import { headers } from "next/headers";

/**
 * Resolve the absolute base URL of the deployment for use in Stripe
 * `success_url` / `cancel_url`. Order of preference:
 *   1. Explicit `NEXT_PUBLIC_SITE_URL`
 *   2. Netlify-provided `URL` / `DEPLOY_PRIME_URL`
 *   3. Vercel-provided `VERCEL_URL`
 *   4. Origin of the incoming request (best-effort fallback)
 */
export async function getSiteUrl(): Promise<string> {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const netlify = process.env.URL || process.env.DEPLOY_PRIME_URL;
  if (netlify) return netlify.replace(/\/$/, "");

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`.replace(/\/$/, "");
  }

  const h = await headers();
  const host = h.get("host");
  const proto = h.get("x-forwarded-proto") || "http";
  if (host) return `${proto}://${host}`;

  return "http://localhost:3000";
}
