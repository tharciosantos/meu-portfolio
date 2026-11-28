'use client';

import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { Pill } from '../ui/Pill';
import { EMAIL, redesSociais, RESUME_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/data/constants';
import { CopyEmailButton } from '../ui/CopyEmailButton';
import { ArrowRightIcon } from '../ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';

/**
 * Célula de canal de contato: rótulo mono e ação na primeira linha, valor abaixo.
 * Sem cards — os divisores da grade 2x2 fazem o papel da trajetória no Sobre.
 */
function ChannelCell({
  label,
  action,
  children,
}: {
  label: string;
  action: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 py-4 sm:px-6 sm:first:pl-0 sm:last:pr-0">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
          {label}
        </span>
        {action}
      </div>
      <div className="min-w-0">{children}</div>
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
          <ul className="grid grid-cols-1 divide-y divide-border-default border-b border-border-default sm:grid-cols-2">
            {/* WhatsApp — único canal com CTA preenchido */}
            <li className="min-w-0">
              <ChannelCell
                label="WhatsApp"
                action={
                  <a
                    href={WHATSAPP_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.whatsappAria}
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-control bg-btn-primary px-3 font-mono text-metadata font-medium text-btn-primary-fg transition-colors duration-150 hover:bg-btn-primary-hover"
                  >
                    <span>{t.contact.whatsappCta}</span>
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                }
              >
                <span className="block font-mono text-body font-medium text-text-primary">
                  {WHATSAPP_DISPLAY}
                </span>
                <span className="block font-mono text-metadata text-text-secondary">
                  {t.contact.whatsappNote.replace(/\s*·$/, '')}
                </span>
              </ChannelCell>
            </li>

            {/* E-mail */}
            <li className="min-w-0">
              <ChannelCell
                label={t.contact.email}
                action={
                  <span className="flex shrink-0 items-center gap-1">
                    <a
                      href={`mailto:${EMAIL}`}
                      className={actionClass}
                      aria-label={`${t.contact.open} ${t.contact.email}`}
                    >
                      <span>{t.contact.open}</span>
                      <ArrowRightIcon
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <CopyEmailButton />
                  </span>
                }
              >
                <span className="block break-all font-mono text-body font-medium text-text-primary">
                  {EMAIL}
                </span>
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
                      <ArrowRightIcon
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  }
                >
                  <span className="block text-body leading-snug text-text-secondary">
                    {link.label === 'LinkedIn' ? t.contact.linkedinAction : t.contact.githubAction}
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
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                }
              >
                <span className="block text-body leading-snug text-text-secondary">
                  {t.contact.resumeDesc}
                </span>
              </ChannelCell>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
