import type { Language } from './i18n/types';
import { TEST_COUNTS } from './testCounts';

export type ProcessStepId = 'understand' | 'plan' | 'build' | 'deliver';

export type ProcessStep = {
  id: ProcessStepId;
  number: string;
  shortTitle: string;
  title: string;
  projectName: 'HelpFlow' | 'ManutFlow';
  projectHref: '/projetos/helpflow' | '/projetos/manutflow';
  summary: string;
  practice: string;
  evidence: readonly string[];
};

export const processStepsPt: readonly ProcessStep[] = [
  {
    id: 'understand',
    number: '01',
    shortTitle: 'Entender',
    title: 'Entender o problema',
    projectName: 'HelpFlow',
    projectHref: '/projetos/helpflow',
    summary: 'No HelpFlow, quem pode acompanhar um chamado depois que ele entra na fila?',
    practice:
      'Começo separando as tarefas de quem pede ajuda e de quem faz a triagem. A empresa e o vínculo com o chamado também definem o que cada pessoa pode ver.',
    evidence: [
      'companyId === session.companyId',
      'role: CLIENT (próprios) | AGENT (fila)',
      'vínculo validado antes de retornar',
    ],
  },
  {
    id: 'plan',
    number: '02',
    shortTitle: 'Planejar',
    title: 'Planejar a solução',
    projectName: 'ManutFlow',
    projectHref: '/projetos/manutflow',
    summary:
      'No ManutFlow, quero consultar as intervenções de uma máquina mesmo depois de encerrar uma ordem.',
    practice:
      'Por isso, separo o cadastro do equipamento das ordens de serviço. Cada nova intervenção entra no histórico sem substituir a anterior.',
    evidence: [
      'equipamentos (1) → (N) ordens_servico',
      'histórico preservado por equipamento',
      'status, prioridade e prazo independentes',
    ],
  },
  {
    id: 'build',
    number: '03',
    shortTitle: 'Validar',
    title: 'Desenvolver e validar',
    projectName: 'HelpFlow',
    projectHref: '/projetos/helpflow',
    summary:
      'No HelpFlow, verifico o que acontece quando alguém envia um chamado com dados inválidos.',
    practice:
      'Valido os dados com Zod, testo as regras com Vitest e uso o Cypress para percorrer o fluxo pela interface.',
    evidence: [
      'Zod → validação de entrada',
      `Vitest → ${TEST_COUNTS.helpflow.unit} testes unitários`,
      `Cypress → ${TEST_COUNTS.helpflow.e2e} cenários E2E`,
    ],
  },
  {
    id: 'deliver',
    number: '04',
    shortTitle: 'Entregar',
    title: 'Entregar',
    projectName: 'ManutFlow',
    projectHref: '/projetos/manutflow',
    summary: 'Como demonstrar o ManutFlow sem pedir que a pessoa cadastre uma oficina inteira?',
    practice:
      'Publico uma demonstração com equipamentos já cadastrados. Assim, quem visita pode abrir uma ordem e conferir os indicadores no painel.',
    evidence: [
      'acesso demo com 1-clique',
      'equipamentos pré-carregados',
      `${TEST_COUNTS.manutflow.total} testes automatizados`,
    ],
  },
] as const;

export const processStepsEn: readonly ProcessStep[] = [
  {
    id: 'understand',
    number: '01',
    shortTitle: 'Understand',
    title: 'Understand the problem',
    projectName: 'HelpFlow',
    projectHref: '/projetos/helpflow',
    summary: 'Who can follow a HelpFlow ticket once it enters the queue?',
    practice:
      'I start by separating the tasks of requesters and agents. Company membership and ticket ownership also determine what each person can see.',
    evidence: [
      'companyId === session.companyId',
      'role: CLIENT (own) | AGENT (queue)',
      'ownership checked before returning',
    ],
  },
  {
    id: 'plan',
    number: '02',
    shortTitle: 'Plan',
    title: 'Plan the solution',
    projectName: 'ManutFlow',
    projectHref: '/projetos/manutflow',
    summary:
      'In ManutFlow, I want to review the work done on a machine even after a work order closes.',
    practice:
      'I keep equipment records separate from work orders. Each repair adds to the maintenance history without overwriting previous entries.',
    evidence: [
      'equipment (1) → (N) work_orders',
      'history preserved per equipment',
      'independent status, priority & due date',
    ],
  },
  {
    id: 'build',
    number: '03',
    shortTitle: 'Validate',
    title: 'Build and validate',
    projectName: 'HelpFlow',
    projectHref: '/projetos/helpflow',
    summary: 'In HelpFlow, I check what happens when someone submits a ticket with invalid data.',
    practice:
      'I validate input with Zod, test business rules with Vitest and use Cypress to walk through the interface.',
    evidence: [
      'Zod → input validation',
      `Vitest → ${TEST_COUNTS.helpflow.unit} unit tests`,
      `Cypress → ${TEST_COUNTS.helpflow.e2e} E2E scenarios`,
    ],
  },
  {
    id: 'deliver',
    number: '04',
    shortTitle: 'Deliver',
    title: 'Deliver',
    projectName: 'ManutFlow',
    projectHref: '/projetos/manutflow',
    summary: 'How can someone try ManutFlow without setting up an entire workshop?',
    practice:
      'I publish a demo with preloaded equipment so visitors can open a work order and check the dashboard indicators.',
    evidence: [
      '1-click demo access',
      'preloaded equipment',
      `${TEST_COUNTS.manutflow.total} automated tests`,
    ],
  },
] as const;

export function getProcessSteps(language: Language): readonly ProcessStep[] {
  return language === 'en' ? processStepsEn : processStepsPt;
}
