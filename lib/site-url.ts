// Public origin of the site, used for absolute URLs (Open Graph, robots.txt, sitemap.xml).
// Required for production builds so a deployed site never points at localhost (SPEC-002 Q1: domain open).
const raw = process.env.SITE_URL;

if (!raw && process.env.NODE_ENV === 'production') {
  throw new Error('SITE_URL is not set. Build with SITE_URL=https://<domain> (local checks: SITE_URL=http://localhost:3000).');
}

export const siteUrl = (raw ?? 'http://localhost:3000').replace(/\/$/, '');
