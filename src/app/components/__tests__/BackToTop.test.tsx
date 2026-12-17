import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import BackToTop from '../BackToTop';

describe('BackToTop', () => {
  it('renderiza e responde ao scroll e ao clique para voltar ao topo', () => {
    const scrollToMock = vi.fn();
    window.scrollTo = scrollToMock;

    render(<BackToTop />);

    // Quando oculto, fica fora da árvore de acessibilidade e não cria tab stop
    expect(screen.queryByRole('button', { name: /Voltar ao topo/i })).not.toBeInTheDocument();
    const hiddenButton = screen.getByRole('button', { hidden: true });
    expect(hiddenButton).toHaveAttribute('aria-hidden', 'true');
    expect(hiddenButton).toHaveAttribute('tabindex', '-1');
    expect(hiddenButton).toHaveClass('invisible');

    // Simula scroll além de 400px
    Object.defineProperty(window, 'scrollY', { value: 500, writable: true });
    fireEvent.scroll(window);

    const button = screen.getByRole('button', { name: /Voltar ao topo/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-hidden', 'false');
    expect(button).toHaveAttribute('tabindex', '0');
    expect(button).not.toHaveClass('invisible');

    // Clica para voltar ao topo
    fireEvent.click(button);
    expect(scrollToMock).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
