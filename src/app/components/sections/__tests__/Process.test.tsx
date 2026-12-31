import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Process from '../Process';
import { LanguageProvider } from '../../LanguageProvider';
import { LanguageSwitcher } from '../../LanguageSwitcher';

type IntersectionCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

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

describe('Process (Como eu desenvolvo)', () => {
  let intersectionCallbacks: Array<{ target: Element; cb: IntersectionCallback }> = [];
  let disconnectMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    intersectionCallbacks = [];
    disconnectMock = vi.fn();
    mockMatchMedia(false);

    class IntersectionObserverMock {
      private cb: IntersectionCallback;
      observe = vi.fn((target: Element) => {
        intersectionCallbacks.push({ target, cb: this.cb });
      });
      unobserve = vi.fn();
      disconnect = disconnectMock;
      constructor(cb: IntersectionCallback) {
        this.cb = cb;
      }
    }

    Object.defineProperty(globalThis, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: IntersectionObserverMock,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('associa cada aba ao painel e mantém o foco ao circular pelas extremidades', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Process />
      </LanguageProvider>
    );
    const tabs = screen.getAllByRole('tab');
    for (const tab of tabs) {
      const panel = document.getElementById(tab.getAttribute('aria-controls')!);
      expect(panel).toHaveAttribute('aria-labelledby', tab.id);
      expect(panel?.hidden).toBe(tab.tabIndex !== 0);
    }
    act(() => {
      tabs[0].focus();
    });
    await user.keyboard('{ArrowLeft}');
    expect(tabs[3]).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(tabs[0]).toHaveFocus();
    await user.tab();
    expect(
      screen.getByRole('button', { name: 'Ativar troca automática das etapas' })
    ).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('tabpanel')).toHaveFocus();
  });

  it('renderiza as 4 etapas no fluxo Pergunta → Decisão → Prova com evidências e tradução EN', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <LanguageSwitcher />
        <Process />
      </LanguageProvider>
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Como eu desenvolvo' })
    ).toBeInTheDocument();
    expect(screen.getByText('Código é apenas uma parte do processo.')).toBeInTheDocument();

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(4);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    let panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('1. Pergunta real');
    expect(panel).toHaveTextContent('2. Decisão prática');
    expect(panel).toHaveTextContent('3. Na prática · HelpFlow');
    expect(panel).toHaveTextContent('No HelpFlow');
    expect(within(panel).getByRole('link', { name: 'Ver em HelpFlow →' })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );

    // Navegação por teclado (ArrowRight -> etapa 02)
    act(() => {
      tabs[0].focus();
    });
    await user.keyboard('{ArrowRight}');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('No ManutFlow');
    expect(within(panel).getByRole('link', { name: 'Ver em ManutFlow →' })).toHaveAttribute(
      'href',
      '/projetos/manutflow'
    );

    // Tecla End -> etapa 04
    await user.keyboard('{End}');
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true');
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('demonstração com equipamentos');
    expect(panel).toHaveTextContent('306 testes automatizados');

    // Tecla Home -> etapa 01
    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    // Clique na etapa 03
    await user.click(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('Valido os dados com Zod');
    expect(panel).toHaveTextContent('331 testes unitários');

    // Tradução EN
    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByRole('heading', { level: 2, name: 'How I build' })).toBeInTheDocument();
    expect(screen.getByText('Code is only one part of the process.')).toBeInTheDocument();
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('1. Real question');
    expect(panel).toHaveTextContent('2. Practical decision');
    expect(panel).toHaveTextContent('3. In practice · HelpFlow');
    expect(panel).toHaveTextContent('I validate input with Zod');
    expect(within(panel).getByRole('link', { name: 'See in HelpFlow →' })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );

    await user.click(screen.getByRole('button', { name: 'Mudar para português' }));
  });

  it('avança automaticamente ao fim da animação, pausa no hover/visibilidade e para ao clicar manualmente', () => {
    const { container, unmount } = render(
      <LanguageProvider>
        <Process />
      </LanguageProvider>
    );

    const section = container.querySelector('#processo')!;
    const getBar = () => container.querySelector('.process-tab-progress');

    expect(getBar()).toHaveAttribute('data-state', 'running');

    // Hover pausa e mouseLeave retoma
    fireEvent.mouseEnter(section);
    expect(getBar()).toHaveAttribute('data-state', 'paused');
    fireEvent.mouseLeave(section);
    expect(getBar()).toHaveAttribute('data-state', 'running');

    // Fora da tela pausa
    act(() => {
      const entry = intersectionCallbacks.find((item) => item.target === section);
      entry?.cb([{ isIntersecting: false }]);
    });
    expect(getBar()).toHaveAttribute('data-state', 'paused');
    act(() => {
      const entry = intersectionCallbacks.find((item) => item.target === section);
      entry?.cb([{ isIntersecting: true }]);
    });
    expect(getBar()).toHaveAttribute('data-state', 'running');

    // Aba oculta pausa
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'hidden',
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(getBar()).toHaveAttribute('data-state', 'paused');
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'visible',
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(getBar()).toHaveAttribute('data-state', 'running');

    // Ciclo 01 -> 02 -> 03 -> 04 -> 01
    const endBarAnimation = () => {
      fireEvent(getBar()!, new Event('animationend', { bubbles: true }));
    };
    const tabs = screen.getAllByRole('tab');
    endBarAnimation();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    endBarAnimation();
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    endBarAnimation();
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true');
    endBarAnimation();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    // Clique manual desativa o auto-avanço
    fireEvent.click(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(getBar()).not.toBeInTheDocument();

    // Botão discreto retoma o auto-avanço
    fireEvent.click(screen.getByRole('button', { name: 'Ativar troca automática das etapas' }));
    expect(getBar()).toHaveAttribute('data-state', 'running');

    unmount();
    expect(disconnectMock).toHaveBeenCalled();
  });

  it('desativa barra de progresso e botão de troca automática com prefers-reduced-motion', () => {
    mockMatchMedia(true);

    const { container } = render(
      <LanguageProvider>
        <Process />
      </LanguageProvider>
    );

    expect(container.querySelector('.process-tab-progress')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Pausar troca automática das etapas' })
    ).not.toBeInTheDocument();
  });
});
