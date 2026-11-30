import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Home } from '@/components/home';
import { open } from '@/content';

describe('home page', () => {
  it('renders the sections in the agreed order', () => {
    const { container } = render(<Home locale="en" />);
    const ids = Array.from(container.querySelectorAll('main > section')).map((s) => s.id || 'hero');
    expect(ids).toEqual(['hero', 'belief', 'vision', 'ecosystem', 'way', 'manifesto', 'people', 'contact']);
  });

  it('renders the English hero headline with emphasis on evidence and evolution', () => {
    render(<Home locale="en" />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Real work becomes evidence.Evidence becomes evolution.');
    expect(Array.from(heading.querySelectorAll('em')).map((em) => em.textContent)).toEqual(['evidence', 'evolution']);
  });

  it('renders the Portuguese hero headline', () => {
    render(<Home locale="pt" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Trabalho real vira evidência.Evidência vira evolução.');
  });

  it('links to the other language from the header', () => {
    const { unmount } = render(<Home locale="en" />);
    const toPt = screen.getByRole('link', { name: 'Ver em português' });
    expect(toPt).toHaveAttribute('href', '/pt/');
    expect(toPt).toHaveAttribute('hreflang', 'pt-BR');
    unmount();
    render(<Home locale="pt" />);
    expect(screen.getByRole('link', { name: 'View in English' })).toHaveAttribute('href', '/');
  });

  it('the theme toggle is an icon button with an accessible name', () => {
    render(<Home locale="en" />);
    const toggle = screen.getByRole('button', { name: 'Switch to light theme' });
    expect(toggle.querySelectorAll('svg')).toHaveLength(2);
    expect(toggle.textContent).toBe('');
  });

  it('no longer uses the old motto anywhere', () => {
    for (const locale of ['en', 'pt'] as const) {
      const { container, unmount } = render(<Home locale={locale} />);
      expect(container.textContent).not.toMatch(/nenhuma versão|versão final|no version is final/i);
      unmount();
    }
  });

  it('renders emphasis from content markers', () => {
    render(<Home locale="en" />);
    const belief = document.getElementById('belief')!;
    expect(belief.querySelector('em')).toHaveTextContent('everything');
    expect(belief.querySelector('strong')).toHaveTextContent('little');
  });

  it('links the three products and lists the founders with translated areas', () => {
    render(<Home locale="en" />);
    const eco = document.getElementById('ecosystem')!;
    expect(within(eco).getByRole('link', { name: 'coderats.education' })).toHaveAttribute('href', 'https://coderats.education');
    const list = screen.getByRole('list', { name: 'Founders' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(6);
    expect(list).toHaveTextContent('CEO · Executive leadership · @marialmeida1');
    expect(within(list).getByRole('link', { name: /@marialmeida1/ })).toHaveAttribute('href', 'https://github.com/marialmeida1');
  });

  it('the contact section links to the company address in both languages', () => {
    for (const [locale, action] of [['en', 'Email us'], ['pt', 'Enviar e-mail']] as const) {
      const { unmount } = render(<Home locale={locale} />);
      const contact = document.getElementById('contact')!;
      expect(within(contact).getByRole('link', { name: action })).toHaveAttribute('href', 'mailto:contato@coderats.club');
      expect(within(contact).getByRole('link', { name: 'contato@coderats.club' })).toHaveAttribute('href', 'mailto:contato@coderats.club');
      expect(screen.getByRole('navigation').querySelector('a[href="#contact"]')).not.toBeNull();
      unmount();
    }
  });

  it('AC-2: never renders open (em aberto) topics', () => {
    for (const locale of ['en', 'pt'] as const) {
      const { container, unmount } = render(<Home locale={locale} />);
      for (const item of open) expect(container.textContent).not.toContain(item.topic);
      unmount();
    }
  });
});
