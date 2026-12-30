import type { Language } from './i18n/types';

export type GlobeFocus = 'manutflow' | 'helpflow';

export type GlobeToolId =
  | 'Next.js'
  | 'React'
  | 'TypeScript'
  | 'JavaScript'
  | 'Tailwind'
  | 'PostgreSQL'
  | 'Supabase'
  | 'Prisma'
  | 'NextAuth'
  | 'Zod'
  | 'Vitest'
  | 'Cypress'
  | 'Git';

export const GLOBE_TOOLS: readonly GlobeToolId[] = [
  'Next.js',
  'React',
  'TypeScript',
  'JavaScript',
  'Tailwind',
  'PostgreSQL',
  'Supabase',
  'Prisma',
  'NextAuth',
  'Zod',
  'Vitest',
  'Cypress',
  'Git',
] as const;

export const GLOBE_TOOL_DESCRIPTIONS: Record<Language, Record<GlobeToolId, string>> = {
  pt: {
    'Next.js': 'ManutFlow e HelpFlow',
    React: 'ManutFlow e HelpFlow',
    TypeScript: 'ManutFlow',
    JavaScript: 'HelpFlow',
    Tailwind: 'estilos do ManutFlow',
    PostgreSQL: 'banco dos dois projetos',
    Supabase: 'banco e RLS',
    Prisma: 'ORM no HelpFlow',
    NextAuth: 'login no HelpFlow',
    Zod: 'validação no HelpFlow',
    Vitest: 'testes dos dois projetos',
    Cypress: 'testes E2E no HelpFlow',
    Git: 'versionamento',
  },
  en: {
    'Next.js': 'ManutFlow and HelpFlow',
    React: 'ManutFlow and HelpFlow',
    TypeScript: 'ManutFlow',
    JavaScript: 'HelpFlow',
    Tailwind: 'ManutFlow styling',
    PostgreSQL: 'database for both projects',
    Supabase: 'database and RLS',
    Prisma: 'ORM in HelpFlow',
    NextAuth: 'sign-in in HelpFlow',
    Zod: 'validation in HelpFlow',
    Vitest: 'tests for both projects',
    Cypress: 'E2E tests in HelpFlow',
    Git: 'version control',
  },
};

export const GLOBE_PROJECT_TOOLS: Record<GlobeFocus, readonly GlobeToolId[]> = {
  manutflow: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind',
    'PostgreSQL',
    'Supabase',
    'Vitest',
    'Git',
  ],
  helpflow: [
    'Next.js',
    'React',
    'JavaScript',
    'PostgreSQL',
    'Supabase',
    'Prisma',
    'NextAuth',
    'Zod',
    'Vitest',
    'Cypress',
    'Git',
  ],
};

export const GLOBE_PROJECT_LINKS: Record<
  GlobeFocus,
  { name: string; demoUrl: string; caseStudyHref: string; githubUrl: string }
> = {
  helpflow: {
    name: 'HelpFlow',
    demoUrl: 'https://helpflow.vercel.app',
    caseStudyHref: '/projetos/helpflow',
    githubUrl: 'https://github.com/tharciosantos/helpflow',
  },
  manutflow: {
    name: 'ManutFlow',
    demoUrl: 'https://manutflow.vercel.app',
    caseStudyHref: '/projetos/manutflow',
    githubUrl: 'https://github.com/tharciosantos/manutflow',
  },
};
