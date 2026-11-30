// Public origin of the site, used for absolute URLs (Open Graph, robots.txt, sitemap.xml).
// Order: SITE_URL → on Vercel, the production domain (production) or the deployment URL (previews).
// Any other production build without a URL fails, so a deployed site never points at localhost.

export function resolveSiteUrl(env: Record<string, string | undefined>): string {
  const vercelHost = env.VERCEL_ENV === 'production' ? env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL : env.VERCEL_URL;
  const raw = env.SITE_URL || (vercelHost ? `https://${vercelHost}` : undefined);

  if (!raw && env.NODE_ENV === 'production') {
    throw new Error(
      'SITE_URL is not set. Build with SITE_URL=https://<domain> (local checks: SITE_URL=http://localhost:3000). On Vercel it is derived automatically.',
    );
  }

  return (raw ?? 'http://localhost:3000').replace(/\/$/, '');
}

export const siteUrl = resolveSiteUrl(process.env);
