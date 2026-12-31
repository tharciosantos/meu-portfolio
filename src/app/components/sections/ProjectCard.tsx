'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

type ProjectCardProps = {
  project: Project;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
};

export function ProjectCard({ project, index, isOpen, onToggle, reducedMotion }: ProjectCardProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(reducedMotion);

  useEffect(() => {
    const element = cardRef.current;
    if (!element || reducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [reducedMotion]);

  const showWait = !reducedMotion && !revealed;
  const triggerId = `project-trigger-${project.slug}`;
  const panelId = `project-panel-${project.slug}`;
  const numberLabel = String(index + 1).padStart(2, '0');
  const badgeMetric = project.metrics?.[0] ?? project.cardMeta.split('·').at(-1)?.trim();
  const domainLabel = project.demoUrl
    ? project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : project.shortTitle.toLowerCase();
  const displayTags = project.tags.slice(0, 5);
  const isFeatured = project.kind === 'featured';

  return (
    <article ref={cardRef} className={cn('proj-row', isOpen && 'is-open', showWait && 'wait')}>
      <div className="proj-head">
        <span className="proj-num font-mono" aria-hidden="true">
          {numberLabel}
        </span>

        <div className="proj-head-main">
          <h3 className="proj-name">
            <button
              type="button"
              id={triggerId}
              className="proj-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={onToggle}
            >
              {project.shortTitle}
            </button>
          </h3>
          <span className="proj-sub">{project.cardMeta}</span>
        </div>

        {badgeMetric && <span className="proj-metric-pill font-mono">{badgeMetric}</span>}

        <span className="proj-chevron" aria-hidden="true">
          +
        </span>
      </div>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={cn('proj-panel', isOpen && 'is-open')}
      >
        <div className="proj-panel-inner">
          <div className="proj-panel-content">
            <div className="proj-panel-copy">
              {project.status === 'production' && (
                <span className="card-status">
                  <span className="card-status-dot" aria-hidden="true" />
                  {t.tabs.published}
                </span>
              )}
              <p className="proj-desc">{project.cardDescription}</p>
              {project.technicalHighlight && (
                <p className="proj-highlight">{project.technicalHighlight}</p>
              )}
              <ul className="proj-tags" aria-label={project.shortTitle}>
                {displayTags.map((tag) => (
                  <li key={tag} className="proj-tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <nav
                className="proj-actions"
                aria-label={t.projects.linksNavAria.replace('{name}', project.shortTitle)}
              >
                {isFeatured && (
                  <Link
                    href={`/projetos/${project.slug}`}
                    className="proj-btn-primary"
                    tabIndex={isOpen ? undefined : -1}
                  >
                    {t.projects.caseStudyLink}
                  </Link>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={isFeatured ? 'proj-link' : 'proj-btn-ghost'}
                    tabIndex={isOpen ? undefined : -1}
                  >
                    {t.projects.demoLink}
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-link"
                  tabIndex={isOpen ? undefined : -1}
                >
                  {t.projects.codeLink}
                </a>
              </nav>
            </div>

            <div className="proj-panel-media">
              <div className="proj-frame">
                <div className="proj-frame-bar" aria-hidden="true">
                  <span className="proj-win-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="proj-frame-url font-mono">{domainLabel}</span>
                </div>
                {project.imageUrl ? (
                  <div className="proj-shot-media">
                    <Image
                      src={project.imageUrl}
                      alt={project.cardImageAlt ?? project.title}
                      fill
                      sizes="(max-width: 820px) 100vw, 520px"
                      className="shot-img"
                    />
                  </div>
                ) : (
                  <div className="slot shot proj-shot-fallback">
                    {t.projects.imagePlaceholder.replace('{name}', project.shortTitle)}
                    <br />
                    {t.projects.imageDimensions}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
