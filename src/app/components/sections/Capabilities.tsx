'use client';

import { getCapabilities } from '@/data/capabilities';
import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { Pill } from '../ui/Pill';
import { useLanguage } from '@/app/hooks/useLanguage';

const Capabilities = () => {
  const { language, t } = useLanguage();
  const items = getCapabilities(language);

  return (
    <Section
      id="habilidades"
      spacing="editorial"
      surface="muted"
      className="border-b border-border-default"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader index="03" title={t.capabilities.title} subtitle={t.capabilities.subtitle} />

        <div className="grid grid-cols-1 divide-y divide-border-default border-y border-border-default sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:ml-[96px] lg:grid-cols-4">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="flex min-w-0 flex-col py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0"
            >
              <span aria-hidden="true" className="font-mono text-metadata text-text-secondary">
                0{idx + 1}
              </span>

              <h3 className="mt-2 font-heading text-subsection text-text-primary">{item.title}</h3>

              <p className="mt-2 text-body-sm text-text-secondary">{item.description}</p>

              <ul
                className="mt-3 flex flex-wrap gap-1"
                aria-label={t.capabilities.ariaTech.replace('{title}', item.title)}
              >
                {item.technologies.map((technology) => (
                  <li key={technology} className="max-w-full">
                    <Pill>{technology}</Pill>
                  </li>
                ))}
              </ul>

              {item.usedIn.length > 0 && (
                <p className="mt-auto pt-3 font-mono text-metadata text-text-secondary">
                  <span className="text-text-primary">{t.capabilities.projectsLabel}</span>{' '}
                  {item.usedIn.map((projectName, projectIdx) => (
                    <span key={projectName}>
                      <span className="whitespace-nowrap">
                        {projectName}
                        {projectIdx < item.usedIn.length - 1 ? ',' : ''}
                      </span>
                      {projectIdx < item.usedIn.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Capabilities;
