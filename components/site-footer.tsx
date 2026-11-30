import type { Dictionary } from '@/content';
import { Wordmark } from './wordmark';

export function SiteFooter({ t }: { t: Dictionary }) {
  const { footer } = t;
  return (
    <footer className="site-footer">
      <Wordmark className="wordmark" />
      <ul className="footer-links">
        {footer.links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
