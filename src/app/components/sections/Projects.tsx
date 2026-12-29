'use client';

import { GITHUB_URL } from '@/data/constants';
import { getProjects } from '@/data/projects';
import { useLanguage } from '@/app/hooks/useLanguage';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { ProjectCard } from './ProjectCard';

const Projects = () => {
  const { language, t } = useLanguage();
  const projectList = getProjects(language);
  const reducedMotion = useReducedMotion();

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
