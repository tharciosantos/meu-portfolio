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
        <p className="cta-eyebrow">{t.contact.eyebrow}</p>
        <h3>{t.contact.heading}</h3>
        <p>{t.contact.availability}</p>
        <div className="g">
          <button type="button" className="btn main" id="copy" onClick={handleCopy}>
            {buttonCopied ? t.contact.copied : t.contact.copyEmail}
          </button>
          <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            {t.contact.linkedin}
          </a>
          <a className="btn" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            {t.contact.github}
          </a>
          <a className="btn" href={RESUME_URL} download>
            {t.contact.resume}
          </a>
        </div>
        <p
          key={copyState}
          className={cn(
            'dim',
            copyState !== 'idle' && 't-text',
            copyState === 'copied' && 'cta-copied'
          )}
          id="mail"
          aria-live="polite"
        >
          {mailMessage}
        </p>
      </div>
      <Footer />
    </section>
  );
};

export default Contact;
