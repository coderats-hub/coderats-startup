import type { Dictionary } from '@/content';
import { Rich } from './rich';
import { Section } from './section';

export function Manifesto({ t }: { t: Dictionary }) {
  const { manifesto } = t;
  return (
    <Section id="manifesto" title={manifesto.title}>
      <div className="manifesto">
        {manifesto.paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </div>
    </Section>
  );
}
