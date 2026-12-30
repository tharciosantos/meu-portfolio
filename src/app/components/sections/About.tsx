'use client';

import { useTabs } from '@/app/hooks/useTabs';
import Image from 'next/image';
import { getExperiencias } from '@/data/experience';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

type AboutProps = {
  photoUrl?: string | null;
};

const About = ({ photoUrl = '/images/profile.webp' }: AboutProps) => {
  const { language, t } = useLanguage();
  const experiences = getExperiencias(language);
  const { activeId, tabProps, panelProps } = useTabs('about', experiences, 'it-support');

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
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              {...tabProps(item.id, index)}
              className={cn('a-line-btn', isSelected && 'is-active')}
            >
              <small className="font-mono">{item.period}</small>
              <b>{item.role}</b>
              <span>{item.org}</span>
            </button>
          );
        })}
      </div>

      {experiences.map((item) => (
        <div key={item.id} {...panelProps(item.id)} className="about-panel t-text">
          <div className="about-panel-meta">
            <span className="about-panel-period font-mono">{item.period}</span>
            <strong>
              {item.role} · {item.org}
            </strong>
          </div>
          <p className="about-panel-summary">{item.summary}</p>
          <p className="about-panel-contribution">
            <span>{t.about.contributionLabel}</span> {item.contribution}
          </p>
        </div>
      ))}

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
