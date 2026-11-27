import { Belief } from '@/components/belief';
import { Ecosystem } from '@/components/ecosystem';
import { HeroDiff } from '@/components/hero-diff';
import { Manifesto } from '@/components/manifesto';
import { People } from '@/components/people';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Values } from '@/components/values';
import { Vision } from '@/components/vision';
import { a11y } from '@/content/ui';

export default function Home() {
  return (
    <div className="page" id="topo">
      <a className="skip-link" href="#conteudo">
        {a11y.skipLink}
      </a>
      <SiteHeader />
      <main id="conteudo">
        <HeroDiff />
        <Belief />
        <Vision />
        <Ecosystem />
        <Values />
        <Manifesto />
        <People />
      </main>
      <SiteFooter />
    </div>
  );
}
