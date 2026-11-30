import type { Dictionary } from '@/content';
import { Section } from './section';

export function Values({ t }: { t: Dictionary }) {
  const { way } = t;
  return (
    <Section id="way" title={way.title}>
      <ul className="values">
        {way.values.map((value) => (
          <li key={value.name} className="value">
            <h3>{value.name}</h3>
            <p>{value.mantra}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
