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

export type GlobeProjectRef = {
  name: 'HelpFlow' | 'ManutFlow' | 'DevLinks';
  href: string;
};

export type GlobeToolDetail = {
  category: string;
  application: string;
  projects: readonly GlobeProjectRef[];
};

const HELPFLOW_REF: GlobeProjectRef = { name: 'HelpFlow', href: '/projetos/helpflow' };
const MANUTFLOW_REF: GlobeProjectRef = { name: 'ManutFlow', href: '/projetos/manutflow' };
const DEVLINKS_REF: GlobeProjectRef = { name: 'DevLinks', href: '#projetos' };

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

export const GLOBE_TOOL_DETAILS: Record<Language, Record<GlobeToolId, GlobeToolDetail>> = {
  pt: {
    'Next.js': {
      category: 'Framework Full Stack',
      application: 'App Router, rotas de API e renderização das aplicações e estudos de caso.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF],
    },
    React: {
      category: 'Biblioteca de UI',
      application: 'Componentização de interfaces interativas, formulários, dashboards e filtros.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF, DEVLINKS_REF],
    },
    TypeScript: {
      category: 'Linguagem tipada',
      application: 'Tipagem estrita de entidades, regras de negócio e contratos no ManutFlow.',
      projects: [MANUTFLOW_REF],
    },
    JavaScript: {
      category: 'Linguagem',
      application:
        'Lógica full stack, autenticação e fluxo de atendimento de chamados no HelpFlow.',
      projects: [HELPFLOW_REF],
    },
    Tailwind: {
      category: 'Estilização',
      application: 'Estilização utilitária, layout responsivo e consistência visual no ManutFlow.',
      projects: [MANUTFLOW_REF],
    },
    PostgreSQL: {
      category: 'Banco relacional',
      application:
        'Persistência relacional de chamados, empresas, equipamentos e ordens de serviço.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF],
    },
    Supabase: {
      category: 'BaaS · PostgreSQL',
      application:
        'Banco PostgreSQL gerenciado e políticas de Row Level Security (RLS) por usuário.',
      projects: [MANUTFLOW_REF, HELPFLOW_REF],
    },
    Prisma: {
      category: 'ORM',
      application:
        'Modelagem relacional e persistência de chamados, usuários e empresas no HelpFlow.',
      projects: [HELPFLOW_REF],
    },
    NextAuth: {
      category: 'Autenticação',
      application: 'Login por credenciais e GitHub, sessão JWT e autorização RBAC (Client/Agent).',
      projects: [HELPFLOW_REF],
    },
    Zod: {
      category: 'Validação',
      application:
        'Validação centralizada de payloads e esquemas de entrada nas rotas do HelpFlow.',
      projects: [HELPFLOW_REF],
    },
    Vitest: {
      category: 'Testes automatizados',
      application: 'Testes unitários de regras de negócio, autorização e fluxos críticos.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF],
    },
    Cypress: {
      category: 'Testes E2E',
      application: 'Validação ponta a ponta de fluxos de cadastro, triagem e gerenciamento.',
      projects: [HELPFLOW_REF, DEVLINKS_REF],
    },
    Git: {
      category: 'Versionamento',
      application: 'Controle de versão, branches por tarefa e fluxo de Pull Requests.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF, DEVLINKS_REF],
    },
  },
  en: {
    'Next.js': {
      category: 'Full-stack Framework',
      application: 'App Router, API routes, and rendering across applications and case studies.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF],
    },
    React: {
      category: 'UI Library',
      application: 'Component-based interactive interfaces, forms, dashboards, and filters.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF, DEVLINKS_REF],
    },
    TypeScript: {
      category: 'Typed Language',
      application: 'Strict typing for entities, business rules, and API contracts in ManutFlow.',
      projects: [MANUTFLOW_REF],
    },
    JavaScript: {
      category: 'Language',
      application: 'Full-stack logic, authentication, and ticket workflows in HelpFlow.',
      projects: [HELPFLOW_REF],
    },
    Tailwind: {
      category: 'Styling',
      application: 'Utility-first styling, responsive layout, and visual consistency in ManutFlow.',
      projects: [MANUTFLOW_REF],
    },
    PostgreSQL: {
      category: 'Relational Database',
      application: 'Relational persistence for tickets, companies, equipment, and service orders.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF],
    },
    Supabase: {
      category: 'BaaS · PostgreSQL',
      application: 'Managed PostgreSQL database and per-user Row Level Security (RLS) policies.',
      projects: [MANUTFLOW_REF, HELPFLOW_REF],
    },
    Prisma: {
      category: 'ORM',
      application: 'Relational schema modeling and persistence for tickets, users, and companies.',
      projects: [HELPFLOW_REF],
    },
    NextAuth: {
      category: 'Authentication',
      application: 'Credentials and GitHub sign-in, JWT sessions, and RBAC (Client/Agent).',
      projects: [HELPFLOW_REF],
    },
    Zod: {
      category: 'Validation',
      application: 'Centralized payload and input schema validation across HelpFlow routes.',
      projects: [HELPFLOW_REF],
    },
    Vitest: {
      category: 'Automated Testing',
      application: 'Unit tests for business rules, authorization, and critical workflows.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF],
    },
    Cypress: {
      category: 'E2E Testing',
      application: 'End-to-end validation of signup, triage, and management flows.',
      projects: [HELPFLOW_REF, DEVLINKS_REF],
    },
    Git: {
      category: 'Version Control',
      application: 'Version control, feature branches, and Pull Request workflow.',
      projects: [HELPFLOW_REF, MANUTFLOW_REF, DEVLINKS_REF],
    },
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
