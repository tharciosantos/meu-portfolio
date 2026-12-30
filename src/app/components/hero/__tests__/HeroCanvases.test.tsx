import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NAME_GLYPHS, NAME_GRID, NameCanvas } from '../NameCanvas';
import { ToolsGlobeCanvas } from '../ToolsGlobeCanvas';
import { LanguageProvider } from '../../LanguageProvider';
import { LanguageSwitcher } from '../../LanguageSwitcher';
import { GLOBE_TOOLS } from '@/data/globe';

type IntersectionCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

let intersectionCallbacks: IntersectionCallback[] = [];
let resizeCallbacks: ResizeObserverCallback[] = [];
let resizeDisconnectMocks: Array<ReturnType<typeof vi.fn>> = [];
let intersectionDisconnectMocks: Array<ReturnType<typeof vi.fn>> = [];
let rafCallbacks: Map<number, FrameRequestCallback>;
let nextRafId = 1;

function createMockCanvasContext() {
  return {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    fillText: vi.fn(),
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    measureText: vi.fn(() => ({ width: 120 })),
    getImageData: vi.fn((_x: number, _y: number, w: number, h: number) => {
      const data = new Uint8ClampedArray(w * h * 4);
      for (let i = 3; i < data.length; i += 4) {
        data[i] = 255;
      }
      return { data };
    }),
    globalAlpha: 1,
    fillStyle: '#ededec',
    strokeStyle: '#8ff0b5',
    lineWidth: 1,
    font: '',
    textBaseline: 'middle',
    textAlign: 'center',
  };
}

function setReducedMotion(matches: boolean) {
  let changeListener: ((event: MediaQueryListEvent) => void) | null = null;
  vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
    matches: query === '(prefers-reduced-motion: reduce)' ? matches : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn((_event: string, listener: EventListenerOrEventListenerObject) => {
      if (typeof listener === 'function') {
        changeListener = listener as (event: MediaQueryListEvent) => void;
      }
    }),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
  return (nextMatches: boolean) => {
    changeListener?.({ matches: nextMatches } as MediaQueryListEvent);
  };
}

