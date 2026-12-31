import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Projects from '../Projects';
import { ProjectCard } from '../ProjectCard';
import { LanguageProvider } from '../../LanguageProvider';
import { projects } from '@/data/projects';

type IntersectionCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

describe('Projects e ProjectCard (Índice editorial expansível)', () => {
  let intersectionCallbacks: Array<{ target: Element; cb: IntersectionCallback }> = [];
  let disconnectMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    intersectionCallbacks = [];
    disconnectMock = vi.fn();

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

  it('inicia HelpFlow aberto, alterna o acordeão e ajusta tabIndex dos links', () => {
    render(
      <LanguageProvider>
        <Projects />
      </LanguageProvider>
    );

    const helpTrigger = screen.getByRole('button', { name: 'HelpFlow' });
    const manutTrigger = screen.getByRole('button', { name: 'ManutFlow' });
    const devTrigger = screen.getByRole('button', { name: 'DevLinks' });

    expect(helpTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(manutTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(devTrigger).toHaveAttribute('aria-expanded', 'false');

    const helpNav = screen.getByRole('navigation', { name: 'Links do HelpFlow' });
    const manutNav = screen.getByRole('navigation', { name: 'Links do ManutFlow' });
    expect(within(helpNav).getByRole('link', { name: 'Estudo de caso' })).not.toHaveAttribute(
      'tabindex',
      '-1'
    );
    expect(within(manutNav).getByRole('link', { name: 'Estudo de caso' })).toHaveAttribute(
      'tabindex',
      '-1'
    );

    fireEvent.click(manutTrigger);
    expect(helpTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(manutTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(within(helpNav).getByRole('link', { name: 'Estudo de caso' })).toHaveAttribute(
      'tabindex',
      '-1'
    );
    expect(within(manutNav).getByRole('link', { name: 'Estudo de caso' })).not.toHaveAttribute(
      'tabindex',
      '-1'
    );

    // Segundo clique recolhe o item ativo
    fireEvent.click(manutTrigger);
    expect(manutTrigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('revela a linha ao entrar no viewport e desconecta o observer ao desmontar', () => {
    const { container, unmount } = render(
      <LanguageProvider>
        <ProjectCard
          project={projects[0]}
          index={0}
          isOpen
          onToggle={vi.fn()}
          reducedMotion={false}
        />
      </LanguageProvider>
    );

    const row = container.querySelector('article')!;
    expect(row).toHaveClass('proj-row', 'is-open', 'wait');

    act(() => {
      const entry = intersectionCallbacks.find((item) => item.target === row);
      entry?.cb([{ isIntersecting: true }]);
    });
    expect(row).not.toHaveClass('wait');

    unmount();
    expect(disconnectMock).toHaveBeenCalled();
  });

  it('exibe fallback quando não há imagem e respeita reducedMotion', () => {
    const withoutImage = { ...projects[2], imageUrl: undefined };

    const { container } = render(
      <LanguageProvider>
        <ProjectCard project={withoutImage} index={2} isOpen onToggle={vi.fn()} reducedMotion />
      </LanguageProvider>
    );

    const row = container.querySelector('article')!;
    expect(row).not.toHaveClass('wait');
    expect(screen.getByText(/Imagem do DevLinks/)).toBeInTheDocument();
    expect(screen.getByText(/1600 × 1000 px/)).toBeInTheDocument();
    expect(screen.getByText('03')).toBeInTheDocument();
  });
});
