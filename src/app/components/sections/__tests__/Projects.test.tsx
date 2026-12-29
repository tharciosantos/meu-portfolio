import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProjectCard } from '../ProjectCard';
import { LanguageProvider } from '../../LanguageProvider';
import { projects } from '@/data/projects';

type IntersectionCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

describe('ProjectCard', () => {
  let intersectionCallback: IntersectionCallback | null = null;
  let disconnectMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    intersectionCallback = null;
    disconnectMock = vi.fn();

    class IntersectionObserverMock {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = disconnectMock;
      constructor(cb: IntersectionCallback) {
        intersectionCallback = cb;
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

  it('revela o card ao entrar no viewport e aplica tilt apenas para mouse', () => {
    const { container, unmount } = render(
      <LanguageProvider>
        <ProjectCard project={projects[0]} reducedMotion={false} />
      </LanguageProvider>
    );

    const card = container.querySelector('article')!;
    expect(card).toHaveClass('wait');

    act(() => {
      intersectionCallback?.([{ isIntersecting: true }]);
    });
    expect(card).not.toHaveClass('wait');

    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      right: 400,
      bottom: 300,
      width: 400,
      height: 300,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(card, { clientX: 300, clientY: 100, pointerType: 'mouse' });
    expect(card.style.getPropertyValue('--ry')).not.toBe('');
    expect(card.style.getPropertyValue('--rx')).not.toBe('');

    fireEvent.pointerLeave(card);
    expect(card.style.getPropertyValue('--ry')).toBe('');
    expect(card.style.getPropertyValue('--rx')).toBe('');

    unmount();
    expect(disconnectMock).toHaveBeenCalled();
  });

  it('mantém o espaço reservado quando não há imagem e respeita reducedMotion', () => {
    const withoutImage = { ...projects[2], imageUrl: undefined };

    const { container } = render(
      <LanguageProvider>
        <ProjectCard project={withoutImage} reducedMotion={true} />
      </LanguageProvider>
    );

    const card = container.querySelector('article')!;
    expect(card).not.toHaveClass('wait');
    expect(card).toHaveClass('wide');
    expect(screen.getByText(/Imagem do DevLinks/)).toBeInTheDocument();
    expect(screen.getByText(/1600 × 1000 px/)).toBeInTheDocument();

    fireEvent.pointerMove(card, { clientX: 300, clientY: 100, pointerType: 'mouse' });
    expect(card.style.getPropertyValue('--ry')).toBe('');
  });
});
