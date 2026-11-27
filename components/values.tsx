import { way } from '@/content/site';
import { Rich } from './rich';
import { Section } from './section';

export function Values() {
  return (
    <Section id="jeito" title={way.title}>
      <p className="statement">
        <Rich text={way.philosophy} />
      </p>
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
