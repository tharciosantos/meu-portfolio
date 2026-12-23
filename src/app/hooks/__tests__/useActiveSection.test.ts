import { createElement } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useActiveSection } from '../useActiveSection';

const SECTION_IDS = [
  'home',
  'projetos',
  'processo',
  'habilidades',
  'sobre-mim',
  'contato',
  'ausente',
] as const;

let sectionTops: Record<string, number> = {};

function setLayout({
  scrollY = 0,
  innerHeight = 900,
  scrollHeight = 4000,
  tops,
}: {
  scrollY?: number;
  innerHeight?: number;
  scrollHeight?: number;
  tops: Record<string, number>;
}) {
  sectionTops = tops;
  Object.defineProperty(window, 'scrollY', { configurable: true, value: scrollY });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: innerHeight });
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  });

  for (const [id, top] of Object.entries(sectionTops)) {
    const el = document.getElementById(id);
    if (el) {
      vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
        top,
        bottom: top + 600,
        left: 0,
        right: 1200,
        width: 1200,
        height: 600,
        x: 0,
        y: top,
        toJSON: () => ({}),
      });
    }
  }
}

function TestComponent({ resetKey = '/' }: { resetKey?: string }) {
  const activeSection = useActiveSection(SECTION_IDS, resetKey);

  return createElement('output', { 'data-testid': 'active-section' }, activeSection);
}

let pendingFrame: FrameRequestCallback | null = null;

function flushFrame() {
  const cb = pendingFrame;
  pendingFrame = null;
  cb?.(0);
}

describe('useActiveSection', () => {
  beforeEach(() => {
    pendingFrame = null;
    document.body.innerHTML = [
      '<section id="home"></section>',
      '<section id="projetos"></section>',
      '<section id="processo"></section>',
      '<section id="habilidades"></section>',
      '<section id="sobre-mim"></section>',
      '<section id="contato"></section>',
    ].join('');

    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      pendingFrame = callback;
      return 1;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {
      pendingFrame = null;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('mantém home ativa no topo da página sem destacar links do menu', () => {
    setLayout({
      scrollY: 0,
      tops: {
        home: 61,
        projetos: 900,
        processo: 1900,
        habilidades: 2500,
        'sobre-mim': 3100,
        contato: 3600,
      },
    });

    render(createElement(TestComponent));

    expect(screen.getByTestId('active-section')).toHaveTextContent('home');
  });

  it('atualiza a seção ativa ao rolar por Projetos, Processo, Habilidades e Sobre', () => {
    setLayout({
      scrollY: 0,
      tops: {
        home: 61,
        projetos: 900,
        processo: 1900,
        habilidades: 2500,
        'sobre-mim': 3100,
        contato: 3600,
      },
    });

    render(createElement(TestComponent));
    expect(screen.getByTestId('active-section')).toHaveTextContent('home');

    const steps: Array<{ id: string; scrollY: number; tops: Record<string, number> }> = [
      {
        id: 'projetos',
        scrollY: 850,
        tops: {
          home: -789,
          projetos: 50,
          processo: 1050,
          habilidades: 1650,
          'sobre-mim': 2250,
          contato: 2750,
        },
      },
      {
        id: 'processo',
        scrollY: 1850,
        tops: {
          home: -1789,
          projetos: -950,
          processo: 50,
          habilidades: 650,
          'sobre-mim': 1250,
          contato: 1750,
        },
      },
      {
        id: 'habilidades',
        scrollY: 2450,
        tops: {
          home: -2389,
          projetos: -1550,
          processo: -550,
          habilidades: 50,
          'sobre-mim': 650,
          contato: 1150,
        },
      },
      {
        id: 'sobre-mim',
        scrollY: 3000,
        tops: {
          home: -2939,
          projetos: -2100,
          processo: -1100,
          habilidades: -500,
          'sobre-mim': 100,
          contato: 600,
        },
      },
    ];

    for (const step of steps) {
      act(() => {
        setLayout({ scrollY: step.scrollY, tops: step.tops });
        fireEvent.scroll(window);
        flushFrame();
      });
      expect(screen.getByTestId('active-section')).toHaveTextContent(step.id);
    }
  });

  it('destaca a última seção (contato) ao atingir o fim da página mesmo em telas altas', () => {
    setLayout({
      scrollY: 0,
      innerHeight: 1080,
      scrollHeight: 4000,
      tops: {
        home: 61,
        projetos: 1080,
        processo: 2100,
        habilidades: 2700,
        'sobre-mim': 3200,
        contato: 3600,
      },
    });

    render(createElement(TestComponent));

    act(() => {
      setLayout({
        scrollY: 2920,
        innerHeight: 1080,
        scrollHeight: 4000,
        tops: {
          home: -2859,
          projetos: -1840,
          processo: -820,
          habilidades: -220,
          'sobre-mim': 280,
          contato: 680,
        },
      });
      fireEvent.scroll(window);
      flushFrame();
    });

    expect(screen.getByTestId('active-section')).toHaveTextContent('contato');
  });

  it('limpa o estado ativo em rotas sem seções correspondentes', () => {
    document.body.innerHTML = '<main><h1>Case Study</h1></main>';

    render(createElement(TestComponent, { resetKey: '/projetos/manutflow' }));

    expect(screen.getByTestId('active-section')).toHaveTextContent('');
  });

  it('remove os listeners de scroll e resize ao desmontar', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    setLayout({
      scrollY: 0,
      tops: {
        home: 61,
        projetos: 900,
        processo: 1900,
        habilidades: 2500,
        'sobre-mim': 3100,
        contato: 3600,
      },
    });

    const { unmount } = render(createElement(TestComponent));
    unmount();

    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(removeSpy).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
