import { describe, expect, it } from 'vitest';
import { trailLevels, trailPoints } from '@/lib/trail';

describe('trail', () => {
  it('is deterministic for the same seed', () => {
    expect(trailLevels(7)).toEqual(trailLevels(7));
  });

  it('is not monotonic: it has setbacks', () => {
    const levels = trailLevels();
    const dips = levels.filter((l, i) => i > 0 && l < levels[i - 1]).length;
    expect(dips).toBeGreaterThan(2);
    expect(levels[levels.length - 1]).toBeGreaterThan(levels[0]);
  });

  it('stays inside the drawing area', () => {
    const points = trailPoints(1000, 260, 12);
    for (const p of points) {
      expect(p.x).toBeGreaterThanOrEqual(12);
      expect(p.x).toBeLessThanOrEqual(988);
      expect(p.y).toBeGreaterThanOrEqual(12);
      expect(p.y).toBeLessThanOrEqual(248);
    }
  });
});
