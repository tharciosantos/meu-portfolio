'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

type ProjectCardProps = {
  project: Project;
  reducedMotion: boolean;
};

export function ProjectCard({ project, reducedMotion }: ProjectCardProps) {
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

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    const rx = (0.5 - (event.clientY - rect.top) / rect.height) * 5;
    cardRef.current.style.setProperty('--ry', `${ry}deg`);
    cardRef.current.style.setProperty('--rx', `${rx}deg`);
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.removeProperty('--rx');
    cardRef.current.style.removeProperty('--ry');
  };

  const isWide = project.cardLayout === 'wide';
  const showWait = !reducedMotion && !revealed;

  return (
    <article
      ref={cardRef}
      className={cn('card', isWide && 'wide', showWait && 'wait')}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="clip">
        {project.imageUrl ? (
          <div className="shot-media">
            <Image
              src={project.imageUrl}
              alt={project.cardImageAlt ?? project.title}
              fill
              sizes={isWide ? '(max-width: 820px) 100vw, 260px' : '(max-width: 820px) 100vw, 570px'}
              className="shot-img"
            />
          </div>
        ) : (
          <div className="slot shot">
            {t.projects.imagePlaceholder.replace('{name}', project.shortTitle)}
            <br />
            {t.projects.imageDimensions}
          </div>
        )}
      </div>

      <div className="body">
        {project.status === 'production' && (
          <span className="card-status">
            <span className="card-status-dot" aria-hidden="true" />
            {t.tabs.published}
          </span>
        )}
        <h3>{project.shortTitle}</h3>
        <p>{project.cardDescription}</p>
        <small>{project.cardMeta}</small>
        <nav aria-label={t.projects.linksNavAria.replace('{name}', project.shortTitle)}>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              {t.projects.demoLink}
            </a>
          )}
          {project.kind === 'featured' && (
            <Link href={`/projetos/${project.slug}`}>{t.projects.caseStudyLink}</Link>
          )}
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            {t.projects.codeLink}
          </a>
        </nav>
      </div>
    </article>
  );
}
