import { ecosystem } from '@/content/site';
import { Section } from './section';

export function Ecosystem() {
  return (
    <Section id="ecossistema" title={ecosystem.title}>
      <p className="prose">{ecosystem.intro}</p>
      <ul className="products">
        {ecosystem.products.map((product) => (
          <li key={product.id} className="product" data-status={product.status}>
            <div className="product-head">
              <h3>
                <span className={`product-dot product-dot--${product.id}`} aria-hidden="true" />
                {product.name}
              </h3>
              <span className="product-status">{product.statusLabel}</span>
            </div>
            {product.tagline ? <p className="product-tagline">{product.tagline}</p> : null}
            <p>{product.text}</p>
            {product.link ? <a href={product.link.href}>{product.link.label}</a> : null}
          </li>
        ))}
      </ul>
      <div className="commitments" aria-labelledby="limites-title">
        <h3 id="limites-title">{ecosystem.commitmentsTitle}</h3>
        <ul>
          {ecosystem.commitments.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
