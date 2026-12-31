import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'hero',
            'metric',
            'section-title',
            'subsection',
            'body',
            'body-lg',
            'body-sm',
            'metadata',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

/**
 * Prefixos de âncora (`#secao`) passam a apontar para `/#secao` fora da Home.
 */
export function resolveNavHref(href: string, pathname: string | null): string {
  if (!pathname || pathname === '/' || !href.startsWith('#')) return href;
  return `/${href}`;
}

/**
 * Rola suavemente até uma seção da página (respeitando `prefers-reduced-motion`)
 * e limpa o hash da URL para que cliques repetidos na mesma âncora continuem funcionando.
 */
export function scrollToSection(sectionId: string, reducedMotion = false): boolean {
  if (typeof document === 'undefined' || !sectionId) return false;
  const target = document.getElementById(sectionId);
  if (!target) return false;

  target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });

  if (typeof window !== 'undefined' && window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  return true;
}
