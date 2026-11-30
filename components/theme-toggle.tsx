'use client';

import { useEffect, useState } from 'react';
import { theme as copy } from '@/content/ui';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'coderats-theme';

function current(): Theme {
  const explicit = document.documentElement.getAttribute('data-theme');
  if (explicit === 'light' || explicit === 'dark') return explicit;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

/** Switches to the opposite of the theme on screen, so every click visibly changes something. */
export function ThemeToggle() {
  const [shown, setShown] = useState<Theme>('dark');

  useEffect(() => {
    // Read the theme the head script and the OS already applied before paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(current());
  }, []);

  function toggle() {
    const next: Theme = shown === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    setShown(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      {shown === 'dark' ? copy.toLight : copy.toDark}
    </button>
  );
}

/** Runs in <head> before paint so a stored theme never flashes. */
export const themeInitScript = `try{var t=localStorage.getItem('${STORAGE_KEY}');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`;
