'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks, type NavLink } from '@/data/constants';
import { resolveNavHref } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '@/app/hooks/useLanguage';

export function NavbarClient() {
  const { t } = useLanguage();
  const pathname = usePathname();

  return (
    <nav className="top" aria-label={t.nav.ariaMain}>
      {navLinks.map((link: NavLink) => (
        <Link key={link.href} href={resolveNavHref(link.href, pathname)}>
          {t.nav.links[link.href] ?? link.label}
        </Link>
      ))}
      <LanguageSwitcher />
    </nav>
  );
}
