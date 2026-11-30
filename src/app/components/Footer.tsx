'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GITHUB_URL, LINKEDIN_URL, navLinks } from '@/data/constants';
import { cn, resolveNavHref } from '@/lib/utils';
import { GithubIcon, LinkedinIcon } from './ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';

const socialLinkClass =
  'inline-flex min-h-11 items-center gap-1.5 font-mono text-metadata text-text-secondary transition-colors duration-150 hover:text-accent [&>svg]:h-3.5 [&>svg]:w-3.5';

const metaClass = 'font-mono text-metadata text-text-secondary';

const Footer = () => {
  const { t } = useLanguage();
  const pathname = usePathname();

  // O footer é uma saída, não um segundo menu: apenas Contato é repetido da navbar.
  const contactLink = navLinks.find((link) => link.cta === true);

  return (
    <footer className="border-t border-border-default bg-page py-12" role="contentinfo">
      <div className="mx-auto flex max-w-container flex-col gap-8 px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <p className="whitespace-nowrap font-heading text-body font-medium text-text-primary">
              {t.footer.name}
            </p>
            <p className={cn('mt-0.5', metaClass)}>{t.footer.role}</p>
            <p className="mt-3 text-metadata leading-relaxed text-text-secondary">
              {t.footer.taglineSub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 lg:-my-1 lg:justify-end">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={socialLinkClass}
            >
              <GithubIcon aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={socialLinkClass}
            >
              <LinkedinIcon aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            {contactLink && (
              <Link
                href={resolveNavHref(contactLink.href, pathname)}
                className="inline-flex min-h-11 items-center font-mono text-metadata text-accent transition-colors duration-150 hover:text-accent-hover hover:underline"
              >
                {t.nav.links[contactLink.href] ?? contactLink.label}
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border-default pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:justify-between">
          <p className={cn(metaClass, 'whitespace-nowrap')}>
            © {new Date().getFullYear()} {t.footer.name}
          </p>
          <p className={cn(metaClass, 'flex flex-wrap items-center gap-x-2 gap-y-0.5')}>
            <span className="whitespace-nowrap">
              {t.footer.residence} · {t.footer.location}
            </span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{t.footer.builtWith}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
