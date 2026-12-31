'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { sectionIdFromHref } from '@/data/constants';
import {
  GLOBE_PROJECT_TOOLS,
  GLOBE_TOOLS,
  GLOBE_TOOL_DETAILS,
  type GlobeFocus,
  type GlobeToolId,
} from '@/data/globe';
import { useLanguage } from '@/app/hooks/useLanguage';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { cn, scrollToSection } from '@/lib/utils';

type SpherePoint = {
  x: number;
  y: number;
  z: number;
};

type GlobeTag = {
  name: GlobeToolId;
  sphere: SpherePoint;
  screenX: number;
  screenY: number;
  z: number;
};

const SHELL_COUNT = 420;
const GOLDEN_ANGLE = 2.39996;

function createSpherePoint(index: number, total: number): SpherePoint {
  const y = 1 - (2 * (index + 0.5)) / total;
  const radius = Math.sqrt(1 - y * y);
  const angle = index * GOLDEN_ANGLE;
  return {
    x: Math.cos(angle) * radius,
    y,
    z: Math.sin(angle) * radius,
  };
}

const SHELL_POINTS: readonly SpherePoint[] = Array.from({ length: SHELL_COUNT }, (_, i) =>
  createSpherePoint(i, SHELL_COUNT)
);

const BASE_TAGS: readonly { name: GlobeToolId; sphere: SpherePoint }[] = GLOBE_TOOLS.map(
  (tool, index, list) => ({
    name: tool,
    sphere: createSpherePoint(index, list.length),
  })
);

type ToolsGlobeCanvasProps = {
  focus: GlobeFocus | null;
};

