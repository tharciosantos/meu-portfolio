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

        <ol className="list-none grid grid-cols-1 divide-y divide-border-default border-y border-border-default sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:ml-[96px] lg:grid-cols-4">
          {steps.map((item, idx) => (
            <li key={item.step} className="py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <span aria-hidden="true" className="font-mono text-metadata text-text-secondary">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-heading text-body font-medium text-text-primary">
                {item.step}
              </h3>
              <p className="mt-1.5 text-metadata leading-relaxed text-text-secondary">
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
