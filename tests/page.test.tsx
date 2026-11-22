import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '@/app/page';

describe('home page', () => {
  it('renders the seven sections in the spec order', () => {
    const { container } = render(<Home />);
    const ids = Array.from(container.querySelectorAll('main > section')).map((s) => s.id || 'hero');
    expect(ids).toEqual(['hero', 'crenca', 'manifesto', 'jeito', 'ecossistema', 'pessoas', 'visao']);
  });

  it('renders the hero as a diff with removed and added lines', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.querySelectorAll('del')).toHaveLength(2);
    expect(within(heading).getByText('Nenhuma versão é definitiva.').tagName).toBe('INS');
  });

  it('shows status labels for every product', () => {
    render(<Home />);
    expect(screen.getByText('Em operação')).toBeInTheDocument();
    expect(screen.getAllByText('Direção futura')).toHaveLength(2);
  });

  it('lists the founders', () => {
    render(<Home />);
    expect(within(screen.getByRole('list', { name: 'Fundadores' })).getAllByRole('listitem')).toHaveLength(6);
  });
});
