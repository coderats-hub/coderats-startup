import { vision } from '@/content/site';
import { Section } from './section';
import { Trail } from './trail';

export function Vision() {
  return (
    <Section id="visao" title={vision.title}>
      <p className="statement">{vision.statement}</p>
      <ul className="shifts" aria-label="O que queremos mudar">
        {vision.shifts.map((s) => (
          <li key={s.from} className="shift">
            <span className="shift-from">
              <span className="visually-hidden">De </span>
              {s.from}
            </span>
            <span className="shift-arrow" aria-hidden="true">
              →
            </span>
            <span className="shift-to">
              <span className="visually-hidden">para </span>
              {s.to}
            </span>
          </li>
        ))}
      </ul>
      <Trail caption={vision.trailCaption} />
      <p className="closing">{vision.closing}</p>
    </Section>
  );
}
