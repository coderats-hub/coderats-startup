import type { Dictionary } from '@/content';
import { Rich } from './rich';

export function Hero({ t }: { t: Dictionary }) {
  const { hero } = t;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-title">
        {hero.title.map((line) => (
          <span key={line} className="hero-title-line">
            <Rich text={line} />
          </span>
        ))}
      </h1>
      <p className="hero-lead">
        <Rich text={hero.lead} />
      </p>
      <div className="actions">
        {hero.actions.map((action, i) => (
          <a key={action.href} href={action.href} className={`action ${i === 0 ? 'action--primary' : 'action--secondary'}`}>
            {action.label}
          </a>
        ))}
      </div>
    </section>
  );
}
