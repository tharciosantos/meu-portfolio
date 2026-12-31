'use client';

import { useState } from 'react';
import { GITHUB_URL } from '@/data/constants';
import { getProjects } from '@/data/projects';
import { useLanguage } from '@/app/hooks/useLanguage';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { ProjectCard } from './ProjectCard';

const Projects = () => {
  const { language, t } = useLanguage();
  const projectList = getProjects(language);
  const reducedMotion = useReducedMotion();
  const [openSlug, setOpenSlug] = useState<string | null>(() => projectList[0]?.slug ?? null);

  const handleToggle = (slug: string) => {
    setOpenSlug((current) => (current === slug ? null : slug));
  };

  return (
    <section className="list" id="projetos">
      <h2>{t.projects.title}</h2>
      <div className="proj-index">
        {projectList.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            isOpen={openSlug === project.slug}
            onToggle={() => handleToggle(project.slug)}
            reducedMotion={reducedMotion}
          />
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
