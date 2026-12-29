import type { Language } from './i18n/types';

export type ProjectScreen = {
  label: string;
  imageUrl: string;
  caption: string;
};

export type ArchitectureLink = {
  label: string;
  url: string;
  badge?: string;
};

export type Project = {
  title: string;
  shortTitle: string;
  slug: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  screens?: ProjectScreen[];
  githubUrl: string;
  demoUrl?: string;
  demoLabel?: string;
  demoNote?: string;
  metrics?: string[];
  tags: string[];
  kind: 'featured' | 'secondary';
  status: 'production' | 'demo';
  outcome?: string;
  technicalHighlight?: string;
  responsibility?: string;
  challenge?: string;
  decision?: string;
  evidence?: string[];
  architectureLinks?: ArchitectureLink[];
  nextStep?: string;
};

export const projects: Project[] = [
  {
    title: 'ManutFlow: Controle de Manutenção',
    shortTitle: 'ManutFlow',
    slug: 'manutflow',
    status: 'production',
    description:
      'Sistema completo para cadastro de equipamentos, abertura de ordens de serviço e dashboard com indicadores de status e prioridade.',
    responsibility:
      'Modelagem e implementação do sistema de equipamentos, ordens de serviço e indicadores operacionais. A experiência prática com suporte e manutenção de TI ajudou a aproximar o produto de rotinas reais de equipamentos e manutenção.',
    challenge:
      'Garantir que cada usuário acesse apenas seus próprios equipamentos e ordens de manutenção.',
    decision:
      'Aplicar proteção em três camadas com proxy, getUser() na API e Row Level Security no banco.',
    outcome:
      'Sistema publicado em produção com isolamento de dados garantido em 3 camadas (proxy, API getUser e RLS), 296 testes automatizados em 30 suítes e acesso demo imediato sem fricção de cadastro.',
    technicalHighlight:
      'Segurança em três camadas (Proxy, API getUser e Supabase RLS), modelagem PostgreSQL e suíte de 296 testes unitários no Vitest.',
    evidence: [
      '296 testes automatizados em 30 arquivos',
      'CRUD completo com busca, filtros, paginação e histórico',
      'Proteção em camadas com sessão, user_id e RLS',
      'Acesso de demonstração com 1-clique e dados pré-carregados',
      'Dashboard operacional com prazos, indicadores e ordens urgentes',
    ],
    demoNote:
      'Inclui simulador interativo de ordens e acesso demo com 1-clique com equipamentos pré-cadastrados.',
    metrics: ['296 testes automatizados', 'Simulador Industrial', 'Supabase RLS'],
    architectureLinks: [
      {
        label: 'Segurança RLS e Proxy',
        url: 'https://github.com/tharciosantos/manutflow/blob/main/src/proxy.ts',
        badge: 'Supabase RLS',
      },
      {
        label: '296 Testes Automatizados (30 Suítes)',
        url: 'https://github.com/tharciosantos/manutflow/tree/main/src',
        badge: 'Vitest',
      },
    ],
    nextStep:
      'Aprofundar a cobertura dos testes automatizados e evoluir os indicadores operacionais do dashboard.',
    imageUrl: '/images/manutflow-screenshot.webp',
    imageAlt:
      'Dashboard do ManutFlow em tema escuro com prazos de SLA, ordens urgentes, prioridades e indicadores de equipamentos',
    screens: [
      {
        label: 'Início',
        imageUrl: '/images/manutflow/preview-landing.webp',
        caption: 'Página inicial em tema escuro com simulador interativo de ordens',
      },
      {
        label: 'Dashboard',
        imageUrl: '/images/manutflow/preview-dashboard.webp',
        caption: 'Painel operacional com prazos de SLA, prioridades e ordens urgentes',
      },
      {
        label: 'Equipamentos',
        imageUrl: '/images/manutflow/preview-equipamentos.webp',
        caption: 'Inventário de equipamentos com patrimônio, localização, busca e filtros',
      },
      {
        label: 'Ordens OS',
        imageUrl: '/images/manutflow/preview-ordens.webp',
        caption: 'Listagem de ordens de serviço com filtros por status, prioridade e prazo',
      },
    ],
    githubUrl: 'https://github.com/tharciosantos/manutflow',
    demoUrl: 'https://manutflow.vercel.app',
    demoLabel: 'Acessar sistema',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    kind: 'featured',
  },
  {
    title: 'HelpFlow: Sistema de Help Desk',
    shortTitle: 'HelpFlow',
    slug: 'helpflow',
    status: 'production',
    description:
      'Sistema full stack para abertura, acompanhamento e gerenciamento de chamados internos.',
    responsibility:
      'Desenvolvimento do produto como projeto próprio, da interface e das regras de negócio à persistência e ao deploy.',
    challenge:
      'Organizar autenticação, permissões, regras de negócio e histórico sem comprometer a clareza do fluxo.',
    decision:
      'Separar acessos com roles CLIENT/AGENT e centralizar validação com Zod e persistência com Prisma.',
    outcome:
      'Plataforma publicada em produção com autenticação multi-provedor, autorização RBAC (Client/Agent), isolamento entre empresas e cobertura de 331 testes Vitest em 26 suítes mais 55 cenários E2E no Cypress.',
    technicalHighlight:
      'Autorização RBAC (Client/Agent) com NextAuth e JWT, validações centralizadas com Zod e persistência relacional com Prisma ORM.',
    evidence: [
      'Autenticação por credenciais e GitHub, com recuperação de senha',
      'Controle de acesso por perfil, isolamento entre empresas e propriedade de chamados',
      'Acesso de demonstração com 1-clique (visões Client e Agent)',
      'CRUD paginado de tickets com status e prioridades',
      '331 testes Vitest em 26 suítes + 55 cenários E2E no Cypress',
    ],
    demoNote:
      'Inclui simulador interativo na tela inicial e acesso demo com 1-clique para Solicitante e Agente.',
    metrics: ['Simulador Interativo', 'RBAC (Client/Agent)', 'NextAuth + JWT'],
    architectureLinks: [
      {
        label: 'Modelagem Prisma & PostgreSQL',
        url: 'https://github.com/tharciosantos/helpflow/blob/main/prisma/schema.prisma',
        badge: 'Prisma Schema',
      },
      {
        label: 'Autorização RBAC de Tickets',
        url: 'https://github.com/tharciosantos/helpflow/blob/main/src/lib/ticketAuthorization.js',
        badge: 'RBAC (Client/Agent)',
      },
      {
        label: 'Validações Zod & Schemas',
        url: 'https://github.com/tharciosantos/helpflow/blob/main/src/lib/schemas.js',
        badge: 'Zod',
      },
    ],
    nextStep:
      'Aprofundar os testes de integração e aplicar observabilidade básica aos fluxos críticos.',
    imageUrl: '/images/helpflow-screenshot.webp',
    imageAlt:
      'Painel da equipe de TI no HelpFlow com interface clara e minimalista, KPIs horizontais no topo, métricas de atendimento e fila de chamados filtrável',
    screens: [
      {
        label: 'Início',
        imageUrl: '/images/helpflow/home-demonstracao.webp',
        caption: 'Página inicial clara e minimalista com simulador interativo de chamados',
      },
      {
        label: 'Cadastro',
        imageUrl: '/images/helpflow/cadastro-multitenant.webp',
        caption: 'Cadastro multi-tenant separado para Empresa / TI e Funcionário',
      },
      {
        label: 'Dashboard',
        imageUrl: '/images/helpflow/dashboard-agent.webp',
        caption: 'Painel do suporte com KPIs horizontais no topo, SLA e fila filtrável',
      },
      {
        label: 'Triagem',
        imageUrl: '/images/helpflow/detalhe-ticket-agent.webp',
        caption: 'Detalhes do chamado com ações rápidas de triagem e histórico de atendimento',
      },
      {
        label: 'Tema escuro',
        imageUrl: '/images/helpflow/tema-escuro-responsivo.webp',
        caption: 'Tema escuro opcional com layout responsivo para dispositivos móveis',
      },
    ],
    githubUrl: 'https://github.com/tharciosantos/helpflow',
    demoUrl: 'https://helpflow.vercel.app/',
    demoLabel: 'Acessar aplicação',
    tags: ['Next.js 16', 'React', 'JavaScript', 'Prisma', 'Supabase', 'NextAuth', 'Sonner'],
    kind: 'featured',
  },
  {
    title: 'DevLinks: Agregador de Links',
    shortTitle: 'DevLinks',
    slug: 'devlinks',
    status: 'demo',
    description:
      'Plataforma full-stack de links estilo Linktree com frontend e API em repositórios separados, autenticação JWT, upload de avatar via Cloudinary e perfil público.',
    outcome: 'Upload · sincronização · testes E2E',
    imageUrl: '/images/screenshot-devlinks.webp',
    imageAlt: 'Dashboard do DevLinks com gerenciamento de links e perfil público',
    githubUrl: 'https://github.com/tharciosantos/devlinks-web',
    demoUrl: 'https://devlinks-web-api.vercel.app/',
    demoLabel: 'Acessar aplicação',
    tags: ['React', 'TanStack Query', 'Express', 'MongoDB', 'Cloudinary', 'Cypress'],
    kind: 'secondary',
  },
  {
    title: 'Lista de Mercado: PWA',
    shortTitle: 'Lista de Mercado',
    slug: 'lista-de-mercado',
    status: 'demo',
    description:
      'Aplicação web progressiva para organizar compras por corredores, calcular o progresso da compra em tempo real, auto-categorizar produtos e compartilhar no WhatsApp.',
    outcome: 'PWA · 220 itens · 100% offline',
    imageUrl: '/images/lista-mercado-screenshot.webp',
    imageAlt: 'Interface do Lista de Mercado com lista de produtos e setores',
    githubUrl: 'https://github.com/tharciosantos/lista-mercado',
    demoUrl: 'https://lista-mercado-sage.vercel.app/',
    demoLabel: 'Acessar PWA',
    tags: ['React', 'Vite', 'PWA', 'Tailwind CSS', 'Offline-First'],
    kind: 'secondary',
  },
  {
    title: 'Crypto Dashboard',
    shortTitle: 'Crypto Dashboard',
    slug: 'crypto-dashboard',
    status: 'demo',
    description:
      'Painel financeiro para consulta de cotações, variações de 24h, indicadores de mercado e páginas dinâmicas detalhadas por ativo.',
    outcome: 'Painel de criptomoedas · CoinGecko API · rotas dinâmicas',
    imageUrl: '/images/screenshot-crypto.webp',
    imageAlt: 'Dashboard de criptomoedas com cotações, KPIs e filtros',
    githubUrl: 'https://github.com/tharciosantos/crypto-dashboard',
    demoUrl: 'https://crypto-dashboard-five-sandy.vercel.app/',
    demoLabel: 'Acessar dashboard',
    tags: ['Next.js', 'React', 'CoinGecko API', 'Tailwind CSS', 'Criptomoedas'],
    kind: 'secondary',
  },
];

