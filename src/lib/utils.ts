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
