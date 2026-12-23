import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NavbarClient } from '../NavbarClient';

const { useActiveSectionMock, usePathnameMock } = vi.hoisted(() => ({
  useActiveSectionMock: vi.fn(),
  usePathnameMock: vi.fn(),
}));

vi.mock('@/app/hooks/useActiveSection', () => ({
  useActiveSection: useActiveSectionMock,
}));

vi.mock('next/navigation', () => ({
  usePathname: usePathnameMock,
}));

describe('NavbarClient', () => {
  beforeEach(() => {
    useActiveSectionMock.mockReset();
    usePathnameMock.mockReset();
    usePathnameMock.mockReturnValue('/');
    window.history.replaceState(null, '', '/');
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, '', '/');
  });

  it('indica o link da seção ativa como localização atual', () => {
    useActiveSectionMock.mockReturnValue('processo');

    render(<NavbarClient />);

    expect(screen.getByRole('link', { name: 'Processo' })).toHaveAttribute(
      'aria-current',
      'location'
    );
    expect(screen.getByRole('link', { name: 'Projetos' })).not.toHaveAttribute('aria-current');
  });

  it('aplica a mesma semântica ao CTA de contato quando ativo e desmarca os links centrais', () => {
    useActiveSectionMock.mockReturnValue('contato');

    render(<NavbarClient />);

    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute(
      'aria-current',
      'location'
    );
    for (const name of ['Projetos', 'Processo', 'Habilidades', 'Sobre']) {
      const link = screen.getByRole('link', { name });
      expect(link).not.toHaveAttribute('aria-current');
      expect(link.className).not.toContain('text-accent');
    }
  });

  it('não marca Projetos nem nenhum item como ativo quando a Hero (home) está no topo', () => {
    useActiveSectionMock.mockReturnValue('home');

    render(<NavbarClient />);

    for (const name of ['Projetos', 'Processo', 'Habilidades', 'Sobre', 'Contato']) {
      const link = screen.getByRole('link', { name });
      expect(link).not.toHaveAttribute('aria-current');
      expect(link.className).not.toContain('text-accent');
    }
  });

  it('rola suavemente para o topo e limpa o hash ao clicar em Tharcio.dev na Home', () => {
    useActiveSectionMock.mockReturnValue('contato');
    window.history.replaceState(null, '', '/#contato');
    const replaceStateSpy = vi.spyOn(window.history, 'replaceState');

    render(<NavbarClient />);

    const brandLink = screen.getByRole('link', { name: 'Tharcio.dev, voltar para o início' });
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    brandLink.dispatchEvent(clickEvent);

    expect(clickEvent.defaultPrevented).toBe(true);
    expect(replaceStateSpy).toHaveBeenCalledWith(null, '', '/');
    expect(window.location.hash).toBe('');
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('rola para o topo ao clicar em Tharcio.dev na Home mesmo sem hash na URL', () => {
    useActiveSectionMock.mockReturnValue('sobre-mim');
    const replaceStateSpy = vi.spyOn(window.history, 'replaceState');

    render(<NavbarClient />);

    const brandLink = screen.getByRole('link', { name: 'Tharcio.dev, voltar para o início' });
    fireEvent.click(brandLink);

    expect(replaceStateSpy).not.toHaveBeenCalled();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('respeita prefers-reduced-motion: reduce usando behavior auto ao voltar ao topo', () => {
    useActiveSectionMock.mockReturnValue('projetos');
    vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<NavbarClient />);

    fireEvent.click(screen.getByRole('link', { name: 'Tharcio.dev, voltar para o início' }));

    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  });

  it('mantém a navegação padrão do Link fora da Home e em cliques com modificadores', () => {
    usePathnameMock.mockReturnValue('/projetos/manutflow');
    useActiveSectionMock.mockReturnValue('');

    const { rerender } = render(<NavbarClient />);

    const brandLink = screen.getByRole('link', { name: 'Tharcio.dev, voltar para o início' });
    const otherRouteClick = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    brandLink.dispatchEvent(otherRouteClick);

    expect(otherRouteClick.defaultPrevented).toBe(false);
    expect(window.scrollTo).not.toHaveBeenCalled();

    usePathnameMock.mockReturnValue('/');
    rerender(<NavbarClient />);

    const ctrlClick = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      button: 0,
      ctrlKey: true,
    });
    brandLink.dispatchEvent(ctrlClick);

    expect(ctrlClick.defaultPrevented).toBe(false);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});
