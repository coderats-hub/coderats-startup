// The site's own changelog, shown in the footer. Newest first.
export const changelog = [
  { version: '0.1', date: '2026-11', note: 'Primeira versão do site institucional.' },
] as const;

export const currentVersion = changelog[0].version;
