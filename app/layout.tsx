import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { themeInitScript } from '@/components/theme-toggle';
import { siteUrl } from '@/lib/site-url';
import '@/styles/site.css';

const mona = localFont({
  src: [
    { path: './fonts/MonaSans-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/MonaSans-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/MonaSans-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/MonaSans-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-mona',
  display: 'swap',
});

const description =
  'A CodeRats estuda e acelera a evolução técnica de quem desenvolve software, a partir de evidências do trabalho real.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'CodeRats',
  description,
  openGraph: {
    title: 'CodeRats. Nenhuma versão é definitiva.',
    description,
    locale: 'pt_BR',
    type: 'website',
    siteName: 'CodeRats',
  },
  twitter: { card: 'summary_large_image', title: 'CodeRats. Nenhuma versão é definitiva.', description },
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
