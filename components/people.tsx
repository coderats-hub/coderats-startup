import type { Dictionary } from '@/content';
import { founders } from '@/content/founders';
import { Section } from './section';

export function People({ t }: { t: Dictionary }) {
  const { people, a11y } = t;
  return (
    <Section id="people" title={people.title}>
      <p className="lead-text">{people.intro}</p>
      <ul className="founders" aria-label={a11y.founders}>
        {founders.map((f) => (
          <li key={f.name} className="founder">
            <span className="founder-name">{f.name}</span>
            <span className="founder-role">
              {f.role} · {people.areas[f.role]} ·{' '}
              <a href={`https://github.com/${f.github}`} aria-label={a11y.github(f.name, f.github)}>
                @{f.github}
              </a>
            </span>
            {f.email ? (
              <a className="founder-email" href={`mailto:${f.email}`} aria-label={a11y.email(f.name)}>
                {f.email}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
