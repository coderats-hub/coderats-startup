import { manifesto } from '@/content/site';
import { Rich } from './rich';
import { Section } from './section';

export function Manifesto() {
  return (
    <Section id="manifesto" title={manifesto.title}>
      <div className="manifesto">
        {manifesto.paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
        <p className="manifesto-closing">
          <Rich text={manifesto.closing} />
        </p>
      </div>
    </Section>
  );
}
