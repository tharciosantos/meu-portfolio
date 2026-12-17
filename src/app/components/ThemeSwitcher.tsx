'use client';

import { useState, useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { MoonIcon, SunIcon } from './ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export const ThemeSwitcher = () => {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [hasToggled, setHasToggled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = resolvedTheme === 'dark';

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-10 w-10 shrink-0 rounded-control border border-border-default bg-btn-outline sm:h-9 sm:w-9"
      />
    );
  }

  const toggleTheme = () => {
    setHasToggled(true);
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="group inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-control border border-border-default bg-btn-outline text-text-secondary transition-[background-color,border-color,color,transform] duration-150 hover-lift hover:border-border-hover hover:bg-btn-outline-hover hover:text-text-primary active:scale-[0.97] active:bg-btn-outline-active sm:h-9 sm:w-9"
      aria-label={t.theme.toggle}
      title={isDark ? t.theme.light : t.theme.dark}
    >
      <span
        key={isDark ? 'sun' : 'moon'}
        className={cn('inline-flex items-center justify-center', hasToggled && 't-theme-icon')}
      >
        {isDark ? (
          <SunIcon className="h-4 w-4 transition-transform duration-150 group-hover:rotate-12" />
        ) : (
          <MoonIcon className="h-4 w-4 transition-transform duration-150 group-hover:rotate-12" />
        )}
      </span>
    </button>
  );
};
