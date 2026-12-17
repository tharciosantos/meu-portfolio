'use client';

import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { Pill } from '../ui/Pill';
import { CopyEmailButton } from '../ui/CopyEmailButton';
import { ArrowRightIcon, MailIcon } from '../ui/Icons';
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '@/data/constants';
import { buttonVariants } from '../ui/Button';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/app/hooks/useLanguage';

const externalLinkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

const channelLinkClass =
  'group inline-flex min-h-11 items-center gap-1 font-mono text-metadata font-medium text-accent transition-colors duration-150 hover:text-accent-hover';

/**
 * Célula de canal: rótulo, valor e ação empilhados.
 *
 * Sem divisor vertical no meio: cada célula tem um único item, então largura total com ação
 * à direita deixaria espaço morto. O divisor entre colunas tratado no `li` do grid
 * (borda esquerda nos itens pares / borda superior na segunda fileira em `sm`).
 */
function ChannelCell({
  label,
  value,
  action,
}: {
  label: string;
  value: React.ReactNode;
  action: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col items-start justify-center gap-1.5">
      <span className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
        {label}
      </span>
      <span className="min-w-0 truncate font-mono text-body font-medium text-text-primary">
        {value}
      </span>
      <div className="flex min-w-0 flex-wrap items-center gap-2">{action}</div>
    </div>
  );
}

/**
 * Bordas do grid de canais por breakpoint (3 canais, alinhável em arquivos):
 * - base (1 coluna): borda inferior em cada item
 * - `sm` (2 colunas): item par ganha borda esquerda; 2ª fileira ganha borda superior
 * - `lg` (3 colunas, 1 fileira): itens 2 e 3 ganham borda esquerda e a superior some
 */
const channelCellBorders =
  'min-w-0 border-b border-border-default last:border-b-0 sm:px-5 sm:first:pl-0 sm:border-b-0 sm:last:pr-0 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(n+3)]:border-t lg:[&:nth-child(n+2)]:border-l lg:[&:nth-child(n+3)]:border-t-0';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <Section id="contato" spacing="editorial" surface="muted">
      <div className="mx-auto max-w-container">
        <SectionHeader index="05" title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="lg:pl-[96px]">
          {/* Disponibilidade — uma linha no desktop: status à esquerda, modalidades à direita */}
          <div className="flex flex-col gap-3 border-y border-border-default py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="inline-flex shrink-0 items-center gap-2 font-mono text-metadata uppercase tracking-wider text-text-primary">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {t.contact.available}
            </span>
            <ul className="flex flex-wrap items-center gap-2">
              <li>
                <Pill>{t.contact.onsite}</Pill>
              </li>
              <li>
                <Pill>{t.contact.remote}</Pill>
              </li>
              <li>
                <Pill>{t.contact.hybrid}</Pill>
              </li>
              <li>
                <Pill>{t.contact.immediateStart}</Pill>
              </li>
            </ul>
          </div>

          {/* E-mail — canal principal em faixa própria: destaque, endereço clicável e as duas ações */}
          <div className="border-b border-border-default py-4 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-x-4">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.contact.email}
              </span>
              <a
                href={`mailto:${EMAIL}`}
                className="min-w-0 break-all font-mono text-body font-medium text-text-primary transition-colors duration-150 hover:text-accent"
              >
                {EMAIL}
              </a>
            </div>
            <div className="mt-2 flex shrink-0 flex-wrap items-center gap-2 sm:mt-0 sm:justify-end">
              <CopyEmailButton />
              <a
                href={`mailto:${EMAIL}`}
                aria-label={`${t.contact.open} ${t.contact.email}`}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'sm' }),
                  'group min-h-11 sm:min-h-0'
                )}
              >
                <MailIcon
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span>{t.contact.open}</span>
              </a>
            </div>
          </div>

          {/* Demais canais — 1 coluna no mobile, 2 em `sm`, 3 em `lg`, com divisores nas colunas */}
          <ul className="grid grid-cols-1 border-b border-border-default sm:grid-cols-2 lg:grid-cols-3">
            <li className={cn(channelCellBorders, 'py-3 sm:py-5')}>
              <ChannelCell
                label="WhatsApp"
                value={WHATSAPP_DISPLAY}
                action={
                  <a
                    href={WHATSAPP_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.whatsappAria}
                    className={channelLinkClass}
                  >
                    <span>{t.contact.whatsappAction}</span>
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                }
              />
            </li>

            <li className={cn(channelCellBorders, 'py-3 sm:py-5')}>
              <ChannelCell
                label="LinkedIn"
                value={t.contact.linkedinHandle}
                action={
                  <a
                    href={LINKEDIN_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.linkedinAria}
                    className={channelLinkClass}
                  >
                    <span>{t.contact.linkedinAction}</span>
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                }
              />
            </li>

            <li className={cn(channelCellBorders, 'py-3 sm:py-5')}>
              <ChannelCell
                label="GitHub"
                value={t.contact.githubHandle}
                action={
                  <a
                    href={GITHUB_URL}
                    {...externalLinkProps}
                    aria-label={t.contact.githubAria}
                    className={channelLinkClass}
                  >
                    <span>{t.contact.githubAction}</span>
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                }
              />
            </li>
          </ul>

          {/* Currículo — linha própria em largura total */}
          <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
              {t.contact.resume}
            </span>
            <span className="min-w-0 truncate font-mono text-body font-medium text-text-primary">
              {t.contact.resumePdf}
            </span>
            <a
              href={RESUME_URL}
              {...externalLinkProps}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'group min-h-11 sm:ml-auto sm:min-h-0'
              )}
            >
              <span>{t.contact.open}</span>
              <ArrowRightIcon
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
