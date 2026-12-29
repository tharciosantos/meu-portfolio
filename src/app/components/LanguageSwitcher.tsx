'use client';

import { useSyncExternalStore } from 'react';
import { useLanguage } from '@/app/hooks/useLanguage';
import { getDictionary, type Language } from '@/data/i18n';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export const LanguageSwitcher = () => {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const { language, setLanguage } = useLanguage();
  const activeLanguage: Language = mounted ? language : 'pt';
  const dictionary = getDictionary(activeLanguage);

  const toggleLanguage = () => {
    setLanguage(activeLanguage === 'pt' ? 'en' : 'pt');
  };

  return (
    <button
      id="lang"
      type="button"
      className="btn"
      lang={dictionary.nav.switchLangAttr}
      aria-label={dictionary.nav.switchLangAria}
      onClick={toggleLanguage}
    >
      {dictionary.nav.switchLangLabel}
    </button>
  );
};
