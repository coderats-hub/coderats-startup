import { trailPoints } from '@/lib/trail';

const W = 1000;
const H = 260;
const PAD = 12;

export function Trail({ caption }: { caption: string }) {
  const points = trailPoints(W, H, PAD);
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
  return (
    <figure className="trail">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Linha de contribuições que sobe, estabiliza, recua e volta a subir">
        <line className="trail-base" x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} />
        <path className="trail-line" d={d} pathLength={1} />
        {points.map((p, i) => (
          <circle
            key={`${p.x}-${p.y}`}
            className={i === points.length - 1 ? 'trail-point trail-point--last' : 'trail-point'}
            cx={p.x}
            cy={p.y}
            r={i === points.length - 1 ? 5 : 3}
          />
        ))}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
