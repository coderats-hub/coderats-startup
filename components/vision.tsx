import type { Dictionary } from '@/content';
import { Rich } from './rich';
import { Section } from './section';
import { Trail } from './trail';

export function Vision({ t }: { t: Dictionary }) {
  const { vision, a11y } = t;
  return (
    <Section id="vision" title={vision.title}>
      <p className="vision-statement">
        <Rich text={vision.statement} />
      </p>
      <Trail caption={vision.trailCaption} label={vision.trailLabel} />
      <ul className="shifts" aria-label={a11y.shifts}>
        {vision.shifts.map((s) => (
          <li key={s.from} className="shift">
            <del className="shift-from">
              <span className="visually-hidden">{a11y.shiftFrom}</span>
              {s.from}
            </del>
            <strong className="shift-to">
              <span className="visually-hidden">{a11y.shiftTo}</span>
              {s.to}
            </strong>
          </li>
        ))}
      </ul>
    </Section>
  );
}
