import { founders } from '@/content/founders';
import { people } from '@/content/site';
import { Section } from './section';

export function People() {
  return (
    <Section id="pessoas" title={people.title}>
      <p className="prose">{people.intro}</p>
      <ul className="founders" aria-label="Fundadores">
        {founders.map((f) => (
          <li key={f.name} className="founder">
            <span className="founder-name">{f.name}</span>
            <span className="founder-role">{f.role}</span>
          </li>
        ))}
      </ul>
      <p className="principle">{people.principle}</p>
    </Section>
  );
}
