// 404 for any unmatched URL. With one root layout per language there is no single layout to compose a 404 from,
// so this page brings its own shell (Next `experimental.globalNotFound`). Bilingual, English first.
import type { Metadata } from 'next';
import Link from 'next/link';
import { en } from '@/content/en';
import { pt } from '@/content/pt';
import { RootShell } from '@/lib/root';
import '@/styles/site.css';

export const metadata: Metadata = { title: `${en.notFound.title} · CodeRats`, robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <main className="page hero">
        <h1 className="statement">{en.notFound.title}</h1>
        <p className="hero-lead">
          <Link href="/">{en.notFound.back}</Link>
        </p>
        <p className="hero-lead" lang="pt-BR">
          {pt.notFound.title} <Link href="/pt/">{pt.notFound.back}</Link>
        </p>
      </main>
    </RootShell>
  );
}
