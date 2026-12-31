'use client';

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { useTabs } from '@/app/hooks/useTabs';
import { getProcessSteps } from '@/data/process';
import { useLanguage } from '@/app/hooks/useLanguage';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const NAV_KEYS = new Set(['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End']);

const Process = () => {
  const { language, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const steps = getProcessSteps(language);
  const { activeId, setActiveId, tabProps, panelProps } = useTabs('process', steps, 'understand');

  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const element = sectionRef.current;
    let observer: IntersectionObserver | null = null;

    if (element && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setInView(entry.isIntersecting);
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(element);
    }

    const handleVisibilityChange = () => {
      setPageVisible(document.visibilityState !== 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const isAutoEnabled = autoPlay && !reducedMotion;
  const isRunning = isAutoEnabled && inView && pageVisible && !isHovered && !isFocused;

  useEffect(() => {
    const el = progressRef.current;
    if (!isAutoEnabled || !el) return;

    const handleEnd = () => {
      const currentIndex = steps.findIndex((step) => step.id === activeId);
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % steps.length;
      setActiveId(steps[nextIndex].id);
    };

    el.addEventListener('animationend', handleEnd);
    return () => {
      el.removeEventListener('animationend', handleEnd);
    };
  }, [activeId, isAutoEnabled, steps, setActiveId]);

  const handleBlurInside = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="list"
      id="processo"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="process-header">
        <div>
          <h2>{t.process.title}</h2>
          <p className="process-lead">{t.process.subtitle}</p>
        </div>

        <div className="process-controls">
          <div
            className="process-tabs"
            role="tablist"
            aria-label={t.process.tablistAria}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlurInside}
          >
            {steps.map((step, index) => {
              const isSelected = step.id === activeId;
              const props = tabProps(step.id, index);
              return (
                <button
                  key={step.id}
                  {...props}
                  className={cn('process-tab', isSelected && 'is-active')}
                  onClick={() => {
                    setAutoPlay(false);
                    props.onClick();
                  }}
                  onKeyDown={(event: KeyboardEvent<HTMLButtonElement>) => {
                    if (NAV_KEYS.has(event.key)) {
                      setAutoPlay(false);
                    }
                    props.onKeyDown(event);
                  }}
                >
                  <span className="font-mono">{step.number}</span> {step.shortTitle}
                  {isSelected && isAutoEnabled && (
                    <span
                      ref={progressRef}
                      key={step.id}
                      className="process-tab-progress"
                      data-state={isRunning ? 'running' : 'paused'}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {!reducedMotion && (
            <button
              type="button"
              className="process-autoplay-btn"
              aria-pressed={autoPlay}
              aria-label={autoPlay ? t.process.pauseAutoAria : t.process.playAutoAria}
              title={autoPlay ? t.process.pauseAutoAria : t.process.playAutoAria}
              onClick={() => setAutoPlay((current) => !current)}
            >
              <span aria-hidden="true">{autoPlay ? '❚❚' : '▶'}</span>
            </button>
          )}
        </div>
      </div>

      {steps.map((step) => (
        <div
          key={step.id}
          {...panelProps(step.id)}
          className="process-panel t-text"
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlurInside}
        >
          <div className="process-panel-head">
            <span className="process-panel-badge font-mono">{step.number}</span>
            <h3>{step.title}</h3>
          </div>

          <div className="process-flow">
            <div className="process-box">
              <span className="process-box-label">{t.process.questionLabel}</span>
              <p className="process-box-question">{step.summary}</p>
            </div>

            <span className="process-arrow font-mono" aria-hidden="true">
              →
            </span>

            <div className="process-box">
              <span className="process-box-label">{t.process.decisionLabel}</span>
              <p className="process-box-text">{step.practice}</p>
            </div>

            <span className="process-arrow font-mono" aria-hidden="true">
              →
            </span>

            <div className="process-box is-proof">
              <span className="process-box-label is-accent">
                {t.process.proofLabel} · {step.projectName}
              </span>
              <ul className="process-evidence font-mono">
                {step.evidence.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <Link href={step.projectHref} className="process-case-link">
                {t.process.viewCasePrefix}
                {step.projectName} →
              </Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Process;
