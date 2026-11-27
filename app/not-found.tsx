import Link from 'next/link';
import { notFound } from '@/content/ui';

export default function NotFound() {
  return (
    <main className="page hero">
      <h1 className="statement">{notFound.title}</h1>
      <p className="hero-lead">
        <Link href="/">{notFound.back}</Link>
      </p>
    </main>
  );
}
