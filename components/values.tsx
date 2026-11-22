import { way } from '@/content/site';
import { Section } from './section';

export function Values() {
  return (
    <Section id="jeito" title={way.title}>
      <div className="philosophy">
        <p className="statement">{way.philosophy}</p>
        <p>{way.intro}</p>
      </div>
      <ul className="values">
        {way.values.map((value) => (
          <li key={value.name} className="value">
            <h3>{value.name}</h3>
            <div className="value-detail">
              <p className="value-mantra">{value.mantra}</p>
              <p className="value-meaning">{value.meaning}</p>
              <ul className="value-behaviors" aria-label={`Como ${value.name} aparece no dia a dia`}>
                {value.behaviors.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
