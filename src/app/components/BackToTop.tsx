'use client';

import { useEffect, useState } from 'react';
import { ArrowUpIcon } from './ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';

const BackToTop = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t.nav.backToTop}
      className="group fixed bottom-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-control border border-border-default bg-btn-outline text-text-secondary shadow-card transition-[background-color,border-color,color,transform] duration-150 hover-lift-md hover:border-border-hover hover:bg-btn-outline-hover hover:text-text-primary active:scale-[0.97] active:bg-btn-outline-active sm:bottom-6 sm:right-6"
    >
      <ArrowUpIcon className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5" />
    </button>
  );
};

export default BackToTop;
