'use client';

import { useTabs } from '@/app/hooks/useTabs';
import { getProcessSteps } from '@/data/process';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

const Process = () => {
  const { language, t } = useLanguage();
  const steps = getProcessSteps(language);
  const { activeId, tabProps, panelProps } = useTabs('process', steps, 'understand');

  return (
    <section className="list" id="processo">
      <h2>{t.process.title}</h2>
      <p className="process-lead">{t.process.subtitle}</p>

      <div className="process-steps" role="tablist" aria-label={t.process.tablistAria}>
        {steps.map((step, index) => {
          const isSelected = step.id === activeId;
          return (
            <button
              key={step.id}
              {...tabProps(step.id, index)}
              className={cn('process-step', isSelected && 'is-active')}
            >
              <span className="process-step-num font-mono">{step.number}</span>
              <span className="process-step-title">{step.title}</span>
            </button>
          );
        })}
      </div>

      {steps.map((step) => (
        <div key={step.id} {...panelProps(step.id)} className="process-panel t-text">
          <div className="process-panel-head">
            <span className="process-panel-badge font-mono">{step.number}</span>
            <h3>{step.title}</h3>
          </div>
          <p className="process-panel-summary">{step.summary}</p>

          <p className="process-panel-practice">{step.practice}</p>
        </div>
      ))}
    </section>
  );
};

export default Process;
