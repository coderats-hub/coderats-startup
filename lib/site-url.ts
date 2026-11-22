// Public origin of the site. Set SITE_URL at build time once hosting and domain are decided (SPEC-002 Q1).
export const siteUrl = (process.env.SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');
