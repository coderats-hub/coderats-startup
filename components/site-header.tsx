import { nav } from '@/content/site';
import { ThemeToggle } from './theme-toggle';
import { Wordmark } from './wordmark';

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark-link" href="#topo" aria-label="CodeRats, início da página">
        <Wordmark className="wordmark" />
      </a>
      <div className="header-tools">
        <nav className="nav" aria-label="Seções">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
