import { changelog } from '@/content/changelog';
import { Wordmark } from './wordmark';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Wordmark className="wordmark" />
      <div className="footer-body">
        <div>
          <h2>Versões deste site</h2>
          <ul>
            {changelog.map((entry) => (
              <li key={entry.version}>
                {entry.version} ({entry.date}): {entry.note}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Links</h2>
          <ul>
            <li>
              <a href="https://coderats.club">CodeRats Club</a>
            </li>
            <li>
              <a href="https://github.com/coderats-hub">CodeRats no GitHub</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
