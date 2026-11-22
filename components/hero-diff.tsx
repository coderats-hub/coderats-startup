import { hero } from '@/content/site';

export function HeroDiff() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="diff">
        {hero.removed.map((line) => (
          <span key={line} className="diff-line diff-line--removed">
            <span className="diff-marker" aria-hidden="true">
              −
            </span>
            <del>
              <span className="visually-hidden">Versão anterior: </span>
              {line}
            </del>
          </span>
        ))}
        <span className="diff-line diff-line--added">
          <span className="diff-marker" aria-hidden="true">
            +
          </span>
          <ins>{hero.added}</ins>
        </span>
      </h1>
      <div className="hero-follow">
        <p className="hero-lead">{hero.lead}</p>
        <div className="actions">
          {hero.actions.map((action, i) => (
            <a key={action.href} href={action.href} className={`action ${i === 0 ? 'action--primary' : 'action--secondary'}`}>
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
