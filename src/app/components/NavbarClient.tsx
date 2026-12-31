'use client';

import type { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks, sectionIdFromHref, type NavLink } from '@/data/constants';
import { resolveNavHref, scrollToSection } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '@/app/hooks/useLanguage';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';

export function NavbarClient() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const handleLinkClick = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname && pathname !== '/') return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const sectionId = sectionIdFromHref(href);
    if (sectionId && scrollToSection(sectionId, prefersReducedMotion)) {
      event.preventDefault();
    }
  };

  return (
    <nav className="top" aria-label={t.nav.ariaMain}>
      {navLinks.map((link: NavLink) => (
        <Link
          key={link.href}
          href={resolveNavHref(link.href, pathname)}
          onClick={handleLinkClick(link.href)}
        >
          {t.nav.links[link.href] ?? link.label}
        </Link>
      ))}
      <LanguageSwitcher />
    </nav>
  );
}
