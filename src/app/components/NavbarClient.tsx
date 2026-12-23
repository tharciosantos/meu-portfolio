'use client';

import { type MouseEvent, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type NavLink, navLinks, SECTION_IDS, sectionIdFromHref } from '@/data/constants';
import { buttonVariants } from './ui/Button';
import { cn, resolveNavHref } from '@/lib/utils';
import { ThemeSwitcher } from './ThemeSwitcher';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileNav } from './MobileNav';
import { useActiveSection } from '@/app/hooks/useActiveSection';
import { useLanguage } from '@/app/hooks/useLanguage';

const navLinkClass = (isActive: boolean) =>
  cn(
    'relative py-1 text-body transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:transition-transform after:duration-150',
    isActive
      ? 'font-medium text-accent after:scale-x-100 after:bg-accent'
      : 'text-text-secondary hover:text-text-primary after:scale-x-0 after:bg-text-primary hover:after:scale-x-100'
  );

const NAV_SECTION_IDS = ['home', ...SECTION_IDS] as const;

export function NavbarClient() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const activeSection = useActiveSection(NAV_SECTION_IDS, pathname);
  const mainLinks = navLinks.filter((link) => link.cta !== true);
  const ctaLink = navLinks.find((link) => link.cta === true);
  const isCtaActive = ctaLink
    ? activeSection === sectionIdFromHref(resolveNavHref(ctaLink.href, pathname))
    : false;

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const syncNavbarHeight = () => {
      const height = Math.round(navEl.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty('--navbar-height', `${height}px`);
      }
    };

    syncNavbarHeight();

    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(syncNavbarHeight);
    observer.observe(navEl);

    return () => observer.disconnect();
  }, []);

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (pathname !== '/') return;

    event.preventDefault();

    if (window.location.hash) {
      window.history.replaceState(null, '', '/');
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 min-h-[var(--navbar-height)] border-b border-border-default bg-page px-4 py-3 sm:px-6"
      role="navigation"
      aria-label={t.nav.ariaMain}
    >
      <div className="relative z-10 mx-auto flex max-w-container items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          onClick={handleBrandClick}
          className="group -my-2 inline-flex min-h-11 items-center font-heading text-lg font-semibold tracking-tight text-text-primary hover:text-accent"
          aria-label={t.nav.backHome}
        >
          <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5">
            Tharcio<span className="font-mono font-normal text-text-secondary">.dev</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {mainLinks.map((link: NavLink) => {
            const isActive =
              activeSection === sectionIdFromHref(resolveNavHref(link.href, pathname));
            return (
              <Link
                key={link.href}
                href={resolveNavHref(link.href, pathname)}
                className={navLinkClass(isActive)}
                aria-current={isActive ? 'location' : undefined}
              >
                {t.nav.links[link.href] ?? link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {ctaLink && (
            <Link
              href={resolveNavHref(ctaLink.href, pathname)}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'h-9',
                isCtaActive && 'border-accent-border bg-accent-subtle text-accent-on-subtle'
              )}
              aria-current={isCtaActive ? 'location' : undefined}
            >
              {t.nav.links[ctaLink.href] ?? ctaLink.label}
            </Link>
          )}
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:hidden">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <MobileNav links={navLinks} activeSection={activeSection} />
        </div>
      </div>
    </nav>
  );
}
