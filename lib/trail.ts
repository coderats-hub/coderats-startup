// Deterministic "rastro": a series of contributions whose level rises, plateaus, dips and rises again.
// Pure and seeded, so the SVG is identical on every build and testable.

export type TrailPoint = { x: number; y: number };

// Phases of evolution: [number of contributions, average change per contribution]
const PHASES: ReadonlyArray<readonly [number, number]> = [
  [7, 2.2], // early learning
  [6, 0.15], // plateau
  [4, -1.6], // setback
  [8, 2.6], // new growth
  [5, 0.1], // plateau
  [3, -0.9], // small setback
  [9, 1.9], // growth
];

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function trailLevels(seed = 2026): number[] {
  const random = mulberry32(seed);
  const levels: number[] = [0];
  for (const [count, delta] of PHASES) {
    for (let i = 0; i < count; i += 1) {
      const jitter = (random() - 0.5) * 1.2;
      levels.push(levels[levels.length - 1] + delta + jitter);
    }
  }
  return levels;
}

/** Maps levels to SVG coordinates inside width × height, with `pad` on every side. */
export function trailPoints(width: number, height: number, pad: number, seed?: number): TrailPoint[] {
  const levels = trailLevels(seed);
  const min = Math.min(...levels);
  const max = Math.max(...levels);
  const stepX = (width - pad * 2) / (levels.length - 1);
  return levels.map((level, i) => ({
    x: Math.round((pad + i * stepX) * 10) / 10,
    y: Math.round((height - pad - ((level - min) / (max - min)) * (height - pad * 2)) * 10) / 10,
  }));
}
