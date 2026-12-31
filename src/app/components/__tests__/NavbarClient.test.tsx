import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NavbarClient } from '../NavbarClient';

const { usePathnameMock } = vi.hoisted(() => ({
  usePathnameMock: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  usePathname: usePathnameMock,
}));

function mockMatchMedia(reducedMotion: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)' ? reducedMotion : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('NavbarClient', () => {
  const originalScrollIntoView = Element.prototype.scrollIntoView;
  let sectionEl: HTMLDivElement;

  beforeEach(() => {
    usePathnameMock.mockReset();
    usePathnameMock.mockReturnValue('/');
    mockMatchMedia(false);
    Element.prototype.scrollIntoView = vi.fn();
    window.history.replaceState(null, '', '/');

    sectionEl = document.createElement('div');
    sectionEl.id = 'projetos';
    document.body.appendChild(sectionEl);
  });

  afterEach(() => {
    sectionEl.remove();
    Element.prototype.scrollIntoView = originalScrollIntoView;
    window.history.replaceState(null, '', '/');
    vi.restoreAllMocks();
  });

  it('renderiza os links compactos na ordem definitiva e o botão de idioma na Home', () => {
    render(<NavbarClient />);

    const nav = screen.getByRole('navigation', { name: 'Principal' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '#projetos');
    expect(screen.getByRole('link', { name: 'Processo' })).toHaveAttribute('href', '#processo');
    expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '#sobre');
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '#contato');
    expect(screen.getByRole('button', { name: 'Switch to English' })).toHaveTextContent('EN');
  });

  it('prefixa os links com / fora da Home para retornar às seções principais', () => {
    usePathnameMock.mockReturnValue('/projetos/manutflow');

    render(<NavbarClient />);

    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '/#projetos');
    expect(screen.getByRole('link', { name: 'Processo' })).toHaveAttribute('href', '/#processo');
    expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '/#sobre');
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '/#contato');
  });

  it('rola até a seção em cliques repetidos e limpa hash pré-existente da URL', () => {
    window.history.replaceState(null, '', '/#projetos');
    const replaceStateSpy = vi.spyOn(window.history, 'replaceState');

    render(<NavbarClient />);

    const projetosLink = screen.getByRole('link', { name: 'Projetos' });
    fireEvent.click(projetosLink);
    fireEvent.click(projetosLink);

    expect(sectionEl.scrollIntoView).toHaveBeenCalledTimes(2);
    expect(sectionEl.scrollIntoView).toHaveBeenNthCalledWith(1, {
      behavior: 'smooth',
      block: 'start',
    });
    expect(sectionEl.scrollIntoView).toHaveBeenNthCalledWith(2, {
      behavior: 'smooth',
      block: 'start',
    });
    expect(replaceStateSpy).toHaveBeenCalledWith(null, '', '/');
    expect(window.location.hash).toBe('');
  });

  it('usa rolagem instantânea quando prefers-reduced-motion está ativo', () => {
    mockMatchMedia(true);

    render(<NavbarClient />);

    fireEvent.click(screen.getByRole('link', { name: 'Projetos' }));

    expect(sectionEl.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'auto',
      block: 'start',
    });
  });

  it('não intercepta cliques com tecla modificadora nem fora da Home', () => {
    render(<NavbarClient />);

    fireEvent.click(screen.getByRole('link', { name: 'Projetos' }), { ctrlKey: true });
    expect(sectionEl.scrollIntoView).not.toHaveBeenCalled();

    usePathnameMock.mockReturnValue('/projetos/manutflow');
    render(<NavbarClient />);

    const allProjetosLinks = screen.getAllByRole('link', { name: 'Projetos' });
    fireEvent.click(allProjetosLinks[1]);
    expect(sectionEl.scrollIntoView).not.toHaveBeenCalled();
  });
});
