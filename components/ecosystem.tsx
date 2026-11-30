import { ecosystem } from '@/content/site';
import { Rich } from './rich';
import { Section } from './section';

export function Ecosystem() {
  return (
    <Section id="ecossistema" title={ecosystem.title}>
      <p className="lead-text">
        <Rich text={ecosystem.intro} />
      </p>
      <ul className="products">
        {ecosystem.products.map((product) => (
          <li key={product.id} className={`product product--${product.id}`}>
            <h3>
              <span className="product-dot" aria-hidden="true" />
              {product.name}
            </h3>
            <p>{product.text}</p>
            <a href={product.link.href}>{product.link.label}</a>
          </li>
        ))}
      </ul>
      <div className="commitments">
        <h3>{ecosystem.commitmentsTitle}</h3>
        <ul>
          {ecosystem.commitments.map((c) => (
            <li key={c}>
              <Rich text={c} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
