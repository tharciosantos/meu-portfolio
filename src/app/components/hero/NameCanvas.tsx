'use client';

import { useEffect, useRef } from 'react';
import { useLanguage } from '@/app/hooks/useLanguage';

type DotPoint = {
  x?: number;
  y?: number;
  tx: number;
  ty: number;
};

const GLYPHS: Record<string, readonly string[]> = {
  T: [
    '########',
    '########',
    '...##...',
    '...##...',
    '...##...',
    '...##...',
    '...##...',
    '...##...',
    '...##...',
    '...##...',
    '...##...',
  ],
  H: [
    '##....##',
    '##....##',
    '##....##',
    '##....##',
    '########',
    '########',
    '##....##',
    '##....##',
    '##....##',
    '##....##',
    '##....##',
  ],
  A: [
    '....##....',
    '...####...',
    '..##..##..',
    '..##..##..',
    '.##....##.',
    '.##....##.',
    '.########.',
    '##########',
    '##......##',
    '##......##',
    '##......##',
  ],
  R: [
    '######..',
    '#######.',
    '##...###',
    '##....##',
    '##...###',
    '#######.',
    '######..',
    '##..##..',
    '##...##.',
    '##....##',
    '##....##',
  ],
  C: [
    '..#####.',
    '.#######',
    '###...##',
    '##......',
    '##......',
    '##......',
    '##......',
    '##......',
    '###...##',
    '.#######',
    '..#####.',
  ],
  I: ['##', '##', '##', '##', '##', '##', '##', '##', '##', '##', '##'],
  O: [
    '..#####..',
    '.#######.',
    '###...###',
    '##.....##',
    '##.....##',
    '##.....##',
    '##.....##',
    '##.....##',
    '###...###',
    '.#######.',
    '..#####..',
  ],
  S: [
    '..#####.',
    '.#######',
    '###...##',
    '##......',
    '.#####..',
    '..####..',
    '..#####.',
    '......##',
    '##...###',
    '#######.',
    '.#####..',
  ],
  N: [
    '###....##',
    '###....##',
    '####...##',
    '##.##..##',
    '##.##..##',
    '##.###.##',
    '##..##.##',
    '##..##.##',
    '##...####',
    '##....###',
    '##....###',
  ],
};

const LINES = ['THARCIO', 'SANTOS'] as const;
const LETTER_GAP = 2;
const LINE_GAP = 3;
const GLYPH_HEIGHT = 11;

function buildNameGrid(): { cells: Array<[number, number]>; cols: number; rows: number } {
  const cells: Array<[number, number]> = [];
  let maxCols = 0;

  LINES.forEach((line, lineIndex) => {
    let colOffset = 0;
    const rowOffset = lineIndex * (GLYPH_HEIGHT + LINE_GAP);

    for (let i = 0; i < line.length; i += 1) {
      const glyph = GLYPHS[line[i]];
      if (!glyph) continue;
      if (i > 0) colOffset += LETTER_GAP;

      for (let row = 0; row < glyph.length; row += 1) {
        const pattern = glyph[row];
        for (let col = 0; col < pattern.length; col += 1) {
          if (pattern[col] === '#') {
            cells.push([colOffset + col, rowOffset + row]);
          }
        }
      }

      colOffset += glyph[0].length;
    }

    if (colOffset > maxCols) {
      maxCols = colOffset;
    }
  });

  const rows = LINES.length * GLYPH_HEIGHT + (LINES.length - 1) * LINE_GAP;
  return { cells, cols: maxCols, rows };
}

const NAME_GRID = buildNameGrid();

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

      const step = Math.min((width - 8) / NAME_GRID.cols, (height - 16) / NAME_GRID.rows);
      dotRadius = Math.max(1.3, step * 0.36);

      const gridHeight = NAME_GRID.rows * step;
      const offsetX = 4 + step / 2;
      const offsetY = (height - gridHeight) / 2 + step / 2;

      points = NAME_GRID.cells.map(([col, row], index) => {
        const tx = offsetX + col * step;
        const ty = offsetY + row * step;
        const prev = points[index];
        return {
          tx,
          ty,
          x: prev?.x ?? (reducedMotion ? tx : Math.random() * width),
          y: prev?.y ?? (reducedMotion ? ty : Math.random() * height),
        };
      });

      drawFrame();
      syncLoop();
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
