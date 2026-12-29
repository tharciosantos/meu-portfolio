import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useReducedMotion } from '../useReducedMotion';

describe('useReducedMotion', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('retorna false por padrão e reage à mudança de prefers-reduced-motion', () => {
    let matches = false;
    let listener: (() => void) | null = null;
    const removeEventListener = vi.fn();

    vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
      get matches() {
        return query === '(prefers-reduced-motion: reduce)' ? matches : false;
      },
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn((_event: string, cb: EventListenerOrEventListenerObject) => {
        if (typeof cb === 'function') {
          listener = cb as () => void;
        }
      }),
      removeEventListener,
      dispatchEvent: vi.fn(),
    }));

    const { result, unmount } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);

    act(() => {
      matches = true;
      listener?.();
    });
    expect(result.current).toBe(true);

    unmount();
    expect(removeEventListener).toHaveBeenCalledWith('change', expect.any(Function));
  });
});
