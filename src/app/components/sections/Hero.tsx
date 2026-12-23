'use client';

import { buttonVariants } from '../ui/Button';
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '@/data/constants';
import { cn } from '@/lib/utils';
import Section from '../ui/Section';
import { ArrowRightIcon, DocumentIcon, GithubIcon, LinkedinIcon } from '../ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <Section
      id="home"
      spacing="hero"
      surface="default"
      className="flex min-h-0 flex-col border-b border-border-default md:min-h-[calc(100svh-var(--navbar-height))]"
    >
      <div className="mx-auto flex w-full max-w-container flex-1 flex-col justify-center">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[72px_minmax(0,1fr)] lg:items-start lg:gap-10">
          <span
            aria-hidden="true"
            className="hidden font-mono text-metadata text-text-secondary lg:block"
          >
            [00]
          </span>

          <div className="relative min-w-0 lg:pl-8">
            <span
              aria-hidden="true"
              className="t-swiss-rail absolute inset-y-0 left-0 hidden w-px bg-border-default lg:block"
            />
            <div className="flex flex-col gap-1 font-mono text-metadata sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
              <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{t.hero.eyebrowStatus}</span>
              </span>
              <span aria-hidden="true" className="hidden text-text-secondary sm:inline">
                ·
              </span>
              <span className="text-text-secondary">{t.hero.eyebrowLocation}</span>
            </div>

            <h1 className="t-hero-settle mt-5 font-heading text-hero text-text-primary [text-wrap:balance]">
              {t.hero.headlineStart}
              <em className="not-italic text-accent">{t.hero.headlineEm}</em>
              {t.hero.headlineEnd}
            </h1>

            <p className="t-hero-settle t-delay-1 mt-6 max-w-[54ch] text-body-lg text-text-secondary">
              {t.hero.subtitle}
            </p>

            <div className="t-hero-settle t-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projetos"
                className={cn(
                  buttonVariants({ variant: 'primary', size: 'lg' }),
                  'group w-full sm:w-auto'
                )}
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'group w-full sm:w-auto'
                )}
              >
                <DocumentIcon className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5" />
                <span>{t.hero.ctaResume}</span>
              </a>

              <div className="flex w-full items-center gap-2 sm:ml-2 sm:w-auto sm:border-l sm:border-border-default sm:pl-4">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.hero.ariaGithub}
                  className={cn(
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                    'min-h-11 sm:min-h-0'
                  )}
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.hero.ariaLinkedin}
                  className={cn(
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                    'min-h-11 sm:min-h-0'
                  )}
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;
