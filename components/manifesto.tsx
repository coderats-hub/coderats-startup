import { manifesto } from '@/content/site';
import { Section } from './section';

export function Manifesto() {
  return (
    <Section id="manifesto" title={manifesto.title}>
      <div className="manifesto">
        {manifesto.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="manifesto-closing">
          {manifesto.closing.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
    </Section>
  );
}
