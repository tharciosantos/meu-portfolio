'use client';

import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { Pill } from '../ui/Pill';
import { buttonVariants } from '../ui/Button';
import { EMAIL, redesSociais, RESUME_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/data/constants';
import { CopyEmailButton } from '../ui/CopyEmailButton';
import { ArrowRightIcon, MailIcon } from '../ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';

/**
 * Célula de canal: rótulo mono e valor na primeira coluna, ação ancorada à direita.
 * `min-h-14` iguala as duas linhas da grade 2x2, para que os divisores
 * horizontais se alinhem entre as colunas.
 */
function ChannelCell({
  label,
  action,
  copy,
  children,
}: {
  label: string;
  action: React.ReactNode;
  copy?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-3 sm:px-6 sm:first:pl-0 sm:last:pr-0">
      <div className="min-w-0">
        <span className="block font-mono text-metadata uppercase tracking-wider text-text-secondary">
          {label}
        </span>
        <span className="mt-0.5 flex min-w-0 items-center gap-2">
          <span className="min-w-0 truncate text-body font-medium text-text-primary">
            {children}
          </span>
          {copy}
        </span>
      </div>
      <div className="flex shrink-0 items-center justify-end">{action}</div>
    </div>
  );
}

const externalLinkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

const Contact = () => {
  const { t } = useLanguage();

  const actionClass =
    'group inline-flex min-h-11 items-center gap-1 font-mono text-metadata font-medium text-accent transition-colors duration-150 hover:text-accent-hover';

  return (
    <Section id="contato" spacing="editorial" surface="muted">
      <div className="mx-auto max-w-container">
        <SectionHeader index="05" title={t.contact.title} />

        <div className="lg:pl-[96px]">
          {/* Status profissional — faixa única, sem card */}
          <div className="flex flex-col gap-2 border-y border-border-default py-4 sm:flex-row sm:items-center sm:gap-4">
            <span className="inline-flex shrink-0 items-center gap-2 font-mono text-metadata uppercase tracking-wider text-text-primary">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {t.contact.available}
            </span>
            <p className="min-w-0 text-body leading-snug text-text-secondary">
              {t.contact.interest}
            </p>
            <ul className="flex shrink-0 flex-wrap items-center gap-1.5 sm:ml-auto">
              <li>
                <Pill>{t.contact.immediateStart}</Pill>
              </li>
              <li>
                <Pill>{t.contact.clt}</Pill>
              </li>
            </ul>
          </div>

          {/* Canais em grade 2x2 — compacta a seção para uma tela curta */}
          <ul className="grid grid-cols-1 divide-y divide-border-default border-b border-border-default sm:grid-cols-2 sm:divide-x">
            {/* WhatsApp — único canal com CTA preenchido */}
            <li className="min-w-0">
              <ChannelCell
                label="WhatsApp"
                action={
                  <a
                    href={WHATSAPP_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.whatsappAria}
                    className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-control bg-btn-primary px-3 font-mono text-metadata font-medium text-btn-primary-fg transition-colors duration-150 hover:bg-btn-primary-hover"
                  >
                    <span>{t.contact.whatsappCta}</span>
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                }
              >
                <span className="font-mono">{WHATSAPP_DISPLAY}</span>
              </ChannelCell>
            </li>

            {/* E-mail */}
            <li className="min-w-0">
              <ChannelCell
                label={t.contact.email}
                copy={<CopyEmailButton />}
                action={
                  <a
                    href={`mailto:${EMAIL}`}
                    aria-label={`${t.contact.open} ${t.contact.email}`}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    <MailIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.open}</span>
                  </a>
                }
              >
                <span className="font-mono">{EMAIL}</span>
              </ChannelCell>
            </li>

            {/* Redes */}
            {redesSociais.map((link) => (
              <li key={link.label} className="min-w-0">
                <ChannelCell
                  label={link.label}
                  action={
                    <a
                      href={link.href}
                      {...externalLinkProps}
                      aria-label={`${link.label} de Tharcio Santos`}
                      className={actionClass}
                    >
                      <span className="hidden sm:inline">
                        {link.label === 'LinkedIn'
                          ? t.contact.linkedinAction
                          : t.contact.githubAction}
                      </span>
                      <ArrowRightIcon
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  }
                >
                  <span className="font-mono">
                    {link.label === 'LinkedIn' ? t.contact.linkedinHandle : t.contact.githubHandle}
                  </span>
                </ChannelCell>
              </li>
            ))}

            {/* Currículo */}
            <li className="min-w-0">
              <ChannelCell
                label={t.contact.resume}
                action={
                  <a
                    href={RESUME_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.resume}
                    className={actionClass}
                  >
                    <span className="hidden sm:inline">{t.contact.open}</span>
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                }
              >
                <span className="font-mono">{t.contact.resumePdf}</span>
              </ChannelCell>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
