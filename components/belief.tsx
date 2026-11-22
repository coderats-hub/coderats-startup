import { belief } from '@/content/site';
import { Section } from './section';

export function Belief() {
  return (
    <Section id="crenca" title={belief.title}>
      <p className="statement">{belief.statement}</p>
      <div className="prose">
        {belief.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <ol className="steps" aria-label="Do registro à evolução">
        {belief.steps.map((step) => (
          <li key={step.name} className="step">
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
