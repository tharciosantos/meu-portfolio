'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/data/constants';
import { useLanguage } from '@/app/hooks/useLanguage';
import { cn } from '@/lib/utils';
import Footer from '../Footer';

type CopyState = 'idle' | 'copied' | 'fallback';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => {
    mediaQuery.removeEventListener('change', callback);
  };
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const Contact = () => {
  const { t } = useLanguage();
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [buttonCopied, setButtonCopied] = useState(false);
  const [revealed, setRevealed] = useState(reducedMotion);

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
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [reducedMotion]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse' || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    ctaRef.current.style.setProperty('--cx', `${event.clientX - rect.left}px`);
    ctaRef.current.style.setProperty('--cy', `${event.clientY - rect.top}px`);
    ctaRef.current.setAttribute('data-glow', 'true');
  };

  const handlePointerLeave = () => {
    if (!ctaRef.current) return;
    ctaRef.current.removeAttribute('data-glow');
  };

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

  return (
    <section className="list" id="contato">
      <h2>{t.contact.title}</h2>
      <div
        ref={ctaRef}
        className={cn('cta', showWait && 'wait')}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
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
