'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { getProjects } from '@/data/projects';
import { buttonVariants } from '../ui/Button';
import { Pill } from '../ui/Pill';
import { ArrowRightIcon, ExternalLinkIcon, GithubIcon } from '../ui/Icons';
import { ProjectScreenShowcase } from '../ui/ProjectScreenShowcase';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/app/hooks/useLanguage';

type ProjectCaseStudyProps = {
  slug: string;
};

export function ProjectCaseStudy({ slug }: ProjectCaseStudyProps) {
  const { language, t } = useLanguage();
  const featuredProjects = getProjects(language).filter((p) => p.kind === 'featured');
  const projectIndex = featuredProjects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? featuredProjects[projectIndex] : undefined;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} · Tharcio Santos`;
    }
  }, [project]);

  if (!project) return null;

  const indexLabel = `0${projectIndex + 1}`;
  const nextIndex = (projectIndex + 1) % featuredProjects.length;
  const nextProject = featuredProjects.length > 1 ? featuredProjects[nextIndex] : undefined;
  const nextIndexLabel = `0${nextIndex + 1}`;

  return (
    <article className="w-full min-w-0">
      {/* Navegação de retorno */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border-default pb-4">
        <Link
          href="/#projetos"
          className="group -my-2 inline-flex min-h-11 items-center gap-2 font-mono text-metadata font-medium text-accent hover:text-accent-hover hover:underline"
        >
          <ArrowRightIcon
            className="h-3.5 w-3.5 rotate-180 transition-transform duration-150 ease-out group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>{t.projects.back}</span>
        </Link>

        <span className="inline-flex items-center gap-2 font-mono text-metadata text-text-secondary">
          <span
            className={cn(
              'h-1.5 w-1.5 shrink-0 rounded-full',
              project.status === 'production' ? 'bg-accent' : 'bg-text-secondary'
            )}
            aria-hidden="true"
          />
          {project.status === 'production' ? t.tabs.published : t.tabs.demoProject}
        </span>
      </div>

      {/* Cabeçalho Editorial */}
      <header className="grid grid-cols-1 gap-4 lg:grid-cols-[72px_1fr] lg:gap-6">
        <span aria-hidden="true" className="font-mono text-metadata text-text-secondary lg:pt-2">
          [{indexLabel}]
        </span>

        <div className="min-w-0">
          <h1 className="max-w-prose-wide font-heading text-hero text-text-primary [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-prose-wide text-body-lg text-text-secondary">
            {project.description}
          </p>

          {/* Hierarquia clara: primária (acessar →) + secundária (código) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'group')}
              >
                <span>{project.demoLabel ?? t.projects.demoDefault}</span>
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'group')}
            >
              <GithubIcon className="h-4 w-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5" />
              <span>{t.tabs.viewCode}</span>
            </a>
          </div>

          {/* Faixa de métricas técnicas separada das tags de stack */}
          {project.metrics && project.metrics.length > 0 && (
            <ul
              aria-label={t.tabs.metrics}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-border-default py-3 font-mono text-metadata font-medium text-text-primary"
            >
              {project.metrics.map((metric, idx) => (
                <li key={metric} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-text-secondary">
                      ·
                    </span>
                  )}
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tags de stack */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {project.tags.map((tag) => (
              <Pill key={tag}>{tag}</Pill>
            ))}
          </div>
        </div>
      </header>

      {/* Conteúdo técnico estruturado */}
      <div className="mt-10 space-y-8 lg:pl-[96px]">
        {/* Showcase visual já emoldurado como janela de navegador */}
        <ProjectScreenShowcase
          screens={project.screens ?? []}
          title={project.title}
          demoUrl={project.demoUrl}
          defaultImageUrl={project.imageUrl}
          defaultImageAlt={project.imageAlt}
        />

        {/* Ledger de Engenharia */}
        <div className="divide-y divide-border-default rounded-card border border-border-default bg-surface-card shadow-card">
          {project.challenge && (
            <dl className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <dt className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.challenge}
              </dt>
              <dd className="max-w-prose-wide text-body text-text-primary">{project.challenge}</dd>
            </dl>
          )}

          {project.responsibility && (
            <dl className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <dt className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.responsibility}
              </dt>
              <dd className="max-w-prose-wide text-body text-text-secondary">
                {project.responsibility}
              </dd>
            </dl>
          )}

          {project.decision && (
            <dl className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <dt className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.decision}
              </dt>
              <dd className="max-w-prose-wide text-body text-text-secondary">{project.decision}</dd>
            </dl>
          )}

          {project.technicalHighlight && (
            <dl className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <dt className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.security}
              </dt>
              <dd className="max-w-prose-wide text-body text-text-secondary">
                {project.technicalHighlight}
              </dd>
            </dl>
          )}

          {project.lesson && (
            <dl className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <dt className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.lesson}
              </dt>
              <dd className="max-w-prose-wide text-body text-text-secondary">{project.lesson}</dd>
            </dl>
          )}

          {project.evidence && project.evidence.length > 0 && (
            <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <p className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.implemented}
              </p>
              <ul className="max-w-prose-wide space-y-2">
                {project.evidence.map((item, idx) => (
                  <li key={item} className="flex items-baseline gap-3 text-body">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-metadata text-text-secondary"
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.outcome && (
            <dl className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <dt className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.outcome}
              </dt>
              <dd className="max-w-prose-wide text-body text-text-primary">{project.outcome}</dd>
            </dl>
          )}

          {project.architectureLinks && project.architectureLinks.length > 0 && (
            <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-[200px_1fr] sm:gap-6 sm:p-6">
              <span className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.tabs.architecture}
              </span>
              <div className="flex min-w-0 flex-wrap gap-2">
                {project.architectureLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 max-w-full min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 rounded-control border border-border-default bg-surface-subtle px-3 py-1.5 font-mono text-metadata text-text-primary transition-[background-color,border-color,color,transform] duration-150 hover-lift hover:border-border-hover hover:text-accent active:scale-[0.97] sm:min-h-0"
                    title={t.tabs.ariaArchitecture.replace('{label}', link.label)}
                  >
                    {link.badge && <span className="shrink-0 text-accent">[{link.badge}]</span>}
                    <span className="min-w-0 leading-snug">{link.label}</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {nextProject && (
          <nav aria-label={t.tabs.nextProject} className="border-t border-border-default pt-6">
            <Link
              href={`/projetos/${nextProject.slug}`}
              className="group flex flex-wrap items-center justify-between gap-4 rounded-card border border-border-default bg-surface-card p-5 transition-[background-color,border-color,transform] duration-150 hover-lift hover:border-border-hover hover:bg-surface-subtle active:scale-[0.99] sm:p-6"
            >
              <div className="min-w-0">
                <span className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                  [{nextIndexLabel}] · {t.tabs.nextProject}
                </span>
                <p className="mt-1 font-heading text-subsection text-text-primary transition-colors duration-150 group-hover:text-accent">
                  {nextProject.title}
                </p>
              </div>
              <span className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'shrink-0')}>
                <span>{t.projects.viewCase}</span>
                <ArrowRightIcon
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
