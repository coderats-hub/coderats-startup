import { belief } from '@/content/site';
import { a11y } from '@/content/ui';
import { BeliefDiagram } from './belief-diagram';
import { Rich } from './rich';
import { Section } from './section';

export function Belief() {
  return (
    <Section id="crenca" title={belief.title}>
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
