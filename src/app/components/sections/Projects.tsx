'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getProjects, type Project } from '@/data/projects';
import { GITHUB_URL } from '@/data/constants';
import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { Pill } from '../ui/Pill';
import { GithubIcon, ArrowRightIcon } from '../ui/Icons';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/app/hooks/useLanguage';

function ProjectScreenshot({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  const src = project.imageUrl ?? project.screens?.[0]?.imageUrl;

  if (!src) return null;

  return (
    <Image
      src={src}
      alt={project.imageAlt ?? `${project.title} — interface do sistema`}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover object-top"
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
                  <div className="overflow-hidden rounded-card border border-border-default bg-surface-subtle">
                    <div className="relative aspect-[1920/909]">
                      <ProjectScreenshot
                        project={project}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 508px"
                        priority={idx === 0}
                      />
                    </div>
                  </div>
                </div>

                <div className={cn('min-w-0', idx % 2 === 1 && 'lg:order-1')}>
                  <span className="inline-flex items-center gap-1.5 font-mono text-metadata uppercase tracking-widest text-text-secondary">
                    <span
                      className={cn(
                        'h-1.5 w-1.5 shrink-0 rounded-full',
                        project.status === 'production' ? 'bg-accent' : 'bg-text-secondary'
                      )}
                      aria-hidden="true"
                    />
                    {project.status === 'production' ? t.tabs.inProduction : t.tabs.demoProject}
                  </span>

                  <h3 className="mt-3 font-heading text-subsection text-text-primary">
                    <Link
                      href={`/projetos/${project.slug}`}
                      className="inline-flex min-h-11 items-center transition-colors duration-150 hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 max-w-[44ch] text-body text-text-secondary">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Pill key={tag}>{tag}</Pill>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-metadata font-medium text-accent transition-colors duration-150 hover:text-accent-hover hover:underline"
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
                      className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-metadata font-medium text-text-primary transition-colors duration-150 hover:text-accent hover:underline"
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
                      className="inline-flex min-h-11 items-center gap-1.5 font-mono text-metadata text-text-secondary transition-colors duration-150 hover:text-accent"
                    >
                      <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projects.viewCode}</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Outros projetos em lista densa, continuando a numeração editorial */}
          {secondaryProjects.length > 0 && (
            <div className="mt-14 w-full min-w-0">
              <div className="max-w-prose-wide">
                <h3 className="font-heading text-subsection text-text-primary">
                  {t.projects.othersTitle}
                </h3>
                <p className="mt-2 text-body text-text-secondary">{t.projects.othersSubtitle}</p>
              </div>

              <ul className="mt-6 divide-y divide-border-default border-t border-border-default">
                {secondaryProjects.map((project, idx) => (
                  <li
                    key={project.slug}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-6 gap-y-2 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-metadata text-text-secondary"
                    >
                      0{idx + 3}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h4 className="font-heading text-body font-medium text-text-primary">
                          {project.shortTitle}
                        </h4>
                        {project.outcome && (
                          <span className="font-mono text-metadata text-text-secondary">
                            {project.outcome}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 max-w-[60ch] text-body text-text-secondary">
                        {project.description}
                      </p>
                    </div>
                    <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-1 sm:justify-end">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-metadata font-medium text-accent transition-colors duration-150 hover:text-accent-hover hover:underline"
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
                        className="inline-flex min-h-11 items-center gap-1.5 font-mono text-metadata text-text-secondary transition-colors duration-150 hover:text-accent"
                      >
                        <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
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
              className="inline-flex min-h-11 shrink-0 items-center font-mono text-metadata font-medium text-accent transition-colors duration-150 hover:text-accent-hover hover:underline"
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
