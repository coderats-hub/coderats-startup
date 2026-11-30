import { type Locale, getDictionary } from '@/content';
import { Belief } from './belief';
import { Contact } from './contact';
import { Ecosystem } from './ecosystem';
import { Hero } from './hero';
import { Manifesto } from './manifesto';
import { People } from './people';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { Values } from './values';
import { Vision } from './vision';

/** The whole page in one language. */
export function Home({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="page" id="top">
      <a className="skip-link" href="#content">
        {t.a11y.skipLink}
      </a>
      <SiteHeader locale={locale} />
      <main id="content">
        <Hero t={t} />
        <Belief t={t} />
        <Vision t={t} />
        <Ecosystem t={t} />
        <Values t={t} />
        <Manifesto t={t} />
        <People t={t} />
        <Contact t={t} />
      </main>
      <SiteFooter t={t} />
    </div>
  );
}
