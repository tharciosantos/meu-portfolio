'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { getExperiencias, type ExperienceId } from '@/data/experience';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

type AboutProps = {
  photoUrl?: string | null;
};

const About = ({ photoUrl = '/images/profile.webp' }: AboutProps) => {
  const { language, t } = useLanguage();
  const experiences = getExperiencias(language);
  const [activeId, setActiveId] = useState<ExperienceId>('komaq');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    0,
    experiences.findIndex((item) => item.id === activeId)
  );
  const activeItem = experiences[activeIndex] ?? experiences[0];

  const selectIndex = (index: number) => {
    const target = experiences[index];
    if (!target) return;
    setActiveId(target.id);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectIndex((index + 1) % experiences.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectIndex((index - 1 + experiences.length) % experiences.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(experiences.length - 1);
    }
  };

  return (
    <section className="list" id="sobre">
      <h2>{t.about.title}</h2>
      <div className="a-top">
        {photoUrl ? (
          <div className="photo-frame">
            <Image src={photoUrl} alt={t.about.photoAlt} fill sizes="200px" className="photo-img" />
          </div>
        ) : (
          <div className="slot photo">
            {t.about.photoPlaceholder}
            <br />
            {t.about.photoDimensions}
          </div>
        )}
        <div>
          <p className="about-eyebrow">{t.about.eyebrow}</p>
          <p className="lead">{t.about.lead}</p>
        </div>
      </div>

      <h3 className="about-subhead">{t.about.experienceHeading}</h3>
      <div className="a-line" role="tablist" aria-label={t.about.timelineAria}>
        {experiences.map((item, index) => {
          const isSelected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`about-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`about-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={cn('a-line-btn', isSelected && 'is-active')}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <small className="font-mono">{item.period}</small>
              <b>{item.role}</b>
              <span>{item.org}</span>
            </button>
          );
        })}
      </div>

      <div
        key={activeItem.id}
        role="tabpanel"
        id={`about-panel-${activeItem.id}`}
        aria-labelledby={`about-tab-${activeItem.id}`}
        className="about-panel t-text"
      >
        <div className="about-panel-meta">
          <span className="about-panel-period font-mono">{activeItem.period}</span>
          <strong>
            {activeItem.role} · {activeItem.org}
          </strong>
        </div>
        <p className="about-panel-summary">{activeItem.summary}</p>
        <p className="about-panel-contribution">
          <span>{t.about.contributionLabel}</span> {activeItem.contribution}
        </p>
      </div>

      <div className="box">
        <h3 className="box-title">{t.about.educationHeading}</h3>
        <p>
          <b>{t.about.adsTitle}</b> {t.about.adsDetail}
          <br />
          <b>{t.about.techTitle}</b> {t.about.techDetail}
          <br />
          <b>{t.about.languagesLabel}</b> {t.about.languagesDetail}
        </p>
      </div>
    </section>
  );
};

export default About;
