'use client';

import Image from 'next/image';
import { getExperiencias, type ExperienciaAnterior } from '@/data/experience';
import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '@/app/hooks/useLanguage';

/**
 * Linha da trajetória: período na coluna mono à esquerda, cargo e resumo à direita.
 * Sem caixas, apenas o divisor herdado da lista.
 */
function ExperienceEntry({ item }: { item: ExperienciaAnterior }) {
  return (
    <div className="grid grid-cols-1 gap-0.5 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[112px_1fr] sm:gap-5">
      <span className="font-mono text-metadata text-text-secondary sm:pt-0.5">{item.period}</span>

      <div className="min-w-0">
        <h4 className="font-heading text-body font-medium leading-snug text-balance text-text-primary">
          {item.role} · {item.org}
        </h4>
        <p className="mt-0.5 max-w-[60ch] text-metadata leading-relaxed text-text-secondary">
          {item.summary}
        </p>
      </div>
    </div>
  );
}

const About = () => {
  const { language, t } = useLanguage();
  const experiencias = getExperiencias(language);

  return (
    <Section
      id="sobre-mim"
      spacing="editorial"
      surface="default"
      className="border-b border-border-default"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader index="04" title={t.about.title} subtitle={t.about.subtitle} />

        {/* Composição:
            - Mobile/Tablet (<1024px): identificação com foto ao lado > formação e idiomas > narrativa > trajetória
            - Desktop (>=1024px): coluna esquerda com foto, disponibilidade, formação e idiomas; direita com narrativa e trajetória */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-14 lg:pl-[96px]">
          <div className="min-w-0">
            <div className="grid grid-cols-[96px_1fr] items-start gap-5 sm:grid-cols-[160px_1fr] lg:grid-cols-1 lg:gap-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-card border border-border-default bg-surface-subtle lg:max-w-[220px]">
                <Image
                  src="/images/profile.webp"
                  alt="Foto de Tharcio Santos"
                  fill
                  quality={75}
                  className="object-cover object-top"
                  sizes="(max-width: 639px) 96px, (max-width: 1023px) 160px, 220px"
                />
              </div>

              <div className="min-w-0">
                <h3 className="font-heading text-subsection leading-tight text-text-primary">
                  Tharcio Santos
                </h3>
                <p className="mt-1 text-body leading-snug text-text-primary">{t.about.role}</p>
                <p className="mt-0.5 font-mono text-metadata text-text-secondary">
                  {t.about.location}
                </p>
                <p className="mt-2 flex items-start gap-2 text-metadata leading-snug text-text-secondary">
                  <span
                    aria-hidden="true"
                    className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span className="min-w-0">{t.about.availability}</span>
                </p>
              </div>
            </div>

            {/* Formação e idiomas — fatos objetivos, sem rótulos extras */}
            <dl className="mt-5 divide-y divide-border-default border-t border-border-default">
              <div className="py-2.5">
                <dt className="text-body leading-snug text-text-primary">{t.about.course}</dt>
                <dd className="text-body leading-snug text-text-secondary">
                  {t.about.org} · {t.about.graduationDate}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                  {t.about.languagesLabel}
                </dt>
                <dd className="mt-1.5 grid grid-cols-2 gap-x-4">
                  <span className="min-w-0">
                    <span className="block text-body leading-snug text-text-primary">
                      {t.about.languagePortuguese}
                    </span>
                    <span className="block font-mono text-metadata text-text-secondary">
                      {t.about.languagePortugueseShort}
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-body leading-snug text-text-primary">
                      {t.about.languageEnglish}
                    </span>
                    <span className="block font-mono text-metadata text-text-secondary">
                      {t.about.languageEnglishShort}
                    </span>
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 divide-y divide-border-default border-t border-border-default pt-8 lg:border-t-0 lg:pt-0">
            {/* Narrativa */}
            <div className="max-w-[600px] space-y-4 pb-6">
              {t.about.bio.map((paragraph) => (
                <p key={paragraph} className="text-body leading-relaxed text-text-secondary">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Trajetória */}
            <div className="pt-6">
              <h3 className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.about.experienceLabel}
              </h3>
              <div className="mt-3 divide-y divide-border-default border-t border-border-default pt-1">
                {experiencias.map((item) => (
                  <ExperienceEntry key={`${item.role}-${item.org}`} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
