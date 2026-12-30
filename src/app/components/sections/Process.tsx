'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { getProcessSteps, type ProcessStepId } from '@/data/process';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';

const Process = () => {
  const { language, t } = useLanguage();
  const steps = getProcessSteps(language);
  const [activeId, setActiveId] = useState<ProcessStepId>('understand');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    0,
    steps.findIndex((step) => step.id === activeId)
  );
  const activeStep = steps[activeIndex] ?? steps[0];

  const selectIndex = (index: number) => {
    const target = steps[index];
    if (!target) return;
    setActiveId(target.id);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectIndex((index + 1) % steps.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectIndex((index - 1 + steps.length) % steps.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(steps.length - 1);
    }
  };

  return (
    <section className="list" id="processo">
      <h2>{t.process.title}</h2>
      <p className="process-lead">{t.process.subtitle}</p>

      <div className="process-steps" role="tablist" aria-label={t.process.tablistAria}>
        {steps.map((step, index) => {
          const isSelected = step.id === activeStep.id;
          return (
            <button
              key={step.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`process-tab-${step.id}`}
              aria-selected={isSelected}
              aria-controls={`process-panel-${step.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={cn('process-step', isSelected && 'is-active')}
              onClick={() => setActiveId(step.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="process-step-num font-mono">{step.number}</span>
              <span className="process-step-title">{step.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={activeStep.id}
        role="tabpanel"
        id={`process-panel-${activeStep.id}`}
        aria-labelledby={`process-tab-${activeStep.id}`}
        className="process-panel t-text"
      >
        <div className="process-panel-head">
          <span className="process-panel-badge font-mono">{activeStep.number}</span>
          <h3>{activeStep.title}</h3>
        </div>
        <p className="process-panel-summary">{activeStep.summary}</p>
        <ul className="process-panel-items">
          {activeStep.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="process-panel-practice">{activeStep.practice}</p>
      </div>
    </section>
  );
};

export default Process;
