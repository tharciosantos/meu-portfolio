'use client';

import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { Pill } from '../ui/Pill';
import { EMAIL, redesSociais, RESUME_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/data/constants';
import { CopyEmailButton } from '../ui/CopyEmailButton';
import { ArrowRightIcon } from '../ui/Icons';
import { useLanguage } from '@/app/hooks/useLanguage';

/**
 * Linha de canal de contato: rótulo mono + conteúdo à esquerda, ação à direita.
 * Sem cards — o divisor de 1px faz o mesmo papel da trajetória no Sobre.
 */
function ChannelRow({
  label,
  children,
  action,
}: {
  label: string;
  children: React.ReactNode;
  action: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-x-6 gap-y-2 py-4 sm:grid-cols-[136px_minmax(0,1fr)_auto] sm:gap-y-0">
      <span className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
        {label}
      </span>
      <div className="min-w-0">{children}</div>
      <div className="flex shrink-0 items-center justify-start sm:justify-end">{action}</div>
    </div>
  );
}

const externalLinkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

const Contact = () => {
  const { t } = useLanguage();

  const featuredAction =
    'group inline-flex min-h-11 items-center gap-1.5 font-mono text-metadata font-medium text-accent transition-colors duration-150 hover:text-accent-hover';

  return (
    <Section id="contato" spacing="editorial" surface="muted">
      <div className="mx-auto max-w-container">
        <SectionHeader index="05" title={t.contact.title} subtitle={t.contact.subtitle} />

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

          {/* Canais em linhas abertas */}
          <ul className="divide-y divide-border-default border-b border-border-default">
            {/* WhatsApp — único canal com CTA preenchido */}
            <li>
              <ChannelRow
                label="WhatsApp"
                action={
                  <a
                    href={WHATSAPP_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.whatsappAria}
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-control bg-btn-primary px-4 font-mono text-metadata font-medium text-btn-primary-fg transition-colors duration-150 hover:bg-btn-primary-hover"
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
              </ChannelRow>
            </li>

            {/* E-mail */}
            <li>
              <ChannelRow
                label={t.contact.email}
                action={
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${EMAIL}`}
                      className={featuredAction}
                      aria-label={`${t.contact.open} ${t.contact.email}`}
                    >
                      <span>{t.contact.open}</span>
                      <ArrowRightIcon
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <CopyEmailButton />
                  </div>
                }
              >
                <span className="block break-all font-mono text-body font-medium text-text-primary">
                  {EMAIL}
                </span>
              </ChannelRow>
            </li>

            {/* Redes */}
            {redesSociais.map((link) => (
              <li key={link.label}>
                <ChannelRow
                  label={link.label}
                  action={
                    <a
                      href={link.href}
                      {...externalLinkProps}
                      aria-label={`${link.label} de Tharcio Santos`}
                      className={featuredAction}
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
                  <span className="block text-body leading-snug text-text-secondary">
                    {link.label === 'LinkedIn'
                      ? t.contact.linkedinDescription
                      : t.contact.githubDescription}
                  </span>
                </ChannelRow>
              </li>
            ))}

            {/* Currículo */}
            <li>
              <ChannelRow
                label={t.contact.resume}
                action={
                  <a
                    href={RESUME_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.resume}
                    className={featuredAction}
                  >
                    <span className="hidden sm:inline">{t.contact.open}</span>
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
              </ChannelRow>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
