'use client';

import { useSyncExternalStore } from 'react';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';
import type { Language } from '@/data/i18n';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const options: { value: Language; label: string }[] = [
  { value: 'pt', label: 'PT' },
  { value: 'en', label: 'EN' },
];

export const LanguageSwitcher = () => {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const { language, setLanguage } = useLanguage();

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="inline-grid h-10 shrink-0 grid-cols-2 items-center rounded-control border border-border-default bg-btn-outline p-1 sm:h-9"
      >
        {options.map((option) => (
          <span
            key={option.value}
            className="invisible inline-flex h-8 min-w-7 items-center justify-center rounded-control border border-transparent px-2 font-mono text-metadata font-medium sm:h-7"
          >
            {option.label}
          </span>
        ))}
      </div>
    );
  }

  const activeIndex = options.findIndex((option) => option.value === language);

  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      className="relative inline-grid h-10 shrink-0 grid-cols-2 items-center rounded-control border border-border-default bg-btn-outline p-1 sm:h-9"
    >
      <span
        aria-hidden="true"
        className={cn(
          't-segmented-indicator pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-control border border-accent-border/40 bg-accent-subtle',
          activeIndex === 1 ? 'translate-x-full' : 'translate-x-0'
        )}
      />
      {options.map((option) => {
        const isActive = language === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLanguage(option.value)}
            aria-pressed={isActive}
            className={cn(
              'relative z-10 inline-flex h-8 min-w-7 cursor-pointer items-center justify-center rounded-control border border-transparent px-2 font-mono text-metadata font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] sm:h-7',
              isActive
                ? 'text-accent-on-subtle'
                : 'text-text-secondary hover:bg-btn-ghost-hover hover:text-text-primary'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
