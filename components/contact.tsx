import type { Dictionary } from '@/content';
import { Rich } from './rich';
import { Section } from './section';

/** How organizations, schools and the press reach the company. A mailto link only: the site has no forms. */
export function Contact({ t }: { t: Dictionary }) {
  const { contact } = t;
  const href = `mailto:${contact.email}`;
  return (
    <Section id="contact" title={contact.title}>
      <p className="statement statement--wide">
        <Rich text={contact.statement} />
      </p>
      <ul className="contact-topics" aria-label={contact.topicsLabel}>
        {contact.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
      <div className="contact-actions">
        <a className="action action--primary" href={href}>
          {contact.action}
        </a>
        <a className="contact-email" href={href}>
          {contact.email}
        </a>
      </div>
    </Section>
  );
}
