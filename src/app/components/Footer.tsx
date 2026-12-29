'use client';

import { useLanguage } from '@/app/hooks/useLanguage';

const Footer = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      © <span id="year">{year}</span> {t.footer.text}
    </footer>
  );
};

export default Footer;
