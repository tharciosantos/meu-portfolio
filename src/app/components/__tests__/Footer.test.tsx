import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Footer from '../Footer';
import { LanguageProvider } from '../LanguageProvider';
import { LanguageSwitcher } from '../LanguageSwitcher';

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

describe('Footer', () => {
  const originalScrollIntoView = Element.prototype.scrollIntoView;
  const originalScrollTo = window.scrollTo;
  let sectionEl: HTMLDivElement;

  beforeEach(() => {
    usePathnameMock.mockReset();
    usePathnameMock.mockReturnValue('/');
    mockMatchMedia(false);
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn();
    window.history.replaceState(null, '', '/');

    sectionEl = document.createElement('div');
    sectionEl.id = 'projetos';
    document.body.appendChild(sectionEl);
  });

  afterEach(() => {
    sectionEl.remove();
    Element.prototype.scrollIntoView = originalScrollIntoView;
    window.scrollTo = originalScrollTo;
    window.history.replaceState(null, '', '/');
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renderiza identidade, colunas de navegação, estudos de caso, código-fonte e copyright em PT', () => {
    render(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>
    );

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('Tharcio Santos')).toBeInTheDocument();
    expect(
      within(footer).getByText('Desenvolvedor Full Stack Júnior · Caeté, MG')
    ).toBeInTheDocument();
    expect(within(footer).getByText('Feito com Next.js · TypeScript · Vitest')).toBeInTheDocument();

    const nav = within(footer).getByRole('navigation', { name: 'Navegação do rodapé' });
    expect(within(nav).getByRole('heading', { level: 3, name: 'Seções' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Projetos' })).toHaveAttribute(
      'href',
      '#projetos'
    );
    expect(within(nav).getByRole('link', { name: 'Processo' })).toHaveAttribute(
      'href',
      '#processo'
    );
    expect(within(nav).getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '#sobre');
    expect(within(nav).getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '#contato');

    expect(
      within(nav).getByRole('heading', { level: 3, name: 'Estudos de caso' })
    ).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'HelpFlow' })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );
    expect(within(nav).getByRole('link', { name: 'ManutFlow' })).toHaveAttribute(
      'href',
      '/projetos/manutflow'
    );
    const sourceLink = within(nav).getByRole('link', { name: /Código-fonte/ });
    expect(sourceLink).toHaveAttribute('href', 'https://github.com/tharciosantos/meu-portfolio');
    expect(sourceLink).toHaveAttribute('target', '_blank');

    expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Tharcio Santos`);
    expect(
      within(footer).getByRole('button', { name: 'Voltar ao topo da página' })
    ).toBeInTheDocument();
  });

  it('traduz todo o rodapé para inglês ao alternar o idioma', () => {
    render(
      <LanguageProvider>
        <LanguageSwitcher />
        <Footer />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Switch to English' }));

    const footer = screen.getByRole('contentinfo');
    expect(
      within(footer).getByText('Junior Full Stack Developer · Caeté, Brazil')
    ).toBeInTheDocument();
    expect(
      within(footer).getByText('Built with Next.js · TypeScript · Vitest')
    ).toBeInTheDocument();
    expect(
      within(footer).getByRole('navigation', { name: 'Footer navigation' })
    ).toBeInTheDocument();
    expect(within(footer).getByRole('heading', { level: 3, name: 'Sections' })).toBeInTheDocument();
    expect(
      within(footer).getByRole('heading', { level: 3, name: 'Case studies' })
    ).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: /Source code/ })).toBeInTheDocument();
    expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Tharcio Santos`);
    expect(within(footer).getByRole('button', { name: 'Back to top of page' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Mudar para português' }));
  });

  it('rola até a seção em cliques na Home e prefixa links fora da Home', () => {
    window.history.replaceState(null, '', '/#projetos');
    const { rerender } = render(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>
    );

    const projetosLink = screen.getByRole('link', { name: 'Projetos' });
    fireEvent.click(projetosLink);
    fireEvent.click(projetosLink);

    expect(sectionEl.scrollIntoView).toHaveBeenCalledTimes(2);
    expect(sectionEl.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
    expect(window.location.hash).toBe('');

    fireEvent.click(projetosLink, { ctrlKey: true });
    expect(sectionEl.scrollIntoView).toHaveBeenCalledTimes(2);

    usePathnameMock.mockReturnValue('/projetos/helpflow');
    rerender(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>
    );

    const externalProjetosLink = screen.getByRole('link', { name: 'Projetos' });
    expect(externalProjetosLink).toHaveAttribute('href', '/#projetos');
    fireEvent.click(externalProjetosLink);
    expect(sectionEl.scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it('rola para o topo respeitando prefers-reduced-motion', () => {
    const { unmount } = render(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Voltar ao topo da página' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });

    unmount();
    mockMatchMedia(true);

    render(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Voltar ao topo da página' }));
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'auto' });
  });

  it('atualiza o ano após hidratação de HTML estático e ao reexibir a aba', () => {
    const html = renderToString(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>
    );
    expect(html).toContain('<span id="year">2027</span>');

    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2028-01-01T12:00:00Z'));

    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const originalVisibilityState = Object.getOwnPropertyDescriptor(document, 'visibilityState');

    const container = document.createElement('div');
    container.innerHTML = html;
    document.body.appendChild(container);

    try {
      const { unmount } = render(
        <LanguageProvider>
          <Footer />
        </LanguageProvider>,
        { container, hydrate: true }
      );

      expect(errorSpy).not.toHaveBeenCalled();
      expect(container.querySelector('#year')).toHaveTextContent('2028');

      vi.setSystemTime(new Date('2029-01-01T12:00:00Z'));

      Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        get: () => 'hidden',
      });
      act(() => {
        document.dispatchEvent(new Event('visibilitychange'));
      });
      expect(container.querySelector('#year')).toHaveTextContent('2028');

      Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        get: () => 'visible',
      });
      act(() => {
        document.dispatchEvent(new Event('visibilitychange'));
      });
      expect(container.querySelector('#year')).toHaveTextContent('2029');

      unmount();
    } finally {
      if (originalVisibilityState) {
        Object.defineProperty(document, 'visibilityState', originalVisibilityState);
      } else {
        delete (document as unknown as Record<string, unknown>).visibilityState;
      }
      container.remove();
    }
  });
});
