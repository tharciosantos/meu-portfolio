'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '@/data/constants';
import { GLOBE_PROJECT_LINKS, type GlobeFocus } from '@/data/globe';
import { useLanguage } from '@/app/hooks/useLanguage';
import { NameCanvas } from '../hero/NameCanvas';
import { ToolsGlobeCanvas } from '../hero/ToolsGlobeCanvas';

const Hero = () => {
  const { t } = useLanguage();
  const [focus, setFocus] = useState<GlobeFocus | null>(null);

  const toggleFocus = (target: GlobeFocus) => {
    setFocus((current) => (current === target ? null : target));
  };

  const sayText = focus ? t.hero.say[focus] : t.hero.say.all;
  const focusedProject = focus ? GLOBE_PROJECT_LINKS[focus] : null;
  const [roleTitle, roleLocation] = t.hero.role.split(' · ');

  return (
    <main className="hero">
      <section>
        <h1 className="sr-title">{t.hero.name}</h1>
        <NameCanvas />
        <p className="role">
          {roleTitle}
          {roleLocation && (
            <>
              <span className="role-sep" aria-hidden="true">
                {' · '}
              </span>
              <span className="nowrap role-loc">{roleLocation}</span>
            </>
          )}
        </p>
        <p className="dim" id="say" aria-live="polite">
          {sayText}
        </p>
        <div className="hero-project-tabs">
          <button
            type="button"
            className="hero-project-tab"
            aria-pressed={focus === 'helpflow'}
            onClick={() => toggleFocus('helpflow')}
          >
            {t.hero.exploreHelpflow}
          </button>
          <button
            type="button"
            className="hero-project-tab"
            aria-pressed={focus === 'manutflow'}
            onClick={() => toggleFocus('manutflow')}
          >
            {t.hero.exploreManutflow}
          </button>
        </div>
        <p className="dim proj-links" id="proj" aria-live="polite">
          {focusedProject && (
            <>
              <a href={focusedProject.demoUrl} target="_blank" rel="noopener noreferrer">
                {t.hero.viewDemo}
              </a>
              {' · '}
              <Link href={focusedProject.caseStudyHref}>{t.hero.viewCaseStudy}</Link>
              {' · '}
              <a href={focusedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                {t.hero.viewCode}
              </a>
            </>
          )}
        </p>
        <div className="g">
          <a className="btn hero-btn main" id="cv" href={RESUME_URL} download>
            {t.hero.downloadResume} <span aria-hidden="true">↓</span>
          </a>
          <a className="btn hero-btn" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            {t.hero.github} <span aria-hidden="true">↗</span>
          </a>
          <a className="btn hero-btn" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            {t.hero.linkedin} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section>
        <ToolsGlobeCanvas focus={focus} />
      </section>
    </main>
  );
};

export default Hero;
