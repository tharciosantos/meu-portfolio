'use client';

import Image from 'next/image';
import {
  getCompetenciasAplicadas,
  getExperiencias,
  type ExperienciaAnterior,
} from '@/data/experience';
import Section from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '@/app/hooks/useLanguage';

/**
 * Linha da trajetória: período na coluna mono à esquerda, cargo e resumo à direita.
 * Sem caixas, apenas o divisor herdado da lista.
 */
function ExperienceEntry({ item }: { item: ExperienciaAnterior }) {
  return (
    <div className="grid grid-cols-1 gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[112px_1fr] sm:gap-5">
      <span className="font-mono text-metadata text-text-secondary sm:pt-0.5">{item.period}</span>

      <div className="min-w-0">
        <h4 className="font-heading text-body font-medium leading-snug text-balance text-text-primary">
          {item.role} · {item.org}
        </h4>
        <p className="mt-1 max-w-[60ch] text-metadata leading-relaxed text-text-secondary">
          {item.summary}
        </p>
      </div>
    </div>
  );
}

const About = () => {
  const { language, t } = useLanguage();
  const experiencias = getExperiencias(language);
  const competencias = getCompetenciasAplicadas(language);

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
            - Mobile/Tablet (<1024px): identificação com foto ao lado > narrativa > experiências > competências
            - Desktop (>=1024px): coluna esquerda curta com foto e fatos; direita com narrativa, trajetória e competências */}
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
              </div>
            </div>

            {/* Fatos objetivos — uma lista só, sem rótulos de grupo repetidos */}
            <dl className="mt-6 border-t border-border-default">
              <div className="grid grid-cols-[88px_1fr] items-baseline gap-x-3 border-b border-border-default py-2">
                <dt className="font-mono text-metadata text-text-secondary">{t.about.course}</dt>
                <dd className="min-w-0 text-body leading-snug text-text-primary">
                  <span className="block text-text-primary">{t.about.org}</span>
                  <span className="block font-mono text-metadata text-text-secondary">
                    {t.about.graduationLabel} · {t.about.graduationDate}
                  </span>
                </dd>
              </div>
              <div className="grid grid-cols-[88px_1fr] items-baseline gap-x-3 border-b border-border-default py-2">
                <dt className="font-mono text-metadata text-text-secondary">
                  <span className="sr-only">{`${t.about.languagesLabel}: `}</span>
                  {t.about.languagePortuguese}
                </dt>
                <dd className="min-w-0 text-body leading-snug text-text-primary">
                  {t.about.languagePortugueseLevel}
                </dd>
              </div>
              <div className="grid grid-cols-[88px_1fr] items-baseline gap-x-3 border-b border-border-default py-2">
                <dt className="font-mono text-metadata text-text-secondary">
                  {t.about.languageEnglish}
                </dt>
                <dd className="min-w-0 text-body leading-snug text-text-secondary">
                  {t.about.languageEnglishLevel}
                </dd>
              </div>
              <div className="grid grid-cols-[88px_1fr] items-baseline gap-x-3 py-2">
                <dt className="font-mono text-metadata text-text-secondary">
                  {t.about.availabilityLabel}
                </dt>
                <dd className="flex min-w-0 items-start gap-2 text-body leading-snug text-text-secondary">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span className="min-w-0">{t.about.availability}</span>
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
            <div className="py-6">
              <h3 className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.about.experienceLabel}
              </h3>
              <div className="mt-3 divide-y divide-border-default border-t border-border-default pt-1">
                {experiencias.map((item) => (
                  <ExperienceEntry key={`${item.role}-${item.org}`} item={item} />
                ))}
              </div>
            </div>

            {/* Competências em grade, título e detalhe no mesmo ritmo tipográfico */}
            <div className="pt-6">
              <h3 className="font-mono text-metadata uppercase tracking-wider text-text-secondary">
                {t.about.competencyLabel}
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-border-default pt-3 sm:grid-cols-2">
                {competencias.map((item) => (
                  <li key={item.title} className="min-w-0">
                    <h4 className="font-heading text-body font-medium leading-snug text-balance text-text-primary">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-metadata leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
