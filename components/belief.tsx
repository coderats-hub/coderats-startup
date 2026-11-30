import type { Dictionary } from '@/content';
import { BeliefDiagram } from './belief-diagram';
import { Rich } from './rich';
import { Section } from './section';

export function Belief({ t }: { t: Dictionary }) {
  const { belief, a11y } = t;
  return (
    <Section id="belief" title={belief.title}>
      <p className="statement statement--wide">
        <Rich text={belief.statement} />
      </p>
      <figure className="belief-figure">
        <BeliefDiagram label={belief.diagramLabel} />
        <ol className="steps" aria-label={a11y.steps}>
          {belief.steps.map((step) => (
            <li key={step.id} className={`step step--${step.id}`}>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </figure>
      <p className="gap-line">
        <Rich text={belief.gap} />
      </p>
    </Section>
  );
}
