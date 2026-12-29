'use client';

import { useEffect, useRef } from 'react';
import { useLanguage } from '@/app/hooks/useLanguage';

const MIN_DOT_COUNT = 740;

function sampleCellAlpha(
  imageData: Uint8ClampedArray,
  imgWidth: number,
  imgHeight: number,
  cx: number,
  cy: number,
  step: number
): number {
  const offset = step * 0.25;
  const offsets: ReadonlyArray<readonly [number, number]> = [
    [0, 0],
    [-offset, -offset],
    [offset, -offset],
    [-offset, offset],
    [offset, offset],
  ];
  let sum = 0;

  for (const [ox, oy] of offsets) {
    const sx = Math.max(0, Math.min(imgWidth - 1, Math.floor(cx + ox)));
    const sy = Math.max(0, Math.min(imgHeight - 1, Math.floor(cy + oy)));
    sum += imageData[(sy * imgWidth + sx) * 4 + 3];
  }

  return sum / offsets.length;
}

type DotPoint = {
  x?: number;
  y?: number;
  tx: number;
  ty: number;
};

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

      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      const setFont = (size: number) => {
        offCtx.font = `900 ${size}px system-ui, sans-serif`;
      };

      setFont(100);
      const measured = offCtx.measureText('THARCIO').width || 1;
      const fontSize = Math.min(((width - 8) * 100) / measured, height * 0.47);
      setFont(fontSize);
      offCtx.textBaseline = 'middle';
      offCtx.fillText('THARCIO', 2, height / 2 - fontSize * 0.48);
      offCtx.fillText('SANTOS', 2, height / 2 + fontSize * 0.48);

      const imageData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data;
      let step = 18;
      let sampled: Array<[number, number]> = [];

      while (step > 2) {
        sampled = [];
        for (let y = step / 2; y < offscreen.height; y += step) {
          for (let x = step / 2; x < offscreen.width; x += step) {
            if (sampleCellAlpha(imageData, offscreen.width, offscreen.height, x, y, step) >= 150) {
              sampled.push([x, y]);
            }
          }
        }
        if (sampled.length >= MIN_DOT_COUNT) break;
        step -= 0.25;
      }

      if (sampled.length === 0) return;

      dotRadius = Math.max(1.3, step * 0.34);

      points = sampled.map(([tx, ty], index) => {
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
