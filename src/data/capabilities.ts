import type { Language } from './i18n/types';

export type Capability = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  usedIn: string[];
};

export const capabilities: Capability[] = [
  {
    id: 'frontend-ui',
    title: 'Frontend & UI',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
    description: 'Interfaces modernas, componentes modulares, acessibilidade e responsividade.',
    usedIn: ['HelpFlow', 'ManutFlow', 'Crypto Dashboard', 'DevLinks'],
  },
  {
    id: 'backend-seguranca',
    title: 'Backend & Segurança',
    technologies: ['Node.js', 'Express', 'APIs REST', 'NextAuth', 'JWT', 'Zod', 'Prisma'],
    description:
      'Controle de acesso em camadas (RBAC/ownership), autenticação JWT e validação de esquemas.',
    usedIn: ['HelpFlow', 'ManutFlow', 'DevLinks'],
  },
  {
    id: 'bancos-dados-infra',
    title: 'Bancos de Dados & Infra',
    technologies: [
      'PostgreSQL',
      'Supabase',
      'Row Level Security',
      'Upstash Redis',
      'MongoDB',
      'Cloudinary',
      'Vercel',
    ],
    description:
      'Modelagem relacional e documental, isolamento entre empresas e rate limiting (HelpFlow), Row Level Security (ManutFlow), mídia via CDN e deploy contínuo.',
    usedIn: ['ManutFlow', 'HelpFlow', 'DevLinks'],
  },
  {
    id: 'testes-versionamento',
    title: 'Testes & Versionamento',
    technologies: [
      'Vitest',
      'Testing Library',
      'Cypress',
      'Supertest',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Scrum / Kanban',
      'IA aplicada (revisão + testes/CI)',
    ],
    description:
      'Testes automatizados (unitários, integração e E2E), integração contínua (CI/CD), metodologias ágeis e uso de IA validado por revisão de código e testes.',
    usedIn: ['DevLinks', 'HelpFlow', 'ManutFlow'],
  },
];

export const capabilitiesEn: Capability[] = [
  {
    id: 'frontend-ui',
    title: 'Frontend & UI',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
    description: 'Modern interfaces, modular components, accessibility, and responsiveness.',
    usedIn: ['HelpFlow', 'ManutFlow', 'Crypto Dashboard', 'DevLinks'],
  },
  {
    id: 'backend-seguranca',
    title: 'Backend & Security',
    technologies: ['Node.js', 'Express', 'REST APIs', 'NextAuth', 'JWT', 'Zod', 'Prisma'],
    description:
      'Layered access control (RBAC/ownership), JWT authentication, and schema validation.',
    usedIn: ['HelpFlow', 'ManutFlow', 'DevLinks'],
  },
  {
    id: 'bancos-dados-infra',
    title: 'Databases & Infra',
    technologies: [
      'PostgreSQL',
      'Supabase',
      'Row Level Security',
      'Upstash Redis',
      'MongoDB',
      'Cloudinary',
      'Vercel',
    ],
    description:
      'Relational and document modeling, tenant isolation and rate limiting (HelpFlow), Row Level Security (ManutFlow), media via CDN, and continuous deploy.',
    usedIn: ['ManutFlow', 'HelpFlow', 'DevLinks'],
  },
  {
    id: 'testes-versionamento',
    title: 'Testing & Versioning',
    technologies: [
      'Vitest',
      'Testing Library',
      'Cypress',
      'Supertest',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Scrum / Kanban',
      'Applied AI (review + tests/CI)',
    ],
    description:
      'Automated tests (unit, integration, and E2E), continuous integration (CI/CD), agile workflows, and AI-assisted development validated via code review and tests.',
    usedIn: ['DevLinks', 'HelpFlow', 'ManutFlow'],
  },
];

export function getCapabilities(language: Language): Capability[] {
  return language === 'en' ? capabilitiesEn : capabilities;
}
