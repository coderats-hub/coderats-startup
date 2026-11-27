import { Fragment } from 'react';

/** Renders content strings with *itálico* and **negrito** markers. No other markup is supported. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/** Plain text of a rich string (for aria labels and tests). */
export function plain(text: string) {
  return text.replace(/\*\*([^*]+)\*\*|\*([^*]+)\*/g, '$1$2');
}
