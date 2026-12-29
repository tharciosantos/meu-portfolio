import type { Language } from './i18n/types';

export type ExperienciaAnterior = {
  period: string;
  role: string;
  org: string;
  summary: string;
};

export const experienciasAnteriores: ExperienciaAnterior[] = [
  {
    period: '2022',
    role: 'Auxiliar Mecânico',
    org: 'Komaq',
    summary: 'Manutenção de cilindros hidráulicos.',
  },
  {
    period: '2023',
    role: 'Auxiliar Administrativo',
    org: 'EPOS',
    summary: 'Ordens de serviço e controle de máquina parada.',
  },
  {
    period: '2024 · hoje',
    role: 'Suporte e Manutenção de TI',
    org: 'Autônomo',
    summary: 'Diagnóstico de hardware, software e redes.',
  },
];

export const experienciasAnterioresEn: ExperienciaAnterior[] = [
  {
    period: '2022',
    role: 'Mechanic assistant',
    org: 'Komaq',
    summary: 'Hydraulic cylinder maintenance.',
  },
  {
    period: '2023',
    role: 'Administrative assistant',
    org: 'EPOS',
    summary: 'Work orders and machine downtime tracking.',
  },
  {
    period: '2024 · present',
    role: 'IT support and maintenance',
    org: 'Self-employed',
    summary: 'Hardware, software and network troubleshooting.',
  },
];

export function getExperiencias(language: Language): ExperienciaAnterior[] {
  return language === 'en' ? experienciasAnterioresEn : experienciasAnteriores;
}
