'use client';

import { useState } from 'react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/data/constants';
import { useLanguage } from '@/app/hooks/useLanguage';
import Footer from '../Footer';

type CopyState = 'idle' | 'copied' | 'fallback';

const Contact = () => {
  const { t } = useLanguage();
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState('copied');
    } catch {
      setCopyState('fallback');
    }
  };

  const mailMessage =
    copyState === 'copied'
      ? t.contact.emailCopied
      : copyState === 'fallback'
        ? `${t.contact.copyFallback}${EMAIL}`
        : EMAIL;

  return (
    <section className="list" id="contato">
      <h2>{t.contact.title}</h2>
      <div className="cta">
        <h3>{t.contact.heading}</h3>
        <p>{t.contact.availability}</p>
        <div className="g">
          <button type="button" className="btn main" id="copy" onClick={handleCopy}>
            {t.contact.copyEmail}
          </button>
          <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            {t.contact.linkedin}
          </a>
          <a className="btn" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            {t.contact.github}
          </a>
        </div>
        <p className="dim" id="mail" aria-live="polite">
          {mailMessage}
        </p>
      </div>
      <Footer />
    </section>
  );
};

export default Contact;
