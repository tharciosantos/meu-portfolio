'use client';

import { useEffect, useRef, useState } from 'react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '@/data/constants';
import { useLanguage } from '@/app/hooks/useLanguage';
import { useReducedMotion } from '@/app/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import Footer from '../Footer';

type CopyState = 'idle' | 'copied' | 'fallback';

const Contact = () => {
  const { t } = useLanguage();
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [buttonCopied, setButtonCopied] = useState(false);
  const [revealed, setRevealed] = useState(reducedMotion);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const element = ctaRef.current;
    if (!element || reducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) {
          setRevealed(true);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(element);

    const handleVisibilityChange = () => {
      setPageVisible(document.visibilityState !== 'hidden');
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [reducedMotion]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState('copied');
      setButtonCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setButtonCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      setCopyState('fallback');
      setButtonCopied(false);
    }
  };

  const mailMessage =
    copyState === 'copied'
      ? t.contact.emailCopied
      : copyState === 'fallback'
        ? `${t.contact.copyFallback}${EMAIL}`
        : EMAIL;

  const showWait = !reducedMotion && !revealed;
  const ambientState = !reducedMotion && inView && pageVisible ? 'running' : 'paused';

  return (
    <section className="list" id="contato">
      <h2>{t.contact.title}</h2>
      <div ref={ctaRef} className={cn('cta', showWait && 'wait')} data-ambient={ambientState}>
        <div className="cta-inner">
          <p className="cta-eyebrow cta-stagger">{t.contact.eyebrow}</p>
          <h3 className="cta-stagger">{t.contact.heading}</h3>
          <p className="cta-availability cta-stagger">{t.contact.availability}</p>
          <div className="cta-email-row cta-stagger">
            <button
              type="button"
              className={cn('btn main', buttonCopied && 'is-copied')}
              id="copy"
              onClick={handleCopy}
            >
              {buttonCopied ? t.contact.copied : t.contact.copyEmail}
            </button>
            <p
              key={copyState}
              className={cn(
                'cta-mail font-mono',
                copyState !== 'idle' && 't-text',
                copyState === 'copied' && 'cta-copied'
              )}
              id="mail"
              aria-live="polite"
            >
              {mailMessage}
            </p>
          </div>
          <div className="cta-links cta-stagger">
            <a className="cta-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              {t.contact.linkedin}{' '}
              <span className="cta-arrow cta-arrow-diag" aria-hidden="true">
                ↗
              </span>
            </a>
            <a className="cta-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              {t.contact.github}{' '}
              <span className="cta-arrow cta-arrow-diag" aria-hidden="true">
                ↗
              </span>
            </a>
            <a className="cta-link" href={RESUME_URL} download>
              {t.contact.resume}{' '}
              <span className="cta-arrow cta-arrow-down" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default Contact;
