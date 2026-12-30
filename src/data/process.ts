import type { Language } from './i18n/types';

export type ProcessStepId = 'understand' | 'plan' | 'build' | 'deliver';

export type ProcessStep = {
  id: ProcessStepId;
  number: string;
  title: string;
  summary: string;
  practice: string;
};

export const processStepsPt: readonly ProcessStep[] = [
  {
    id: 'understand',
    number: '01',
    title: 'Entender o problema',
    summary: 'No HelpFlow, quem pode acompanhar um chamado depois que ele entra na fila?',
    practice:
      'Começo separando as tarefas de quem pede ajuda e de quem faz a triagem. A empresa e o vínculo com o chamado também definem o que cada pessoa pode ver.',
  },
  {
    id: 'plan',
    number: '02',
    title: 'Planejar a solução',
    summary:
      'No ManutFlow, quero consultar as intervenções de uma máquina mesmo depois de encerrar uma ordem.',
    practice:
      'Por isso, separo o cadastro do equipamento das ordens de serviço. Cada nova intervenção entra no histórico sem substituir a anterior.',
  },
  {
    id: 'build',
    number: '03',
    title: 'Desenvolver e validar',
    summary:
      'No HelpFlow, verifico o que acontece quando alguém envia um chamado com dados inválidos.',
    practice:
      'Valido os dados com Zod, testo as regras com Vitest e uso o Cypress para percorrer o fluxo pela interface.',
  },
  {
    id: 'deliver',
    number: '04',
    title: 'Entregar',
    summary: 'Como demonstrar o ManutFlow sem pedir que a pessoa cadastre uma oficina inteira?',
    practice:
      'Publico uma demonstração com equipamentos já cadastrados. Assim, quem visita pode abrir uma ordem e conferir os indicadores no painel.',
  },
] as const;

export const processStepsEn: readonly ProcessStep[] = [
  {
    id: 'understand',
    number: '01',
    title: 'Understand the problem',
    summary: 'Who can follow a HelpFlow ticket once it enters the queue?',
    practice:
      'I start by separating the tasks of requesters and agents. Company membership and ticket ownership also determine what each person can see.',
  },
  {
    id: 'plan',
    number: '02',
    title: 'Plan the solution',
    summary:
      'In ManutFlow, I want to review the work done on a machine even after a work order closes.',
    practice:
      'I keep equipment records separate from work orders. Each repair adds to the maintenance history without overwriting previous entries.',
  },
  {
    id: 'build',
    number: '03',
    title: 'Build and validate',
    summary: 'In HelpFlow, I check what happens when someone submits a ticket with invalid data.',
    practice:
      'I validate input with Zod, test business rules with Vitest and use Cypress to walk through the interface.',
  },
  {
    id: 'deliver',
    number: '04',
    title: 'Deliver',
    summary: 'How can someone try ManutFlow without setting up an entire workshop?',
    practice:
      'I publish a demo with preloaded equipment so visitors can open a work order and check the dashboard indicators.',
  },
] as const;

export function getProcessSteps(language: Language): readonly ProcessStep[] {
  return language === 'en' ? processStepsEn : processStepsPt;
}
