'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getProjects, type Project } from '@/data/projects';
import { GITHUB_URL } from '@/data/constants';
import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { buttonVariants } from '../ui/Button';
import { Pill } from '../ui/Pill';
import { GithubIcon, ArrowRightIcon } from '../ui/Icons';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/app/hooks/useLanguage';

function ProjectScreenshot({
  project,
  sizes,
  priority = false,
  zoomOnHover = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  zoomOnHover?: boolean;
}) {
  const src = project.imageUrl ?? project.screens?.[0]?.imageUrl;

  if (!src) return null;

  return (
    <Image
      src={src}
      alt={project.imageAlt ?? `${project.title} — interface do sistema`}
      fill
      unoptimized
      sizes={sizes}
      priority={priority}
      className={cn('object-cover object-top', zoomOnHover && 't-hover-zoom')}
    />
  );
}

const Projects = () => {
  const { language, t } = useLanguage();
  const projects = getProjects(language);
  const featuredProjects = projects.filter((p) => p.kind === 'featured');
  const secondaryProjects = projects.filter((p) => p.kind === 'secondary');

  return (
    <Section
      id="projetos"
      spacing="editorial"
      surface="muted"
      className="border-b border-border-default"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader index="01" title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="lg:pl-[96px]">
          {/* Cases principais em linhas editoriais alternadas */}
          <ul className="divide-y divide-border-default">
            {featuredProjects.map((project, idx) => (
              <li
                key={project.slug}
                className="grid grid-cols-1 gap-8 py-8 first:pt-0 last:pb-0 lg:grid-cols-2 lg:items-center lg:gap-10"
              >
                <div className={cn('min-w-0', idx % 2 === 1 && 'lg:order-2')}>
                  <Link
                    href={`/projetos/${project.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group block overflow-hidden rounded-card border border-border-default bg-surface-subtle transition-colors duration-150 hover:border-border-hover"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <ProjectScreenshot
                        project={project}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 508px"
                        priority={idx === 0}
                        zoomOnHover
                      />
                    </div>
                  </Link>
                </div>

                <div className={cn('min-w-0', idx % 2 === 1 && 'lg:order-1')}>
                  <span className="inline-flex items-center gap-1.5 font-mono text-metadata text-text-secondary">
                    <span
                      className={cn(
                        'h-1.5 w-1.5 shrink-0 rounded-full',
                        project.status === 'production' ? 'bg-accent' : 'bg-text-secondary'
                      )}
                      aria-hidden="true"
                    />
                    {project.status === 'production' ? t.tabs.published : t.tabs.demoProject}
                  </span>

                  <h3 className="mt-2 font-heading text-subsection text-text-primary">
                    <Link
                      href={`/projetos/${project.slug}`}
                      className="relative inline-flex min-h-11 items-center transition-colors duration-150 after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-150 hover:text-accent hover:after:scale-x-100"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 max-w-[44ch] text-body text-text-secondary">
                    {project.description}
                  </p>

                  {project.metrics && project.metrics.length > 0 && (
                    <p className="mt-3 border-l-2 border-accent-border pl-3 font-mono text-metadata font-medium text-text-primary">
                      {project.metrics.join(' · ')}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Pill key={tag}>{tag}</Pill>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: 'primary', size: 'sm' }),
                          'group min-h-11 sm:min-h-9'
                        )}
                      >
                        <span>{project.demoLabel ?? t.projects.demoDefault}</span>
                        <ArrowRightIcon
                          className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    <Link
                      href={`/projetos/${project.slug}`}
                      className={cn(
                        buttonVariants({ variant: 'outline', size: 'sm' }),
                        'group min-h-11 sm:min-h-9'
                      )}
                    >
                      <span>{t.projects.viewCase}</span>
                      <ArrowRightIcon
                        className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.projects.ariaViewCode.replace('{name}', project.shortTitle)}
                      className="group inline-flex min-h-11 items-center gap-1.5 px-1 font-mono text-metadata text-text-secondary transition-colors duration-150 hover:text-accent sm:min-h-9"
                    >
                      <GithubIcon
                        className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>{t.projects.viewCode}</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Outros projetos em lista densa, continuando a numeração editorial */}
          {secondaryProjects.length > 0 && (
            <div className="mt-12 w-full min-w-0">
              <div className="max-w-prose-wide">
                <h3 className="font-heading text-subsection text-text-primary">
                  {t.projects.othersTitle}
                </h3>
                <p className="mt-1.5 text-body-sm text-text-secondary">
                  {t.projects.othersSubtitle}
                </p>
              </div>

              <ul className="mt-4 divide-y divide-border-default border-t border-border-default">
                {secondaryProjects.map((project, idx) => (
                  <li
                    key={project.slug}
                    className="t-row-hover -mx-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-1 rounded-card px-2 py-2.5 md:grid-cols-[auto_minmax(0,200px)_minmax(0,1fr)_auto]"
                  >
                    <span
                      aria-hidden="true"
                      className="t-row-index font-mono text-metadata text-text-secondary"
                    >
                      0{idx + 3}
                    </span>
                    <h4 className="min-w-0 font-heading text-body font-medium text-text-primary">
                      {project.shortTitle}
                    </h4>
                    {project.outcome && (
                      <span className="col-start-2 font-mono text-metadata text-text-secondary md:col-start-3">
                        {project.outcome}
                      </span>
                    )}
                    <div className="col-start-2 flex flex-wrap items-center gap-x-4 md:col-start-4 md:justify-end">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group -my-2 inline-flex min-h-11 items-center gap-1.5 py-2 font-mono font-medium text-metadata text-accent transition-colors duration-150 hover:text-accent-hover hover:underline"
                        >
                          <span>{project.demoLabel ?? t.projects.demoDefault}</span>
                          <ArrowRightIcon
                            className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.projects.ariaViewCode.replace('{name}', project.shortTitle)}
                        className="group -my-2 inline-flex min-h-11 items-center gap-1.5 py-2 font-mono text-metadata text-text-secondary transition-colors duration-150 hover:text-accent"
                      >
                        <GithubIcon
                          className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                        <span>{t.projects.viewCode}</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 flex flex-col gap-2 border-t border-border-default pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[52ch] text-body text-text-secondary">{t.projects.viewAllNote}</p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex min-h-11 shrink-0 items-center font-mono text-metadata font-medium text-accent transition-colors duration-150 after:absolute after:bottom-2.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent-hover after:transition-transform after:duration-150 hover:text-accent-hover hover:after:scale-x-100"
            >
              {t.projects.viewAllRepos}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Projects;
