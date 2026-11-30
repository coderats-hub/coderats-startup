import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '@/app/page';
import { open } from '@/content/site';

describe('home page', () => {
  it('renders the sections in the agreed order', () => {
    const { container } = render(<Home />);
    const ids = Array.from(container.querySelectorAll('main > section')).map((s) => s.id || 'hero');
    expect(ids).toEqual(['hero', 'crenca', 'visao', 'ecossistema', 'jeito', 'manifesto', 'pessoas']);
  });

  it('renders the hero headline with emphasis on evidence and evolution', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Trabalho real vira evidência.Evidência vira evolução.');
    expect(Array.from(heading.querySelectorAll('em')).map((em) => em.textContent)).toEqual(['evidência', 'evolução']);
  });

  it('no longer uses the old motto anywhere', () => {
    const { container } = render(<Home />);
    expect(container.textContent).not.toMatch(/nenhuma versão|versão final/i);
  });

  it('renders emphasis from content markers', () => {
    render(<Home />);
    const belief = document.getElementById('crenca')!;
    expect(belief.querySelector('em')).toHaveTextContent('tudo');
    expect(belief.querySelector('strong')).toHaveTextContent('pouco');
  });

  it('links the three products and lists the founders', () => {
    render(<Home />);
    const eco = document.getElementById('ecossistema')!;
    expect(within(eco).getByRole('link', { name: 'coderats.education' })).toHaveAttribute('href', 'https://coderats.education');
    const list = screen.getByRole('list', { name: 'Fundadores' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(6);
    expect(within(list).getByRole('link', { name: /@marialmeida1/ })).toHaveAttribute('href', 'https://github.com/marialmeida1');
  });

  it('AC-2: never renders open (em aberto) topics', () => {
    const { container } = render(<Home />);
    for (const item of open) expect(container.textContent).not.toContain(item.topic);
  });

  it('shows no draft or version notices', () => {
    const { container } = render(<Home />);
    expect(container.textContent).not.toMatch(/rascunho|versões deste site/i);
  });
});
