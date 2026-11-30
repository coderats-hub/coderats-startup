'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'coderats-theme';

function current(): Theme {
  const explicit = document.documentElement.getAttribute('data-theme');
  if (explicit === 'light' || explicit === 'dark') return explicit;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

/**
 * Icon button that switches to the opposite of the theme on screen. Both icons are rendered and CSS shows the
 * right one for the active theme (sun in dark, moon in light), so the icon is correct before hydration.
 */
export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const [shown, setShown] = useState<Theme>('dark');

  useEffect(() => {
    // Read the theme the head script and the OS already applied before paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(current());
  }, []);

  function toggle() {
    const next: Theme = current() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    setShown(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }

  const label = shown === 'dark' ? toLight : toDark;
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <svg className="theme-icon theme-icon--sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4.25" />
        <path d="M12 2.5v2.25M12 19.25v2.25M2.5 12h2.25M19.25 12h2.25M5.28 5.28l1.6 1.6M17.12 17.12l1.6 1.6M5.28 18.72l1.6-1.6M17.12 6.88l1.6-1.6" />
      </svg>
      <svg className="theme-icon theme-icon--moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.25 14.6A8.25 8.25 0 0 1 9.4 3.75a8.25 8.25 0 1 0 10.85 10.85Z" />
      </svg>
    </button>
  );
}

/** Runs in <head> before paint so a stored theme never flashes. */
export const themeInitScript = `try{var t=localStorage.getItem('${STORAGE_KEY}');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`;
