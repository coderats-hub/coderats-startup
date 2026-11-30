import { describe, expect, it } from 'vitest';
import { plain } from '@/components/rich';
import { founders } from '@/content/founders';
import * as site from '@/content/site';
import * as ui from '@/content/ui';

// Collects every string reachable from the rendered content modules (not the `open` list, which is never rendered).
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(plain(value));
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out));
  return out;
}

const rendered = { ...site, open: undefined };
const uiStrings = { ...ui, a11y: { ...ui.a11y, email: ui.a11y.email('X'), github: ui.a11y.github('X', 'y') } };
// GitHub handles are identifiers, not copy, so they are left out of the copy checks.
const allCopy = [...strings(rendered), ...strings(founders.map((f) => ({ name: f.name, role: f.role, area: f.area }))), ...strings(uiStrings)];

describe('SPEC-002 content rules', () => {
  it('AC-10: lists the six founders with exact names and current roles, in order', () => {
    expect(founders.map(({ name, role }) => ({ name, role }))).toEqual([
      { name: 'Mariana Almeida', role: 'CEO' },
      { name: 'Gustavo Henrique', role: 'CTO' },
      { name: 'Felipe Barros', role: 'CPO' },
      { name: 'Arthur Carvalho', role: 'COO' },
      { name: 'Matheus Almeida', role: 'CFO' },
      { name: 'Alice Salim', role: 'CMO' },
    ]);
  });

  it('AC-10: links each founder to the GitHub handle they gave', () => {
    expect(Object.fromEntries(founders.map((f) => [f.name, f.github]))).toEqual({
      'Alice Salim': 'alicesalim',
      'Arthur Carvalho': 'ArthurCRodrigues',
      'Felipe Barros': 'nkdwon',
      'Gustavo Henrique': 'ghrCastro',
      'Mariana Almeida': 'marialmeida1',
      'Matheus Almeida': 'matheusrma',
    });
  });

  it('AC-10: never invents contact data (emails only when provided, and valid)', () => {
    for (const f of founders) if (f.email) expect(f.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('AC-4: the ecosystem lists the three fronts, each with its own address', () => {
    expect(site.ecosystem.products.map((p) => p.link.href)).toEqual([
      'https://coderats.club',
      'https://coderats.education',
      'https://coderats.enterprises',
    ]);
  });

  it('AC-5: the commitments cover certification, data and limits', () => {
    const text = site.ecosystem.commitments.map(plain).join(' ').toLowerCase();
    expect(text).toContain('não é certificação');
    expect(text).toContain('não são mercadoria');
    expect(text).toContain('limites');
  });

  it('AC-2: open (em aberto) items are documented but never part of the rendered copy', () => {
    expect(site.open.length).toBeGreaterThan(0);
    expect(site.open.every((item) => item.status === 'aberto')).toBe(true);
    expect(strings(rendered)).not.toContain('aberto');
  });

  it('AC-6: no invented numbers, achievements, money talk or hype', () => {
    const denylist = [
      /pre[çc]o/i,
      /assinatura/i,
      /clientes?/i,
      /investiment/i,
      /\brodada\b/i,
      // claims of certifying people; the noun "certificação" appears only in disclaimers
      /certific(ad|amos|ar|a)(?!\p{L})/iu,
      /parceir/i,
      /usu[áa]rios/i,
      /revolucion/i,
      /disrupt/i,
      /plataforma definitiva/i,
      /futuro da ia/i,
      /l[íi]der (do|de) mercado/i,
    ];
    const hits = allCopy.flatMap((text) => denylist.filter((re) => re.test(text)).map((re) => `${re} in "${text}"`));
    expect(hits).toEqual([]);
  });

  it('AC-6: no numbers anywhere in the copy', () => {
    expect(allCopy.filter((text) => /\d/.test(text))).toEqual([]);
  });

  it('the hero says what the company does: real work, evidence, evolution', () => {
    expect(site.hero.title.map(plain)).toEqual(['Trabalho real vira evidência.', 'Evidência vira evolução.']);
  });

  it('rich markers are balanced in every string', () => {
    const raw: string[] = [];
    const collect = (v: unknown) => {
      if (typeof v === 'string') raw.push(v);
      else if (Array.isArray(v)) v.forEach(collect);
      else if (v && typeof v === 'object') Object.values(v).forEach(collect);
    };
    collect(rendered);
    for (const text of raw) expect(plain(text)).not.toContain('*');
  });
});
