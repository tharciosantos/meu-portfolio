'use client';

import { useEffect, useState } from 'react';
import { ArrowUpIcon } from './ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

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

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t.nav.backToTop}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-visible={visible ? 'true' : 'false'}
      className={cn(
        't-back-to-top group fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-control border border-border-default bg-btn-outline text-text-secondary shadow-card hover-lift-md hover:border-border-hover hover:bg-btn-outline-hover hover:text-text-primary active:scale-[0.97] active:bg-btn-outline-active sm:bottom-6 sm:right-6 sm:h-10 sm:w-10',
        !visible && 'invisible'
      )}
    >
      <ArrowUpIcon className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5" />
    </button>
  );
};

export default BackToTop;
