'use client';

import { useSyncExternalStore, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PORTFOLIO_REPO_URL, navLinks, sectionIdFromHref, type NavLink } from '@/data/constants';
import { useLanguage } from '@/app/hooks/useLanguage';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { resolveNavHref, scrollToSection } from '@/lib/utils';

const FALLBACK_YEAR = 2027;

function subscribeToYearChange(callback: () => void) {
  const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      callback();
    }
  };
  document.addEventListener('visibilitychange', handleVisibilityChange);
  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  };
}

function getCurrentYearSnapshot(): number {
  return new Date().getFullYear();
}

function getServerYearSnapshot(): number {
  return FALLBACK_YEAR;
}

const Footer = () => {
  const { t } = useLanguage();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const year = useSyncExternalStore(
    subscribeToYearChange,
    getCurrentYearSnapshot,
    getServerYearSnapshot
  );

  const handleSectionClick = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname && pathname !== '/') return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const sectionId = sectionIdFromHref(href);
    if (sectionId && scrollToSection(sectionId, prefersReducedMotion)) {
      event.preventDefault();
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <p className="site-footer-name">Tharcio Santos</p>
          <p className="site-footer-role">{t.footer.role}</p>
          <p className="site-footer-stack font-mono">{t.footer.builtWith}</p>
        </div>

        <nav className="site-footer-nav" aria-label={t.footer.navAria}>
          <div className="site-footer-col">
            <h3 className="site-footer-heading">{t.footer.sectionsTitle}</h3>
            <ul className="site-footer-list">
              {navLinks.map((link: NavLink) => (
                <li key={link.href}>
                  <Link
                    href={resolveNavHref(link.href, pathname)}
                    onClick={handleSectionClick(link.href)}
                  >
                    {t.nav.links[link.href] ?? link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer-col">
            <h3 className="site-footer-heading">{t.footer.casesTitle}</h3>
            <ul className="site-footer-list">
              <li>
                <Link href="/projetos/helpflow">HelpFlow</Link>
              </li>
              <li>
                <Link href="/projetos/manutflow">ManutFlow</Link>
              </li>
              <li>
                <a href={PORTFOLIO_REPO_URL} target="_blank" rel="noopener noreferrer">
                  {t.footer.sourceCode} <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="site-footer-bottom">
        <p className="site-footer-copy">
          © <span id="year">{year}</span> {t.footer.text}
        </p>
        <button
          type="button"
          className="site-footer-top"
          aria-label={t.footer.backToTopAria}
          onClick={handleBackToTop}
        >
          <span aria-hidden="true">↑</span>
          <span>{t.footer.backToTop}</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
