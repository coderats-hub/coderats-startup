import { describe, expect, it } from 'vitest';
import { changelog } from '@/content/changelog';
import { founders } from '@/content/founders';
import * as site from '@/content/site';

// Collects every string reachable from the rendered content modules (not the `open` list, which is never rendered).
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out));
  return out;
}

const rendered = { ...site, open: undefined };
const allCopy = [...strings(rendered), ...strings(founders), ...strings(changelog)];

describe('SPEC-002 content rules', () => {
  it('AC-10: lists the six founders with exact names and roles, in order', () => {
    expect(founders).toEqual([
      { name: 'Mariana Almeida', role: 'CEO' },
      { name: 'Gustavo Henrique', role: 'CTO' },
      { name: 'Felipe Barros', role: 'CPO' },
      { name: 'Arthur Carvalho', role: 'COO' },
      { name: 'Matheus Almeida', role: 'Head of Engineering & Platform' },
      { name: 'Alice Salim', role: 'Head of Growth' },
    ]);
  });

  it('AC-4: only the Club is live; Education and Enterprise are future directions', () => {
    const byId = Object.fromEntries(site.ecosystem.products.map((p) => [p.id, p]));
    expect(byId.club.status).toBe('em-operacao');
    expect(byId.education.status).toBe('direcao-futura');
    expect(byId.enterprise.status).toBe('direcao-futura');
    expect(byId.education.link).toBeNull();
    expect(byId.enterprise.link).toBeNull();
  });

  it('AC-5: the commitments block covers certification, data and limits', () => {
    const text = site.ecosystem.commitments.join(' ').toLowerCase();
    expect(text).toContain('não é certificação');
    expect(text).toContain('não são mercadoria');
    expect(text).toContain('limites');
  });

  it('AC-2: nothing rendered is tagged as open (em aberto)', () => {
    const statuses = strings(rendered).filter((s) => s === 'aberto');
    expect(statuses).toEqual([]);
    expect(site.open.every((item) => item.status === 'aberto')).toBe(true);
  });

  it('AC-6: no invented numbers, achievements, money talk or hype', () => {
    const denylist = [
      /pre[çc]o/i,
      /\bplanos?\b/i,
      /assinatura/i,
      /clientes?/i,
      /investiment/i,
      /\brodada\b/i,
      /certificad/i,
      /parceri/i,
      /revolucion/i,
      /disrupt/i,
      /plataforma definitiva/i,
      /futuro da ia/i,
      /\d+\s*(\+|mil\b|milh)/i,
      /\d+\s*%/,
    ];
    const hits = allCopy.flatMap((text) => denylist.filter((re) => re.test(text)).map((re) => `${re} in "${text}"`));
    expect(hits).toEqual([]);
  });

  it('keeps the central philosophy in the hero', () => {
    expect(site.hero.added).toBe('Nenhuma versão é definitiva.');
  });
});
