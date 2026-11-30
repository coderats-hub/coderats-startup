import { describe, expect, it } from 'vitest';
import { plain } from '@/components/rich';
import { type Dictionary, getDictionary, locales, open } from '@/content';
import { en } from '@/content/en';
import { founders } from '@/content/founders';
import { pt } from '@/content/pt';

// Every string a visitor can read in one language (functions called with sample values).
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(plain(value));
  else if (typeof value === 'function') out.push(plain(String(value('X', 'y'))));
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out));
  return out;
}

function rawStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => rawStrings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => rawStrings(v, out));
  return out;
}

// GitHub handles are identifiers, not copy, so they are left out of the copy checks.
const copyOf = (t: Dictionary) => [...strings(t), ...founders.map((f) => f.name), ...founders.map((f) => f.role)];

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

  it('AC-2: open (em aberto) items are documented but never part of any language', () => {
    expect(open.length).toBeGreaterThan(0);
    expect(open.every((item) => item.status === 'aberto')).toBe(true);
    for (const locale of locales) {
      const copy = copyOf(getDictionary(locale)).join(' ');
      for (const item of open) expect(copy).not.toContain(item.topic);
    }
  });

  it('English is the default and keeps the same structure as Portuguese', () => {
    expect(locales[0]).toBe('en');
    const shape = (t: Dictionary) => ({
      nav: t.nav.map((n) => n.href),
      hero: t.hero.title.length,
      steps: t.belief.steps.map((s) => s.id),
      shifts: t.vision.shifts.length,
      products: t.ecosystem.products.map((p) => [p.id, p.link.href]),
      commitments: t.ecosystem.commitments.length,
      values: t.way.values.map((v) => v.status),
      paragraphs: t.manifesto.paragraphs.length,
      contact: [t.contact.topics.length, t.contact.email],
      footer: t.footer.links.map((l) => l.href),
    });
    expect(shape(en)).toEqual(shape(pt));
  });

  it('the company contact is contato@coderats.club everywhere', () => {
    for (const t of [en, pt]) {
      expect(t.contact.email).toBe('contato@coderats.club');
      expect(t.footer.links.map((l) => l.href)).toContain('mailto:contato@coderats.club');
    }
  });

  it('AC-4: the ecosystem lists the three fronts, each with its own address', () => {
    for (const t of [en, pt]) {
      expect(t.ecosystem.products.map((p) => p.link.href)).toEqual([
        'https://coderats.club',
        'https://coderats.education',
        'https://coderats.enterprises',
      ]);
    }
  });

  it('AC-5: the commitments cover certification, data and limits, in both languages', () => {
    const ptText = pt.ecosystem.commitments.map(plain).join(' ').toLowerCase();
    expect(ptText).toContain('não é certificação');
    expect(ptText).toContain('não são mercadoria');
    expect(ptText).toContain('limites');
    const enText = en.ecosystem.commitments.map(plain).join(' ').toLowerCase();
    expect(enText).toContain('is not a certification');
    expect(enText).toContain('is not a commodity');
    expect(enText).toContain('limits');
  });

  it('AC-6: no invented numbers, achievements, money talk or hype (Portuguese)', () => {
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
    const hits = copyOf(pt).flatMap((text) => denylist.filter((re) => re.test(text)).map((re) => `${re} in "${text}"`));
    expect(hits).toEqual([]);
  });

  it('AC-6: no invented numbers, achievements, money talk or hype (English)', () => {
    const denylist = [
      /pric(e|ing)/i,
      /subscri/i,
      /customers?/i,
      /clients?/i,
      /invest/i,
      /funding|\bround\b/i,
      // claims of certifying people; the noun "certification" appears only in disclaimers
      /certif(y|ied|ies)/i,
      /partners?/i,
      /\busers\b/i,
      /revolution/i,
      /disrupt/i,
      /ultimate platform/i,
      /future of ai/i,
      /market leader/i,
      /world[- ]class/i,
    ];
    const hits = copyOf(en).flatMap((text) => denylist.filter((re) => re.test(text)).map((re) => `${re} in "${text}"`));
    expect(hits).toEqual([]);
  });

  it('AC-6: no numbers anywhere in the copy', () => {
    for (const t of [en, pt]) expect(copyOf(t).filter((text) => /\d/.test(text))).toEqual([]);
  });

  it('the hero says what the company does: real work, evidence, evolution', () => {
    expect(en.hero.title.map(plain)).toEqual(['Real work becomes evidence.', 'Evidence becomes evolution.']);
    expect(pt.hero.title.map(plain)).toEqual(['Trabalho real vira evidência.', 'Evidência vira evolução.']);
  });

  it('rich markers are balanced in every string', () => {
    for (const t of [en, pt]) for (const text of rawStrings(t)) expect(plain(text)).not.toContain('*');
  });
});
