import { footer } from '@/content/ui';
import { Wordmark } from './wordmark';

export function SiteFooter() {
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
