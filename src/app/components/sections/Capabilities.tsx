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

        <div className="border-t border-border-default lg:ml-[96px]">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-x-8 gap-y-4 border-b border-border-default py-7 last:border-b-0 md:grid-cols-[56px_minmax(0,260px)_minmax(0,1fr)] md:items-baseline"
            >
              <span aria-hidden="true" className="font-mono text-metadata text-text-secondary">
                0{idx + 1}
              </span>

              <h3 className="font-heading text-subsection text-text-primary">{item.title}</h3>

              <div className="min-w-0">
                <p className="max-w-[60ch] text-body text-text-secondary">{item.description}</p>

                <ul
                  className="mt-3 flex flex-wrap gap-1.5"
                  aria-label={t.capabilities.ariaTech.replace('{title}', item.title)}
                >
                  {item.technologies.map((technology) => (
                    <li key={technology} className="max-w-full">
                      <Pill>{technology}</Pill>
                    </li>
                  ))}
                </ul>

                {item.usedIn.length > 0 && (
                  <p className="mt-3 font-mono text-metadata text-text-secondary">
                    <span className="text-text-primary">{t.capabilities.projectsLabel}</span>{' '}
                    {item.usedIn.join(' · ')}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Capabilities;
