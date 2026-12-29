'use client';

import Link from 'next/link';
import { buttonVariants } from './ui/Button';
import { ArrowRightIcon } from './ui/Icons';
import Section from './ui/Section';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

export function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <main>
      <Section id="not-found" spacing="compact" surface="default">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-center py-6 sm:min-h-[55vh] sm:py-12">
          <div className="max-w-prose-wide min-w-0">
            <p
              aria-hidden="true"
              className="font-mono text-metadata uppercase tracking-wider text-text-secondary"
            >
              404
            </p>
            <h1 className="mt-3 text-hero text-text-primary">{t.notFound.title}</h1>
            <p className="mt-3 text-body-lg text-text-secondary">{t.notFound.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'group')}
              >
                <span>{t.notFound.backHome}</span>
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/#projetos"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'group')}
              >
                <span>{t.notFound.viewProjects}</span>
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