export const projectsEn: Project[] = [
  {
    title: 'ManutFlow: Maintenance Control',
    shortTitle: 'ManutFlow',
    slug: 'manutflow',
    status: 'production',
    description:
      'A complete system for registering equipment, opening service orders, and a dashboard with status and priority indicators.',
    responsibility:
      'Modeling and implementation of the equipment system, service orders, and operational indicators. Hands-on experience with IT support and maintenance helped bring the product closer to real equipment and maintenance routines.',
    challenge: 'Ensuring each user accesses only their own equipment and maintenance orders.',
    decision:
      'Applying three-layer protection with a proxy, getUser() in the API, and Row Level Security in the database.',
    outcome:
      'Live in production with three-layer data isolation (proxy, API getUser, and RLS), 296 automated tests across 30 suites, and instant 1-click demo access with zero signup friction.',
    technicalHighlight:
      'Three-layer security (Proxy, API getUser, and Supabase RLS), PostgreSQL modeling, and a suite of 296 unit tests in Vitest.',
    evidence: [
      '296 automated tests in 30 files',
      'Full CRUD with search, filters, pagination, and history',
      'Layered protection with session, user_id, and RLS',
      '1-click demo access with preloaded data',
      'Operational dashboard with deadlines, indicators, and urgent orders',
    ],
    demoNote:
      'Includes an interactive order simulator and 1-click demo access with pre-registered equipment.',
    metrics: ['296 automated tests', 'Industrial Simulator', 'Supabase RLS'],
    architectureLinks: [
      {
        label: 'RLS and Proxy Security',
        url: 'https://github.com/tharciosantos/manutflow/blob/main/src/proxy.ts',
        badge: 'Supabase RLS',
      },
      {
        label: '296 Automated Tests (30 Suites)',
        url: 'https://github.com/tharciosantos/manutflow/tree/main/src',
        badge: 'Vitest',
      },
    ],
    nextStep: 'Deepen automated test coverage and evolve the dashboard operational indicators.',
    imageUrl: '/images/manutflow-screenshot.webp',
    imageAlt:
      'ManutFlow dark-mode dashboard with SLA deadlines, urgent orders, priorities, and equipment indicators',
    screens: [
      {
        label: 'Home',
        imageUrl: '/images/manutflow/preview-landing.webp',
        caption: 'Dark-mode home page with interactive work order simulator',
      },
      {
        label: 'Dashboard',
        imageUrl: '/images/manutflow/preview-dashboard.webp',
        caption: 'Operational panel with SLA deadlines, priorities, and urgent orders',
      },
      {
        label: 'Equipment',
        imageUrl: '/images/manutflow/preview-equipamentos.webp',
        caption: 'Equipment inventory with asset tags, location, search, and filters',
      },
      {
        label: 'Work Orders',
        imageUrl: '/images/manutflow/preview-ordens.webp',
        caption: 'Service order listing with filters by status, priority, and deadline',
      },
    ],
    githubUrl: 'https://github.com/tharciosantos/manutflow',
    demoUrl: 'https://manutflow.vercel.app',
    demoLabel: 'Open system',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    kind: 'featured',
  },
  {
    title: 'HelpFlow: Help Desk System',
    shortTitle: 'HelpFlow',
    slug: 'helpflow',
    status: 'production',
    description: 'Full-stack system for opening, tracking, and managing internal tickets.',
    responsibility:
      'Product development as a personal project, from interface and business rules to persistence and deploy.',
    challenge:
      'Organizing authentication, permissions, business rules, and history without compromising flow clarity.',
    decision:
      'Separating access with CLIENT/AGENT roles and centralizing validation with Zod and persistence with Prisma.',
    outcome:
      'Live in production with multi-provider authentication, RBAC authorization (Client/Agent), tenant isolation, and 331 Vitest tests across 26 suites plus 55 Cypress E2E scenarios.',
    technicalHighlight:
      'RBAC authorization (Client/Agent) with NextAuth and JWT, centralized validation with Zod, and relational persistence with Prisma ORM.',
    evidence: [
      'Credential and GitHub authentication, with password recovery',
      'Access control by role, tenant isolation, and ticket ownership',
      '1-click demo access (Client and Agent views)',
      'Paginated ticket CRUD with status and priorities',
      '331 Vitest tests in 26 suites + 55 Cypress E2E scenarios',
    ],
    demoNote:
      'Includes an interactive simulator on the home screen and 1-click demo access for Requester and Agent.',
    metrics: ['Interactive Simulator', 'RBAC (Client/Agent)', 'NextAuth + JWT'],
    architectureLinks: [
      {
        label: 'Prisma & PostgreSQL Modeling',
        url: 'https://github.com/tharciosantos/helpflow/blob/main/prisma/schema.prisma',
        badge: 'Prisma Schema',
      },
      {
        label: 'Ticket RBAC Authorization',
        url: 'https://github.com/tharciosantos/helpflow/blob/main/src/lib/ticketAuthorization.js',
        badge: 'RBAC (Client/Agent)',
      },
      {
        label: 'Zod Validations & Schemas',
        url: 'https://github.com/tharciosantos/helpflow/blob/main/src/lib/schemas.js',
        badge: 'Zod',
      },
    ],
    nextStep: 'Deepen integration tests and apply basic observability to critical flows.',
    imageUrl: '/images/helpflow-screenshot.webp',
    imageAlt:
      'HelpFlow IT support dashboard featuring a clean light minimalist interface, top horizontal KPIs, service metrics, and a filterable ticket queue',
    screens: [
      {
        label: 'Home',
        imageUrl: '/images/helpflow/home-demonstracao.webp',
        caption: 'Clean minimalist landing page with an interactive ticket simulator',
      },
      {
        label: 'Sign up',
        imageUrl: '/images/helpflow/cadastro-multitenant.webp',
        caption: 'Multi-tenant registration separated for Company / IT and Employee roles',
      },
      {
        label: 'Dashboard',
        imageUrl: '/images/helpflow/dashboard-agent.webp',
        caption: 'Support dashboard with top horizontal KPIs, SLA metrics, and filterable queue',
      },
      {
        label: 'Triage',
        imageUrl: '/images/helpflow/detalhe-ticket-agent.webp',
        caption: 'Ticket details with quick triage actions and service history',
      },
      {
        label: 'Dark theme',
        imageUrl: '/images/helpflow/tema-escuro-responsivo.webp',
        caption: 'Optional dark theme with responsive layout for mobile devices',
      },
    ],
    githubUrl: 'https://github.com/tharciosantos/helpflow',
    demoUrl: 'https://helpflow.vercel.app/',
    demoLabel: 'Open app',
    tags: ['Next.js 16', 'React', 'JavaScript', 'Prisma', 'Supabase', 'NextAuth', 'Sonner'],
    kind: 'featured',
  },
  {
    title: 'DevLinks: Link Aggregator',
    shortTitle: 'DevLinks',
    slug: 'devlinks',
    status: 'demo',
    description:
      'Full-stack Linktree-style links platform with frontend and API in separate repositories, JWT authentication, avatar upload via Cloudinary, and a public profile.',
    outcome: 'Upload · sync · E2E tests',
    imageUrl: '/images/screenshot-devlinks.webp',
    imageAlt: 'DevLinks dashboard with link management and public profile',
    githubUrl: 'https://github.com/tharciosantos/devlinks-web',
    demoUrl: 'https://devlinks-web-api.vercel.app/',
    demoLabel: 'Open app',
    tags: ['React', 'TanStack Query', 'Express', 'MongoDB', 'Cloudinary', 'Cypress'],
    kind: 'secondary',
  },
  {
    title: 'Grocery List: PWA',
    shortTitle: 'Grocery List',
    slug: 'lista-de-mercado',
    status: 'demo',
    description:
      'Progressive web app for organizing shopping by aisles, calculating purchase progress in real time, auto-categorizing products, and sharing on WhatsApp.',
    outcome: 'PWA · 220 items · 100% offline',
    imageUrl: '/images/lista-mercado-screenshot.webp',
    imageAlt: 'Grocery List interface with product list and sectors',
    githubUrl: 'https://github.com/tharciosantos/lista-mercado',
    demoUrl: 'https://lista-mercado-sage.vercel.app/',
    demoLabel: 'Open PWA',
    tags: ['React', 'Vite', 'PWA', 'Tailwind CSS', 'Offline-First'],
    kind: 'secondary',
  },
  {
    title: 'Crypto Dashboard',
    shortTitle: 'Crypto Dashboard',
    slug: 'crypto-dashboard',
    status: 'demo',
    description:
      'Financial panel for checking quotes, 24h changes, market indicators, and dynamic detail pages per asset.',
    outcome: 'Cryptocurrency dashboard · CoinGecko API · dynamic routes',
    imageUrl: '/images/screenshot-crypto.webp',
    imageAlt: 'Cryptocurrency dashboard with quotes, KPIs, and filters',
    githubUrl: 'https://github.com/tharciosantos/crypto-dashboard',
    demoUrl: 'https://crypto-dashboard-five-sandy.vercel.app/',
    demoLabel: 'Open dashboard',
    tags: ['Next.js', 'React', 'CoinGecko API', 'Tailwind CSS', 'FinTech'],
    kind: 'secondary',
  },
];

export function getProjects(language: Language): Project[] {
  return language === 'en' ? projectsEn : projects;
}
