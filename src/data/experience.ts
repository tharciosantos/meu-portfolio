import type { Language } from './i18n/types';

export type ExperienceId = 'komaq' | 'epos' | 'it-support';

export type ExperienciaAnterior = {
  id: ExperienceId;
  period: string;
  role: string;
  org: string;
  summary: string;
  contribution: string;
};

export const experienciasAnteriores: ExperienciaAnterior[] = [
  {
    id: 'komaq',
    period: '2022 · jan–mai',
    role: 'Auxiliar Mecânico',
    org: 'Komaq',
    summary: 'Manutenção de cilindros hidráulicos.',
    contribution:
      'Diagnosticar falhas físicas por etapas e validar cada componente trouxe disciplina para investigar bugs pela causa raiz.',
  },
  {
    id: 'epos',
    period: '2023 · mai–out',
    role: 'Auxiliar Administrativo / CCO',
    org: 'EPOS',
    summary: 'Ordens de serviço e controle de máquina parada.',
    contribution:
      'Acompanhar prazos, prioridades e histórico de paradas no dia a dia embasou diretamente a modelagem e as regras do ManutFlow.',
  },
  {
    id: 'it-support',
    period: '2024 · hoje',
    role: 'Suporte e Manutenção de TI',
    org: 'Autônomo',
    summary: 'Diagnóstico de hardware, software e redes.',
    contribution:
      'Atender usuários reais, isolar problemas intermitentes e comunicar soluções com clareza fortaleceu como projeto fluxos de atendimento e sistemas web.',
  },
];

export const experienciasAnterioresEn: ExperienciaAnterior[] = [
  {
    id: 'komaq',
    period: '2022 · Jan–May',
    role: 'Mechanic assistant',
    org: 'Komaq',
    summary: 'Hydraulic cylinder maintenance.',
    contribution:
      'Step-by-step physical fault diagnosis and component checks built the discipline I now use to trace bugs to their root cause.',
  },
  {
    id: 'epos',
    period: '2023 · May–Oct',
    role: 'Administrative assistant / CCO',
    org: 'EPOS',
    summary: 'Work orders and machine downtime tracking.',
    contribution:
      'Tracking deadlines, priorities, and downtime history daily directly informed the data model and business rules of ManutFlow.',
  },
  {
    id: 'it-support',
    period: '2024 · present',
    role: 'IT support and maintenance',
    org: 'Self-employed',
    summary: 'Hardware, software and network troubleshooting.',
    contribution:
      'Supporting real users, isolating intermittent issues, and explaining fixes clearly shaped how I design service workflows and web apps.',
  },
];

export function getExperiencias(language: Language): ExperienciaAnterior[] {
  return language === 'en' ? experienciasAnterioresEn : experienciasAnteriores;
}
