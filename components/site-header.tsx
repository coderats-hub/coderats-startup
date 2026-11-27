import { nav } from '@/content/site';
import { a11y } from '@/content/ui';
import { ThemeToggle } from './theme-toggle';
import { Wordmark } from './wordmark';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-row">
        <a className="wordmark-link" href="#topo" aria-label={a11y.home}>
          <Wordmark className="wordmark" />
        </a>
        <ThemeToggle />
      </div>
      <nav className="nav" aria-label={a11y.sections}>
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
