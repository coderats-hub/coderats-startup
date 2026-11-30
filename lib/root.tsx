// Shared root shell and metadata for the per-language root layouts (app/(en), app/(pt)).
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { themeInitScript } from '@/components/theme-toggle';
import { type Locale, getDictionary, localeInfo, locales } from '@/content';
import { siteUrl } from '@/lib/site-url';

const mona = localFont({
  src: [
    { path: '../app/fonts/MonaSans-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../app/fonts/MonaSans-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../app/fonts/MonaSans-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../app/fonts/MonaSans-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-mona',
  display: 'swap',
});

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((l) => [localeInfo[l].lang, localeInfo[l].path]));
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: localeInfo[locale].path, languages: { ...languages, 'x-default': localeInfo.en.path } },
    openGraph: {
      title: meta.shareTitle,
      description: meta.description,
      url: localeInfo[locale].path,
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      type: 'website',
      siteName: 'CodeRats',
    },
    twitter: { card: 'summary_large_image', title: meta.shareTitle, description: meta.description },
  };
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
  ],
};

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={localeInfo[locale].lang} className={mona.variable} suppressHydrationWarning>
      {/* This is the root layout's <html>, shared by app/(en) and app/(pt); the lint rule only recognizes layout files. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
