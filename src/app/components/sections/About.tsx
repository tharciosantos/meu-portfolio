'use client';

import Image from 'next/image';
import { getExperiencias } from '@/data/experience';
import { useLanguage } from '@/app/hooks/useLanguage';

type AboutProps = {
  photoUrl?: string | null;
};

const About = ({ photoUrl = '/images/profile.webp' }: AboutProps) => {
  const { language, t } = useLanguage();
  const experiences = getExperiencias(language);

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
          <p className="lead">{t.about.lead}</p>
        </div>
      </div>

      <ol className="a-line">
        {experiences.map((item) => (
          <li key={`${item.period}-${item.org}`}>
            <small>{item.period}</small>
            <b>{item.role}</b>
            <span>{item.org}</span>
            <p>{item.summary}</p>
          </li>
        ))}
      </ol>

      <div className="box">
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
