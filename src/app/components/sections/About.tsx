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

      <div className="about-dossier">
        <div className="about-card about-exp-card">
          <div className="about-exp-main">
            <div className="about-card-head">
              <h3 className="about-subhead">{t.about.experienceHeading}</h3>
              <div className="about-year-tabs" role="tablist" aria-label={t.about.timelineAria}>
                {experiences.map((item, index) => {
                  const isSelected = item.id === activeId;
                  const yearLabel = item.period.slice(0, 4);
                  return (
                    <button
                      key={item.id}
                      {...tabProps(item.id, index)}
                      aria-label={`${item.period} — ${item.role} (${item.org})`}
                      className={cn('about-year-tab font-mono', isSelected && 'is-active')}
                    >
                      {yearLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {experiences.map((item) => (
              <div key={item.id} {...panelProps(item.id)} className="about-panel-body t-text">
                <span className="about-panel-period font-mono">{item.period}</span>
                <p className="about-panel-role">
                  <strong>
                    {item.role} · {item.org}
                  </strong>
                </p>
                <p className="about-panel-summary">{item.summary}</p>
                <p className="about-panel-contribution">
                  <span>{t.about.contributionLabel}</span> {item.contribution}
                </p>
              </div>
            ))}
          </div>

          <p className="about-card-hint">{t.about.timelineHint}</p>
        </div>

        <div className="about-card about-edu-card">
          <h3 className="about-subhead">{t.about.educationHeading}</h3>

          <div className="about-edu-list">
            <div className="about-edu-item">
              <div className="about-edu-item-head">
                <strong>{t.about.adsTitle}</strong>
                <span className="about-edu-badge is-active font-mono">{t.about.adsBadge}</span>
              </div>
              <p>{t.about.adsInstitution}</p>
            </div>

            <div className="about-edu-item">
              <div className="about-edu-item-head">
                <strong>{t.about.techTitle}</strong>
                <span className="about-edu-badge font-mono">{t.about.techBadge}</span>
              </div>
              <p>{t.about.techInstitution}</p>
            </div>
          </div>

          <p className="about-edu-langs">
            <strong>{t.about.languagesLabel}</strong> {t.about.languagesDetail}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
