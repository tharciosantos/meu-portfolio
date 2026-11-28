'use client';

import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '@/app/hooks/useLanguage';

const Process = () => {
  const { t } = useLanguage();
  const steps = t.process.steps;

  return (
    <Section
      id="processo"
      spacing="editorial"
      surface="default"
      className="border-b border-border-default"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader index="02" title={t.process.title} subtitle={t.process.subtitle} />

        <ol className="list-none border-t border-border-default lg:ml-[96px]">
          {steps.map((item, idx) => (
            <li
              key={item.step}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-5 gap-y-2 border-b border-border-default py-6 last:border-b-0 sm:grid-cols-[56px_minmax(0,280px)_minmax(0,1fr)] sm:gap-x-8"
            >
              <span aria-hidden="true" className="font-mono text-metadata text-text-secondary">
                0{idx + 1}
              </span>
              <h3 className="font-heading text-subsection text-text-primary">{item.step}</h3>
              <p className="col-span-2 max-w-[60ch] text-body text-text-secondary sm:col-span-1">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Process;