export function ToolsGlobeCanvas({ focus }: ToolsGlobeCanvasProps) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const focusRef = useRef<GlobeFocus | null>(focus);
  const selectedToolRef = useRef<GlobeToolId | null>(null);
  const hoveredToolRef = useRef<GlobeToolId | null>(null);
  const rotateToToolRef = useRef<((tool: GlobeToolId) => void) | null>(null);
  const drawNowRef = useRef<(() => void) | null>(null);

  const [selectedTool, setSelectedTool] = useState<GlobeToolId | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHoveringTag, setIsHoveringTag] = useState(false);
  const [showToolsList, setShowToolsList] = useState(false);

  useEffect(() => {
    focusRef.current = focus;
    drawNowRef.current?.();
  }, [focus]);

  useEffect(() => {
    selectedToolRef.current = selectedTool;
    drawNowRef.current?.();
  }, [selectedTool]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tags: GlobeTag[] = BASE_TAGS.map((tag) => ({
      name: tag.name,
      sphere: tag.sphere,
      screenX: 0,
      screenY: 0,
      z: 0,
    }));

    let width = 0;
    let height = 0;
    let ry = 0;
    let rx = -0.25;
    let rafId: number | null = null;
    let isVisible = true;
    let isPageVisible = !document.hidden;

    type DragState = {
      x: number;
      y: number;
      startX: number;
      startY: number;
      pointerId: number;
      pointerType: string;
      locked: boolean;
      moved: number;
    };

    let drag: DragState | null = null;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let reducedMotion = motionQuery?.matches ?? false;

    const rotatePoint = (point: SpherePoint) => {
      const X = point.x * Math.cos(ry) + point.z * Math.sin(ry);
      const z1 = point.z * Math.cos(ry) - point.x * Math.sin(ry);
      return {
        X,
        Y: point.y * Math.cos(rx) - z1 * Math.sin(rx),
        z: z1 * Math.cos(rx) + point.y * Math.sin(rx),
      };
    };

    const drawFrame = () => {
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width, height) * 0.31;

      for (const point of SHELL_POINTS) {
        const rotated = rotatePoint(point);
        ctx.globalAlpha = 0.08 + (0.5 * (rotated.z + 1)) / 2;
        ctx.fillStyle = '#ededec';
        ctx.beginPath();
        ctx.arc(
          width / 2 + rotated.X * radius,
          height / 2 + rotated.Y * radius,
          0.8 + (rotated.z + 1) * 0.6,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      for (const tag of tags) {
        const rotated = rotatePoint(tag.sphere);
        tag.screenX = width / 2 + rotated.X * radius * 1.15;
        tag.screenY = height / 2 + rotated.Y * radius * 1.15;
        tag.z = rotated.z;
      }

      const activeFocus = focusRef.current;
      const highlightedTools = activeFocus ? GLOBE_PROJECT_TOOLS[activeFocus] : null;
      const currentSelected = selectedToolRef.current;
      const currentHovered = hoveredToolRef.current;

      [...tags]
        .sort((a, b) => a.z - b.z)
        .forEach((tag) => {
          const isSelected = currentSelected === tag.name;
          const isHovered = currentHovered === tag.name;
          const isHighlighted = !highlightedTools || highlightedTools.includes(tag.name);
          const emphasize = isSelected || isHovered;
          ctx.globalAlpha = emphasize ? 1 : isHighlighted ? 0.6 + (0.4 * (tag.z + 1)) / 2 : 0.14;
          ctx.font = `600 ${12 + (tag.z + 1) * 4}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const boxWidth = ctx.measureText(tag.name).width + 14;
          const boxX = tag.screenX - boxWidth / 2;
          const boxY = tag.screenY - 13;
          ctx.fillStyle = '#0b0b0c';
          ctx.fillRect(boxX, boxY, boxWidth, 26);
          if (isSelected || isHovered) {
            ctx.strokeStyle = isSelected ? '#8ff0b5' : '#555558';
            ctx.lineWidth = isSelected ? 1.25 : 1;
            ctx.strokeRect(boxX + 0.5, boxY + 0.5, boxWidth - 1, 25);
          }
          ctx.fillStyle = isSelected || (activeFocus && isHighlighted) ? '#8ff0b5' : '#fff';
          ctx.fillText(tag.name, tag.screenX, tag.screenY);
        });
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
      if (!drag?.locked) {
        ry += 0.003;
      }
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

      drawFrame();
      syncLoop();
    };

    drawNowRef.current = drawFrame;
    rotateToToolRef.current = (tool: GlobeToolId) => {
      const target = tags.find((tag) => tag.name === tool);
      if (!target) return;
      const { x, y, z } = target.sphere;
      ry = Math.atan2(-x, z);
      const z1 = z * Math.cos(ry) - x * Math.sin(ry);
      rx = Math.max(-1.2, Math.min(1.2, Math.atan2(y, z1)));
      drawFrame();
    };

    const getLocalPoint = (event: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };

    const findHitTag = (px: number, py: number): GlobeTag | undefined =>
      tags
        .filter((tag) => Math.abs(tag.screenX - px) < 50 && Math.abs(tag.screenY - py) < 20)
        .sort((a, b) => b.z - a.z)[0];

    const clearHover = () => {
      if (hoveredToolRef.current !== null) {
        hoveredToolRef.current = null;
        setIsHoveringTag(false);
        if (reducedMotion) {
          drawFrame();
        }
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const [px, py] = getLocalPoint(event);
      const isTouch = event.pointerType === 'touch';
      clearHover();
      drag = {
        x: px,
        y: py,
        startX: px,
        startY: py,
        pointerId: event.pointerId,
        pointerType: event.pointerType,
        locked: !isTouch,
        moved: 0,
      };

      if (!isTouch) {
        setIsDragging(true);
        if (typeof canvas.setPointerCapture === 'function') {
          try {
            canvas.setPointerCapture(event.pointerId);
          } catch {
            // Ambiente sem suporte a pointer capture
          }
        }
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const [px, py] = getLocalPoint(event);

      if (!drag) {
        if (event.pointerType === 'touch') return;
        const hit = findHitTag(px, py);
        const nextHover = hit?.name ?? null;
        if (hoveredToolRef.current !== nextHover) {
          hoveredToolRef.current = nextHover;
          setIsHoveringTag(nextHover !== null);
          if (reducedMotion) {
            drawFrame();
          }
        }
        return;
      }

      const dx = px - drag.x;
      const dy = py - drag.y;

      if (!drag.locked) {
        const totalDx = Math.abs(px - drag.startX);
        const totalDy = Math.abs(py - drag.startY);
        if (totalDy > 6 && totalDy >= totalDx) {
          // Deixa o gesto vertical rolar a página livremente no mobile
          drag = null;
          setIsDragging(false);
          return;
        }
        if (totalDx > 6 && totalDx > totalDy) {
          drag.locked = true;
          setIsDragging(true);
          if (typeof canvas.setPointerCapture === 'function') {
            try {
              canvas.setPointerCapture(drag.pointerId);
            } catch {
              // Ambiente sem suporte a pointer capture
            }
          }
        } else {
          return;
        }
      }

      drag.moved += Math.abs(dx) + Math.abs(dy);
      ry += dx * 0.008;
      rx = Math.max(-1.2, Math.min(1.2, rx - dy * 0.008));
      drag.x = px;
      drag.y = py;

      if (reducedMotion) {
        drawFrame();
      }
    };

    const handlePointerUp = (event: PointerEvent) => {
      const currentDrag = drag;
      drag = null;
      setIsDragging(false);

      if (!currentDrag || currentDrag.moved > 6) return;

      const [px, py] = getLocalPoint(event);
      const hit = findHitTag(px, py);

      if (hit) {
        setSelectedTool(hit.name);
      }
    };

    const handlePointerCancel = () => {
      drag = null;
      setIsDragging(false);
      clearHover();
    };

    const handlePointerLeave = () => {
      clearHover();
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncLoop();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      syncLoop();
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerCancel);
    canvas.addEventListener('pointerleave', handlePointerLeave);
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
      drawNowRef.current = null;
      rotateToToolRef.current = null;
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointercancel', handlePointerCancel);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery?.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const handleSelectTool = useCallback((tool: GlobeToolId) => {
    setSelectedTool(tool);
    rotateToToolRef.current?.(tool);
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedTool(null);
  }, []);

  const handleProjectLinkClick = useCallback(
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (!href.startsWith('#')) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const sectionId = sectionIdFromHref(href);
      if (sectionId && scrollToSection(sectionId, prefersReducedMotion)) {
        event.preventDefault();
      }
    },
    [prefersReducedMotion]
  );

  const highlightedTools = focus ? GLOBE_PROJECT_TOOLS[focus] : null;
  const selectedDetail = selectedTool ? GLOBE_TOOL_DETAILS[language][selectedTool] : null;

  return (
    <>
      <canvas
        id="globe"
        ref={canvasRef}
        role="img"
        aria-label={t.hero.globeAria}
        data-hovering={isHoveringTag ? 'true' : undefined}
        data-dragging={isDragging ? 'true' : undefined}
      />
      <ul
        id="globe-tools-list"
        className={cn('globe-tools', showToolsList && 'globe-tools-open')}
        aria-label={t.hero.globeToolsListAria}
      >
        {GLOBE_TOOLS.map((tool) => {
          const isSelected = selectedTool === tool;
          const isHighlighted = Boolean(highlightedTools?.includes(tool));
          return (
            <li key={tool}>
              <button
                type="button"
                className="globe-tool-btn"
                aria-pressed={isSelected}
                data-highlighted={isHighlighted ? 'true' : undefined}
                onClick={() => handleSelectTool(tool)}
              >
                {tool}
              </button>
            </li>
          );
        })}
      </ul>
      <div id="tool" aria-live="polite">
        {selectedTool && selectedDetail ? (
          <div key={selectedTool} className="globe-panel t-text">
            <div className="globe-panel-head">
              <div className="globe-panel-title">
                <strong>{selectedTool}</strong>
                <span className="globe-panel-cat">{selectedDetail.category}</span>
              </div>
              <button
                type="button"
                className="globe-panel-close"
                aria-label={t.hero.globePanelCloseAria}
                onClick={handleClosePanel}
              >
                ×
              </button>
            </div>
            <p className="globe-panel-app">{selectedDetail.application}</p>
            <div className="globe-panel-projects">
              <span className="globe-panel-label">{t.hero.globePanelProjects}</span>
              {selectedDetail.projects.map((project) => (
                <Link
                  key={project.name}
                  href={project.href}
                  className="globe-panel-link"
                  onClick={handleProjectLinkClick(project.href)}
                >
                  {project.name}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <p className="globe-hint-line">
            <span>{t.hero.globeHint}</span>{' '}
            <button
              type="button"
              className="globe-list-toggle"
              aria-expanded={showToolsList}
              aria-controls="globe-tools-list"
              onClick={() => setShowToolsList((current) => !current)}
            >
              {showToolsList ? t.hero.globeToggleListClose : t.hero.globeToggleListOpen}
            </button>
          </p>
        )}
      </div>
    </>
  );
}
