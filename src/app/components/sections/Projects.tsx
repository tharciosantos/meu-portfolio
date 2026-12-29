'use client';

import { useSyncExternalStore } from 'react';
import { GITHUB_URL } from '@/data/constants';
import { getProjects } from '@/data/projects';
import { useLanguage } from '@/app/hooks/useLanguage';
import { ProjectCard } from './ProjectCard';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => {
    mediaQuery.removeEventListener('change', callback);
  };
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const Projects = () => {
  const { language, t } = useLanguage();
  const projectList = getProjects(language);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  return (
    <section className="list" id="projetos">
      <h2>{t.projects.title}</h2>
      <div className="cards">
        {projectList.map((project) => (
          <ProjectCard key={project.slug} project={project} reducedMotion={reducedMotion} />
        ))}
      </div>
      <p className="others-line">
        {t.projects.othersText}{' '}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          {t.projects.viewOnGithub}
        </a>
      </p>
    </section>
  );
};

export default Projects;
