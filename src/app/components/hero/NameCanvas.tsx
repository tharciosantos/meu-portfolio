'use client';

import { useEffect, useRef } from 'react';
import { useLanguage } from '@/app/hooks/useLanguage';

type DotPoint = {
  x?: number;
  y?: number;
  tx: number;
  ty: number;
};

export const NAME_GLYPHS: Record<string, readonly string[]> = {
  T: '11111111111 11111111111 11111111111 00001110000 00001110000 00001110000 00001110000 00001110000 00001110000 00001110000 00001110000 00001110000 00001110000 00001110000 00001110000'.split(
    ' '
  ),
  H: '11100000111 11100000111 11100000111 11100000111 11100000111 11100000111 11111111111 11111111111 11111111111 11100000111 11100000111 11100000111 11100000111 11100000111 11100000111'.split(
    ' '
  ),
  A: '11111111111 11111111111 11111111111 11100000111 11100000111 11100000111 11111111111 11111111111 11111111111 11100000111 11100000111 11100000111 11100000111 11100000111 11100000111'.split(
    ' '
  ),
  R: '11111111111 11111111111 11111111111 11100000111 11100000111 11100000111 11111111111 11111111111 11111111111 11101110000 11100111000 11100011100 11100001110 11100000111 11100000011'.split(
    ' '
  ),
  C: '11111111111 11111111111 11111111111 11100000000 11100000000 11100000000 11100000000 11100000000 11100000000 11100000000 11100000000 11100000000 11111111111 11111111111 11111111111'.split(
    ' '
  ),
  I: '1111111 1111111 1111111 0011100 0011100 0011100 0011100 0011100 0011100 0011100 0011100 0011100 1111111 1111111 1111111'.split(
    ' '
  ),
  O: '11111111111 11111111111 11111111111 11100000111 11100000111 11100000111 11100000111 11100000111 11100000111 11100000111 11100000111 11100000111 11111111111 11111111111 11111111111'.split(
    ' '
  ),
  S: '11111111111 11111111111 11111111111 11100000000 11100000000 11100000000 11111111111 11111111111 11111111111 00000000111 00000000111 00000000111 11111111111 11111111111 11111111111'.split(
    ' '
  ),
  N: '11111000111 11111000111 11111100111 11111100111 11111100111 11111100111 11101110111 11101110111 11101110111 11100111111 11100111111 11100111111 11100111111 11100011111 11100011111'.split(
    ' '
  ),
};

const LINES = ['THARCIO', 'SANTOS'] as const;
const LETTER_GAP = 2;
const LINE_GAP = 4;
const GLYPH_HEIGHT = 15;

export type NameGridCell = {
  col: number;
  row: number;
  lineCols: number;
};

export function buildNameGrid(): {
  cells: NameGridCell[];
  maxCols: number;
  rows: number;
  lineWidths: number[];
} {
  const cells: NameGridCell[] = [];
  const lineWidths: number[] = [];

  LINES.forEach((line, lineIndex) => {
    let lineCols = 0;
    for (let i = 0; i < line.length; i += 1) {
      const glyph = NAME_GLYPHS[line[i]];
      if (!glyph) continue;
      if (i > 0) lineCols += LETTER_GAP;
      lineCols += glyph[0].length;
    }
    lineWidths.push(lineCols);

    let colOffset = 0;
    const rowOffset = lineIndex * (GLYPH_HEIGHT + LINE_GAP);

    for (let i = 0; i < line.length; i += 1) {
      const glyph = NAME_GLYPHS[line[i]];
      if (!glyph) continue;
      if (i > 0) colOffset += LETTER_GAP;

      for (let row = 0; row < glyph.length; row += 1) {
        const pattern = glyph[row];
        for (let col = 0; col < pattern.length; col += 1) {
          if (pattern[col] === '1') {
            cells.push({ col: colOffset + col, row: rowOffset + row, lineCols });
          }
        }
      }

      colOffset += glyph[0].length;
    }
  });

  const maxCols = Math.max(...lineWidths);
  const rows = LINES.length * GLYPH_HEIGHT + (LINES.length - 1) * LINE_GAP;
  return { cells, maxCols, rows, lineWidths };
}

export const NAME_GRID = buildNameGrid();

export function NameCanvas() {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let points: DotPoint[] = [];
    let width = 0;
    let height = 0;
    let dotRadius = 0;
    let pointerX = -999;
    let pointerY = -999;
    let rafId: number | null = null;
    let isVisible = true;
    let isPageVisible = !document.hidden;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let reducedMotion = motionQuery?.matches ?? false;

    const drawFrame = () => {
      if (!dotRadius || !width || !height) return;
      ctx.clearRect(0, 0, width, height);

      for (const point of points) {
        let tx = point.tx;
        let ty = point.ty;
        const dx = tx - pointerX;
        const dy = ty - pointerY;
        const dist = Math.hypot(dx, dy);

        if (dist < 70) {
          const force = ((70 - dist) / 70) * 34;
          tx += (dx / (dist || 1)) * force;
          ty += (dy / (dist || 1)) * force;
        }

        const ease = reducedMotion ? 1 : 0.07;
        const currentX = point.x ?? tx;
        const currentY = point.y ?? ty;
        point.x = currentX + (tx - currentX) * ease;
        point.y = currentY + (ty - currentY) * ease;

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ededec';
        ctx.beginPath();
        ctx.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      rafId = null;
      if (!isVisible || !isPageVisible || reducedMotion) return;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (!isVisible || !isPageVisible) {
        stopLoop();
        return;
      }

      if (reducedMotion) {
        stopLoop();
        drawFrame();
        return;
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const fit = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!width || !height) return;

      const horizontalPadding = 8;
      const verticalPadding = 12;
      const step = Math.min(
        (width - horizontalPadding) / NAME_GRID.maxCols,
        (height - verticalPadding) / NAME_GRID.rows
      );
      if (step <= 0) return;

      dotRadius = Math.max(1, step * 0.4);

      const gridHeight = NAME_GRID.rows * step;
      const offsetY = (height - gridHeight) / 2 + step / 2;

      const isInitialBuild = points.length === 0;
      points = NAME_GRID.cells.map(({ col, row, lineCols }) => {
        const lineOffsetX = (width - lineCols * step) / 2 + step / 2;
        const tx = lineOffsetX + col * step;
        const ty = offsetY + row * step;
        return {
          tx,
          ty,
          x: !isInitialBuild || reducedMotion ? tx : Math.random() * width,
          y: !isInitialBuild || reducedMotion ? ty : Math.random() * height,
        };
      });

      drawFrame();
      if (reducedMotion) {
        stopLoop();
      } else {
        syncLoop();
      }
    };

    const getLocalPoint = (event: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };

    const handlePointerMove = (event: PointerEvent) => {
      [pointerX, pointerY] = getLocalPoint(event);
      if (reducedMotion) {
        drawFrame();
      }
    };

    const handlePointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
      if (reducedMotion) {
        drawFrame();
      }
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncLoop();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        points.forEach((point) => {
          point.x = point.tx;
          point.y = point.ty;
        });
      }
      syncLoop();
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerdown', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointercancel', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery?.addEventListener('change', handleMotionChange);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(fit);
      resizeObserver.observe(canvas);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isVisible = entry.isIntersecting;
          syncLoop();
        },
        { threshold: 0 }
      );
      intersectionObserver.observe(canvas);
    }

    fit();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerdown', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointercancel', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery?.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return <canvas id="name" ref={canvasRef} role="img" aria-label={t.hero.nameCanvasAria} />;
}
