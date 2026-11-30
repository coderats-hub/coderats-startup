import { type Locale, getDictionary, localeInfo, otherLocale } from '@/content';
import { ThemeToggle } from './theme-toggle';
import { Wordmark } from './wordmark';

export function SiteHeader({ locale }: { locale: Locale }) {
  const { nav, a11y, theme, language } = getDictionary(locale);
  const other = otherLocale(locale);
  return (
    <header className="site-header">
      <div className="header-row">
        <a className="wordmark-link" href="#top" aria-label={a11y.home}>
          <Wordmark className="wordmark" />
        </a>
        <div className="header-tools">
          <a
            className="lang-switch"
            href={localeInfo[other].path}
            hrefLang={localeInfo[other].lang}
            lang={localeInfo[other].lang}
            aria-label={language.label}
            title={language.label}
          >
            {language.short}
          </a>
          <ThemeToggle toLight={theme.toLight} toDark={theme.toDark} />
        </div>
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
