import type { MetadataRoute } from 'next';
import { localeInfo, locales } from '@/content';
import { siteUrl } from '@/lib/site-url';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [localeInfo[l].lang, `${siteUrl}${localeInfo[l].path}`]));
  return locales.map((l) => ({
    url: `${siteUrl}${localeInfo[l].path}`,
    changeFrequency: 'monthly' as const,
    priority: l === 'en' ? 1 : 0.9,
    alternates: { languages },
  }));
}
