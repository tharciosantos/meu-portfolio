import type { Language } from './i18n/types';

export type ProcessStepId = 'understand' | 'plan' | 'build' | 'deliver';

export type ProcessStep = {
  id: ProcessStepId;
  number: string;
  title: string;
  summary: string;
  practice: string;
  items: readonly string[];
};

export const processStepsPt: readonly ProcessStep[] = [
  {
    id: 'understand',
    number: '01',
    title: 'Entender o problema',
    summary:
      'Antes de escrever código, mapeio o fluxo real, quem usa o sistema e quais regras não podem falhar.',
    practice:
      'Na prática: definir perfis de acesso, isolamento entre usuários ou empresas e cenários de borda antes de criar telas ou rotas.',
    items: [
      'Levantamento de requisitos',
      'Entendimento das necessidades',
      'Regras de negócio',
      'Identificação de cenários',
    ],
  },
  {
    id: 'plan',
    number: '02',
    title: 'Planejar a solução',
    summary:
      'Estruturo o modelo de dados, os contratos de entrada e a divisão de responsabilidades em tarefas menores.',
    practice:
      'Na prática: modelar tabelas relacionais, separar camadas de UI, validação e persistência e manter cada módulo com foco claro.',
    items: [
      'Organização da arquitetura',
      'Divisão das tarefas',
      'Estrutura de componentes',
      'Modelagem de dados',
      'Definição de responsabilidades',
    ],
  },
  {
    id: 'build',
    number: '03',
    title: 'Desenvolver e validar',
    summary:
      'Implemento de forma incremental integrando interface, API e banco com validação explícita e testes automatizados.',
    practice:
      'Na prática: validar payloads no servidor, tratar erros com respostas previsíveis e cobrir fluxos críticos com Vitest e Cypress.',
    items: [
      'Implementação',
      'Integração frontend e backend',
      'Validação de dados',
      'Testes automatizados',
      'Tratamento de erros',
    ],
  },
  {
    id: 'deliver',
    number: '04',
    title: 'Entregar',
    summary:
      'Reviso o diff completo, verifico build, lint e testes e documento a entrega antes de publicar.',
    practice:
      'Na prática: trabalhar em branches por tarefa, commits semânticos, Pull Requests objetivos e verificação em desktop e mobile após o deploy.',
    items: [
      'Revisão das alterações',
      'Versionamento',
      'Pull Requests',
      'Documentação',
      'Publicação',
    ],
  },
] as const;

export const processStepsEn: readonly ProcessStep[] = [
  {
    id: 'understand',
    number: '01',
    title: 'Understand the problem',
    summary:
      'Before writing code, I map the real workflow, who uses the system, and which rules cannot break.',
    practice:
      'In practice: defining access roles, per-user or multi-tenant isolation, and edge cases before building screens or routes.',
    items: [
      'Requirements gathering',
      'Understanding user needs',
      'Business rules',
      'Edge-case identification',
    ],
  },
  {
    id: 'plan',
    number: '02',
    title: 'Plan the solution',
    summary:
      'I structure the data model, input contracts, and responsibility boundaries into small, testable tasks.',
    practice:
      'In practice: modeling relational tables, separating UI, validation, and persistence layers, and keeping each module focused.',
    items: [
      'Architecture organization',
      'Task breakdown',
      'Component structure',
      'Data modeling',
      'Clear responsibilities',
    ],
  },
  {
    id: 'build',
    number: '03',
    title: 'Build and validate',
    summary:
      'I implement incrementally, integrating UI, API, and database with explicit validation and automated tests.',
    practice:
      'In practice: validating server payloads, handling errors predictably, and covering critical flows with Vitest and Cypress.',
    items: [
      'Implementation',
      'Frontend and backend integration',
      'Data validation',
      'Automated testing',
      'Error handling',
    ],
  },
  {
    id: 'deliver',
    number: '04',
    title: 'Deliver',
    summary:
      'I review the full diff, verify build, lint, and tests, and keep documentation aligned before shipping.',
    practice:
      'In practice: working on scoped branches, semantic commits, clear Pull Requests, and desktop/mobile checks after deploy.',
    items: ['Change review', 'Version control', 'Pull Requests', 'Documentation', 'Deployment'],
  },
] as const;

export function getProcessSteps(language: Language): readonly ProcessStep[] {
  return language === 'en' ? processStepsEn : processStepsPt;
}