function mockCanvasSize(canvas: HTMLCanvasElement, width = 480, height = 300) {
  Object.defineProperty(canvas, 'clientWidth', { configurable: true, value: width });
  Object.defineProperty(canvas, 'clientHeight', { configurable: true, value: height });
  vi.spyOn(canvas, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    right: width,
    bottom: height,
    width,
    height,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
}

function flushNextFrame() {
  const entries = [...rafCallbacks.entries()];
  rafCallbacks.clear();
  entries.forEach(([, cb]) => cb(16));
}

describe('HeroCanvases (NameCanvas e ToolsGlobeCanvas)', () => {
  beforeEach(() => {
    intersectionCallbacks = [];
    resizeCallbacks = [];
    resizeDisconnectMocks = [];
    intersectionDisconnectMocks = [];
    rafCallbacks = new Map();
    nextRafId = 1;

    setReducedMotion(false);

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      () => createMockCanvasContext() as unknown as CanvasRenderingContext2D
    );

    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      const id = nextRafId++;
      rafCallbacks.set(id, cb);
      return id;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
      rafCallbacks.delete(id);
    });

    class ResizeObserverMock {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      constructor(callback: ResizeObserverCallback) {
        resizeCallbacks.push(callback);
        resizeDisconnectMocks.push(this.disconnect);
      }
    }

    class IntersectionObserverMock {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      constructor(callback: IntersectionCallback) {
        intersectionCallbacks.push(callback);
        intersectionDisconnectMocks.push(this.disconnect);
      }
    }

    Object.defineProperty(globalThis, 'ResizeObserver', {
      configurable: true,
      writable: true,
      value: ResizeObserverMock,
    });
    Object.defineProperty(globalThis, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: IntersectionObserverMock,
    });
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('monta a matriz fixa de 15 linhas com 1 ponto por "1", 2 colunas entre letras, 4 linhas entre palavras e centralização', () => {
    Object.values(NAME_GLYPHS).forEach((glyph) => {
      expect(glyph).toHaveLength(15);
    });

    // THARCIO: 6*11 + 7 + 6*2 = 85 colunas; SANTOS: 6*11 + 5*2 = 76 colunas
    expect(NAME_GRID.lineWidths).toEqual([85, 76]);
    expect(NAME_GRID.maxCols).toBe(85);
    // 15 + 4 + 15 = 34 linhas
    expect(NAME_GRID.rows).toBe(34);

    // Nenhum ponto nas 4 linhas vazias (índices 15..18)
    expect(NAME_GRID.cells.some((cell) => cell.row >= 15 && cell.row <= 18)).toBe(false);

    // Total exato igual à soma de "1" nas duas palavras (sem limite fixo)
    const countOnes = (word: string) =>
      word.split('').reduce(
        (acc, ch) =>
          acc +
          NAME_GLYPHS[ch]
            .join('')
            .split('')
            .filter((bit) => bit === '1').length,
        0
      );
    expect(NAME_GRID.cells).toHaveLength(countOnes('THARCIO') + countOnes('SANTOS'));

    // Verifica desenho centralizado e raio ~40% do passo em 360px (largura útil 320px)
    const mockCtx = createMockCanvasContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      mockCtx as unknown as CanvasRenderingContext2D
    );
    setReducedMotion(true);

    render(
      <LanguageProvider>
        <NameCanvas />
      </LanguageProvider>
    );

    const nameCanvas = document.getElementById('name') as HTMLCanvasElement;
    mockCanvasSize(nameCanvas, 320, 144);
    act(() => {
      resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));
    });

    expect(mockCtx.arc).toHaveBeenCalledTimes(NAME_GRID.cells.length);
    const expectedStep = Math.min((320 - 8) / 85, (144 - 12) / 34);
    const drawnRadius = mockCtx.arc.mock.calls[0][2] as number;
    expect(drawnRadius).toBeCloseTo(expectedStep * 0.4, 3);

    // Todos os pontos cabem sem corte dentro de [0, 320] x [0, 144]
    for (const call of mockCtx.arc.mock.calls) {
      const [x, y, r] = call as [number, number, number];
      expect(x - r).toBeGreaterThanOrEqual(0);
      expect(x + r).toBeLessThanOrEqual(320);
      expect(y - r).toBeGreaterThanOrEqual(0);
      expect(y + r).toBeLessThanOrEqual(144);
    }
  });

  it('expõe todas as 13 ferramentas do globo por teclado e traduz a descrição ao trocar PT/EN', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <LanguageSwitcher />
        <ToolsGlobeCanvas focus="manutflow" />
      </LanguageProvider>
    );

    const globeCanvas = document.getElementById('globe') as HTMLCanvasElement;
    mockCanvasSize(globeCanvas, 420, 420);
    act(() => {
      resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));
    });

    const list = screen.getByRole('list', { name: 'Ferramentas do globo acessíveis por teclado' });
    expect(list).toBeInTheDocument();

    for (const tool of GLOBE_TOOLS) {
      expect(screen.getByRole('button', { name: tool })).toBeInTheDocument();
    }

    const supabaseButton = screen.getByRole('button', { name: 'Supabase' });
    expect(supabaseButton).toHaveAttribute('data-highlighted', 'true');

    await user.click(supabaseButton);
    expect(supabaseButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('BaaS · PostgreSQL')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Banco PostgreSQL gerenciado e políticas de Row Level Security (RLS) por usuário.'
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ManutFlow' })).toHaveAttribute(
      'href',
      '/projetos/manutflow'
    );
    expect(screen.getByRole('link', { name: 'HelpFlow' })).toHaveAttribute(
      'href',
      '/projetos/helpflow'
    );

    await user.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(
      screen.getByText(
        'Managed PostgreSQL database and per-user Row Level Security (RLS) policies.'
      )
    ).toBeInTheDocument();

    // Fecha o painel contextual e testa o toggle da lista de ferramentas
    await user.click(screen.getByRole('button', { name: 'Close technology details' }));
    const toggleBtn = screen.getByRole('button', { name: 'View list' });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggleBtn);
    expect(screen.getByRole('button', { name: 'Hide list' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    await user.click(screen.getByRole('button', { name: 'Mudar para português' }));
  });

  it('executa desenho, repulsão por ponteiro, pausa fora da tela e cleanup completo', () => {
    const { unmount } = render(
      <LanguageProvider>
        <NameCanvas />
        <ToolsGlobeCanvas focus="helpflow" />
      </LanguageProvider>
    );

    const nameCanvas = document.getElementById('name') as HTMLCanvasElement;
    const globeCanvas = document.getElementById('globe') as HTMLCanvasElement;
    mockCanvasSize(nameCanvas, 400, 260);
    mockCanvasSize(globeCanvas, 400, 400);

    act(() => {
      resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));
    });

    // Interação de ponteiro no NameCanvas e um tick do rAF
    fireEvent.pointerMove(nameCanvas, { clientX: 80, clientY: 80 });
    act(() => {
      flushNextFrame();
    });
    fireEvent.pointerLeave(nameCanvas);

    // Simula saída da tela via IntersectionObserver
    act(() => {
      intersectionCallbacks.forEach((cb) => cb([{ isIntersecting: false }]));
    });
    expect(window.cancelAnimationFrame).toHaveBeenCalled();

    // Volta para a tela e oculta a aba
    act(() => {
      intersectionCallbacks.forEach((cb) => cb([{ isIntersecting: true }]));
    });
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });

    unmount();

    resizeDisconnectMocks.forEach((disconnect) => expect(disconnect).toHaveBeenCalled());
    intersectionDisconnectMocks.forEach((disconnect) => expect(disconnect).toHaveBeenCalled());
  });

  it('não agenda loop contínuo quando prefers-reduced-motion está ativo e redesenha em interação', () => {
    const triggerMotionChange = setReducedMotion(true);

    render(
      <LanguageProvider>
        <NameCanvas />
        <ToolsGlobeCanvas focus={null} />
      </LanguageProvider>
    );

    const nameCanvas = document.getElementById('name') as HTMLCanvasElement;
    const globeCanvas = document.getElementById('globe') as HTMLCanvasElement;
    mockCanvasSize(nameCanvas, 360, 210);
    mockCanvasSize(globeCanvas, 360, 360);

    act(() => {
      resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));
    });

    expect(window.requestAnimationFrame).not.toHaveBeenCalled();

    fireEvent.pointerMove(nameCanvas, { clientX: 40, clientY: 40 });
    fireEvent.pointerLeave(nameCanvas);

    // Se o usuário desativar reduced-motion em runtime, retoma o loop
    act(() => {
      triggerMotionChange(false);
    });
    expect(window.requestAnimationFrame).toHaveBeenCalled();
  });

  it('trata arraste horizontal, clique em tag e libera gesto vertical de toque no globo', () => {
    render(
      <LanguageProvider>
        <ToolsGlobeCanvas focus={null} />
      </LanguageProvider>
    );

    const globeCanvas = document.getElementById('globe') as HTMLCanvasElement;
    mockCanvasSize(globeCanvas, 400, 400);
    act(() => {
      resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));
    });

    // Arraste com mouse
    fireEvent.pointerDown(globeCanvas, {
      clientX: 200,
      clientY: 200,
      pointerId: 1,
      pointerType: 'mouse',
    });
    fireEvent.pointerMove(globeCanvas, {
      clientX: 240,
      clientY: 210,
      pointerId: 1,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(globeCanvas, {
      clientX: 240,
      clientY: 210,
      pointerId: 1,
      pointerType: 'mouse',
    });

    // Gesto horizontal com toque trava o globo
    fireEvent.pointerDown(globeCanvas, {
      clientX: 200,
      clientY: 200,
      pointerId: 2,
      pointerType: 'touch',
    });
    fireEvent.pointerMove(globeCanvas, {
      clientX: 230,
      clientY: 202,
      pointerId: 2,
      pointerType: 'touch',
    });
    expect(globeCanvas).toHaveAttribute('data-dragging', 'true');
    fireEvent.pointerUp(globeCanvas, {
      clientX: 230,
      clientY: 202,
      pointerId: 2,
      pointerType: 'touch',
    });

    // Gesto vertical com toque não trava o globo (permite scroll da página)
    fireEvent.pointerDown(globeCanvas, {
      clientX: 200,
      clientY: 200,
      pointerId: 3,
      pointerType: 'touch',
    });
    fireEvent.pointerMove(globeCanvas, {
      clientX: 202,
      clientY: 240,
      pointerId: 3,
      pointerType: 'touch',
    });
    expect(globeCanvas).not.toHaveAttribute('data-dragging', 'true');
    fireEvent.pointerCancel(globeCanvas, { pointerId: 3, pointerType: 'touch' });

    // Hover e clique simples próximo ao centro (onde há tags após selecionar uma ferramenta)
    fireEvent.click(screen.getByRole('button', { name: 'React' }));
    fireEvent.pointerMove(globeCanvas, {
      clientX: 200,
      clientY: 200,
      pointerId: 4,
      pointerType: 'mouse',
    });
    expect(globeCanvas).toHaveAttribute('data-hovering', 'true');
    fireEvent.pointerLeave(globeCanvas);
    expect(globeCanvas).not.toHaveAttribute('data-hovering');

    fireEvent.pointerDown(globeCanvas, {
      clientX: 200,
      clientY: 200,
      pointerId: 4,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(globeCanvas, {
      clientX: 200,
      clientY: 200,
      pointerId: 4,
      pointerType: 'mouse',
    });
    expect(screen.getByText('Biblioteca de UI')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'DevLinks' })).toHaveAttribute('href', '#projetos');
  });
});
