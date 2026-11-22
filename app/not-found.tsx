import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="page hero">
      <h1 className="statement">Esta página não existe nesta versão do site.</h1>
      <p className="hero-lead">
        <Link href="/">Voltar para o início</Link>
      </p>
    </main>
  );
}
