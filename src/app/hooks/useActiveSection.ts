'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Rastreia qual seção está ativa com base na posição real do scroll.
 *
 * Usa uma linha de leitura logo abaixo da navbar sticky e detecção de fim
 * de página para garantir transições precisas em qualquer altura de viewport
 * (incluindo seções altas como Projetos e seções finais como Contato).
 *
 * @param ids - Array de IDs estável (ex: definido fora do componente).
 * @param resetKey - Chave opcional (ex: pathname) para reavaliar ao trocar de rota.
 */
export function useActiveSection(ids: readonly string[], resetKey?: string | null) {
  const [active, setActive] = useState('');
  const idsRef = useRef(ids);

  useEffect(() => {
    const currentIds = idsRef.current;
    const sectionIds = currentIds.filter((id) => document.getElementById(id) !== null);

    if (sectionIds.length === 0) {
      setActive('');
      return;
    }

    let frameId: number | null = null;

    const computeActiveSection = () => {
      frameId = null;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Ao chegar no fim da página (após rolar), destaca a última seção (ex: Contato),
      // mesmo em monitores altos onde ela não cruza o topo da viewport.
      const isAtPageBottom = scrollY > 0 && scrollY + viewportHeight >= docHeight - 2;
      if (isAtPageBottom) {
        const lastId = sectionIds[sectionIds.length - 1] ?? '';
        setActive((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const navbarHeightRaw = getComputedStyle(document.documentElement)
        .getPropertyValue('--navbar-height')
        .trim();
      const navbarHeight = Number.parseFloat(navbarHeightRaw) || 61;
      const readingLine = navbarHeight + Math.min(viewportHeight * 0.25, 180);

      let nextActive = sectionIds[0] ?? '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;

        if (el.getBoundingClientRect().top <= readingLine) {
          nextActive = id;
        }
      }

      setActive((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(computeActiveSection);
    };

    computeActiveSection();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [resetKey]);

  return active;
}
