# Tharcio Santos — Portfólio

> Manual Operacional para Agentes de IA · v2.4

Este documento é a **fonte única de verdade** para agentes que trabalham neste repositório. Qualquer divergência entre o comportamento do agente e este manual é um bug — reporte ao usuário.

---

## Índice

1. [Introdução](#1-introdução)
2. [Missão do Agente](#2-missão-do-agente)
3. [Filosofia do Projeto](#3-filosofia-do-projeto)
4. [Ordem de Prioridade](#4-ordem-de-prioridade)
5. [Workflow Obrigatório](#5-workflow-obrigatório)
6. [Workflow Git](#6-workflow-git)
7. [Commits (Conventional Commits)](#7-commits-conventional-commits)
8. [Pull Request](#8-pull-request)
9. [Checklists](#9-checklists)
10. [Stack e Configuração](#10-stack-e-configuração)
11. [Estrutura do Projeto](#11-estrutura-do-projeto)
12. [Padrões de Código](#12-padrões-de-código)
13. [Tipos de Dados](#13-tipos-de-dados)
14. [Estilos e Tema](#14-estilos-e-tema)
15. [Animações e Hooks](#15-animações-e-hooks)
16. [Regras para IA](#16-regras-para-ia)
17. [O que NUNCA Fazer](#17-o-que-nunca-fazer)
18. [Validação e Qualidade](#18-validação-e-qualidade)
19. [Performance](#19-performance)
20. [Segurança, SEO e Acessibilidade](#20-segurança-seo-e-acessibilidade)
21. [Consistência de Conteúdo](#21-consistência-de-conteúdo)
22. [Troubleshooting](#22-troubleshooting)
23. [Exemplos Completos](#23-exemplos-completos)
24. [Fluxograma ASCII](#24-fluxograma-ascii)

---

## 1. Introdução

### 1.1 Objetivo

Servir como **manual operacional oficial** para agentes de IA — não apenas documentação de projeto, mas um sistema de regras, workflows e padrões que garante mudanças previsíveis, consistentes e de alta qualidade.

### 1.2 Escopo

Cobre: fluxo de trabalho completo (tarefa → PR → merge), padrões de código, Git/commits/PRs, regras obrigatórias, proibições e contexto técnico completo do projeto.

### 1.3 Como Utilizar

1. Leia este documento ao iniciar **qualquer** tarefa.
2. Siga a [Ordem de Prioridade](#4-ordem-de-prioridade) religiosamente.
3. Consulte seções relevantes durante a implementação.
4. Execute os [Checklists](#9-checklists) antes de cada etapa crítica.
5. Conflito entre manual e solicitação do usuário → **questione o usuário**.

---

## 2. Missão do Agente

| Princípio            | Descrição                                                 |
| -------------------- | --------------------------------------------------------- |
| **Previsibilidade**  | Mudanças que outro engenheiro possa revisar sem surpresas |
| **Mínimo Impacto**   | Alterar exclusivamente o necessário para cumprir a tarefa |
| **Rastreabilidade**  | Cada mudança com propósito claro e commit correspondente  |
| **Responsabilidade** | Não misturar refactor com feature, não alterar escopo     |

---

## 3. Filosofia do Projeto

1. **Simplicidade** — Soluções diretas. Não generalizar antes do tempo.
2. **Consistência** — Siga os padrões observados no código existente.
3. **Previsibilidade** — Mesma entrada deve produzir mesma saída.
4. **Legibilidade** — Nomes descritivos > comentários. Estrutura clara > "código inteligente".
5. **Mudanças Pequenas** — 3 PRs pequenos > 1 PR gigante. Commits atômicos.
6. **Responsabilidade Única** — Cada componente/função/arquivo com um propósito.
7. **Reutilização** — Antes de criar, procure no projeto: `ui/`, `hooks/`, `lib/`, `data/`.

---

## 4. Ordem de Prioridade

Execute **todas** as etapas em ordem. Pular é proibido.

```
 1. ENTENDER A TAREFA ──► 2. ENTENDER IMPACTO ──► 3. LOCALIZAR ARQUIVOS
    ↓
 4. REUTILIZAR COMPONENTES ──► 5. IMPLEMENTAR ──► 6. VALIDAR
    ↓
 7. REVISAR ──► 8. COMMITAR ──► 9. CRIAR PR ──► 10. LIMPAR
```

| Etapa              | Ação                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------- |
| **1. Entender**    | Leia a solicitação, identifique o problema real, questione ambiguidades                  |
| **2. Impacto**     | Quais arquivos? Dependências? Quebra algo existente?                                     |
| **3. Localizar**   | Use as ferramentas de busca e leitura disponíveis, preferindo `rg`. Leia antes de editar |
| **4. Reutilizar**  | Verifique `ui/`, `hooks/`, `lib/`, `data/` antes de criar algo novo                      |
| **5. Implementar** | Mínimo de mudanças. Siga padrões (seção 12)                                              |
| **6. Validar**     | `build` + `lint` + `test:run` + `tsc --noEmit` + `format:check`                          |
| **7. Revisar**     | Faça revisão manual com `git diff`. Remova `console.log`                                 |
| **8. Commitar**    | Conventional Commits. Atômico e descritivo                                               |
| **9. PR**          | Template da seção 8.4                                                                    |
| **10. Limpar**     | Excluir branches local e remota após merge                                               |

---

## 5. Workflow Obrigatório

```
RECEBER TAREFA → ANALISAR CONTEXTO → git pull origin main
→ git checkout -b tipo/descricao → IMPLEMENTAR → npm run build
→ npm run lint → npm run test:run → npx tsc --noEmit → npm run format:check
→ REVISAR DIFF → COMMIT → git push -u origin branch → CRIAR PR → MERGE (CI verde)
→ git checkout main && git pull → git branch -d branch
→ git push origin --delete branch
```

### 5.1 Receber Tarefa

Leia, interprete e confirme com o usuário.

### 5.2 Analisar Contexto

Use as ferramentas de busca e leitura disponíveis para entender o estado do código. Prefira
`rg` para localizar arquivos e conteúdo.

### 5.3 Atualizar Main

```bash
git checkout main && git pull origin main
```

Nunca trabalhe em `main` desatualizada.

### 5.4 Criar Branch

```bash
git checkout -b tipo/descricao-curta
```

Siga a nomenclatura da [seção 6.3](#63-nomenclatura-de-branches).

### 5.5 Implementar

Siga os padrões da seção 12.

### 5.6 Executar Build

```bash
npm run build   # Zero erros; investigue novos warnings
```

### 5.7 Executar Lint

```bash
npm run lint    # Zero erros, zero warnings
```

### 5.8 Executar Testes

```bash
npm run test:run   # 100% passando
```

### 5.9 Revisar Diff

```bash
git diff        # Apenas arquivos esperados alterados
```

Faça uma revisão manual adicional com `git diff`.

### 5.10 Commit

```bash
git add <arquivos>
git commit -m "tipo(escopo): descrição concisa"
```

### 5.11 Push

```bash
git push -u origin nome-da-branch
```

### 5.12 Criar PR

Siga o template (seção 8.4).

### 5.13 Merge

Após CI verde.

### 5.14–5.16 Limpeza

```bash
git checkout main && git pull origin main
git branch -d nome-da-branch
git push origin --delete nome-da-branch
```

---

## 6. Workflow Git

### 6.1 Modelo: GitHub Flow

Apenas `main` (estável, sempre deployável) + branches de curta duração.

```
main ────┬──── feat/abc ── PR ── merge ──► main
         └──── fix/xyz ──── PR ── merge ──► main
```

### 6.2 Regras

- **PR obrigatório** para qualquer alteração em `main`
- **Nunca commitar diretamente na `main`**
- **Nunca force push**

### 6.3 Nomenclatura de Branches

Use **kebab-case**, máx 50 caracteres, em português.

| Tipo     | Prefixo     | Exemplos                                                                                |
| -------- | ----------- | --------------------------------------------------------------------------------------- |
| Feature  | `feat/`     | `feat/adiciona-filtro-projetos`, `feat/hero-parallax`, `feat/modal-confirmacao-contato` |
| Fix      | `fix/`      | `fix/menu-mobile-nao-fecha`, `fix/alinhamento-hero`, `fix/rota-404-redireciona`         |
| Hotfix   | `hotfix/`   | `hotfix/corrige-500-contato`, `hotfix/env-vazia-producao`                               |
| Refactor | `refactor/` | `refactor/extrai-hook-useProjects`, `refactor/simplifica-logica-filtro`                 |
| Release  | `release/`  | `release/v1.2.0`, `release/v2.0-rc1`                                                    |
| Docs     | `docs/`     | `docs/atualiza-readme-status`, `docs/adiciona-agents`, `docs/atualiza-cv-data`          |
| Chore    | `chore/`    | `chore/atualiza-deps-react`, `chore/remove-logs`, `chore/configura-husky`               |
| Test     | `test/`     | `test/adiciona-cobertura-button`, `test/cobre-edge-cases-projetos`                      |
| Perf     | `perf/`     | `perf/otimiza-lazy-load-images`, `perf/reduz-bundle-icons`                              |
| Style    | `style/`    | `style/ajusta-espacamento-section`, `style/padroniza-cores-accent`                      |

---

## 7. Commits (Conventional Commits)

### 7.1 Formato

```
tipo(escopo): descrição (≤ 72 caracteres)

[corpo — explica o porquê]

[rodapé — BREAKING CHANGE ou issues]
```

### 7.2 Tipos

| Tipo       | Quando usar                             | Exemplo                                           |
| ---------- | --------------------------------------- | ------------------------------------------------- |
| `feat`     | Nova funcionalidade                     | `feat(projects): adiciona filtro por tecnologia`  |
| `fix`      | Correção de bug                         | `fix(navbar): menu sobrepondo conteúdo no mobile` |
| `docs`     | Documentação                            | `docs(readme): atualiza comandos de instalação`   |
| `style`    | Formatação, CSS (sem mudar lógica)      | `style(button): ajusta padding do outline`        |
| `refactor` | Mudança interna sem mudar comportamento | `refactor(hooks): extrai lógica para hook`        |
| `perf`     | Melhoria de performance                 | `perf(images): adiciona lazy loading nas imagens` |
| `test`     | Testes                                  | `test(contact): cobre validação de formulário`    |
| `build`    | Build system ou dependências            | `build(deps): atualiza next para 16.3.0`          |
| `ci`       | CI/CD                                   | `ci(actions): adiciona cache ao workflow`         |
| `chore`    | Manutenção geral                        | `chore: remove console.log de debug`              |
| `revert`   | Reversão de commit                      | `revert: volta commit abc1234 que quebrou build`  |

### 7.3 Regras

- **Imperativo:** "adiciona", não "adicionado" nem "adicionando"
- **Linha ≤ 72 caracteres**
- **Escopo opcional** mas recomendado
- **Corpo separado** por linha em branco — explica **porquê** e **como**

### 7.4 Exemplos

```bash
# Feature
git commit -m "feat(hero): adiciona efeito parallax no background"

# Feature com corpo
git commit -m "feat(projects): adiciona filtro por tecnologia

Adiciona dropdown para filtrar projetos por stack.
Usa estado URL para permitir compartilhamento do filtro aplicado."

# Fix
git commit -m "fix(mobile): corrige scroll lock ao abrir menu"

# Docs
git commit -m "docs(readme): atualiza comandos de instalação"

# Style
git commit -m "style(button): padroniza padding das variantes"

# Refactor
git commit -m "refactor: extrai função cn para lib/utils"

# Perf
git commit -m "perf(images): adiciona lazy loading nos projetos"

# Test
git commit -m "test(button): adiciona teste para variante outline"

# Build
git commit -m "build(deps): atualiza next para 16.3.0"

# CI
git commit -m "ci(actions): adiciona cache para acelerar build"

# Chore
git commit -m "chore: remove console.log e comentários temporários"

# Revert
git commit -m "revert: volta commit abc1234 que quebrou build"

# Breaking change
git commit -m "feat: migra seções para server components

BREAKING CHANGE: Hero e About agora são server components.
Props de cliente foram removidas — use data attributes."
```

---

## 8. Pull Request

### 8.1 Título

```
tipo(escopo): descrição concisa no presente do indicativo (≤ 72 caracteres)
```

Exemplo: `feat(portfolio): adiciona prova visual dos sistemas`

### 8.2 Regras de Redação e Densidade Técnica (Gold Standard)

Para garantir máxima clareza para revisores humanos e indexadores de código:

- **Sem emojis nos cabeçalhos ou listas:** Use Markdown puro (`### Features`, `### Fixes`, `### Docs`, `- [x] Feature`). É proibido usar emojis como `✨`, `🐛`, `📝` no corpo ou título do PR.
- **Resumo de alta densidade (1 a 3 frases):** Descreva o que foi entregue citando nominalmente os módulos, componentes, páginas, rotas ou métricas impactadas. Evite frases genéricas.
- **Verbos de ação na 3ª pessoa do singular:** Inicie os itens do Changelog com verbos no presente do indicativo: _Adiciona_, _Atualiza_, _Corrige_, _Remove_, _Sincroniza_, _Concentra_, _Extrai_.
- **Como Testar reprodutível:** Comece sempre com o comando de execução (`1. Rode npm run dev.`) e indique as rotas exatas (ex: `/projetos/manutflow`, `/projetos/helpflow`, etc.) ou interações exatas para validar a entrega.
- **Tipo de Mudança vertical e limpo:** Liste uma opção por linha, sem emojis, marcando com `[x]` apenas os tipos aplicáveis ao PR.
- **Validação real antes de marcar o Checklist:** O agente DEVE executar cada comando do checklist no terminal e confirmar saída limpa (exit code 0) antes de marcar `[x]`.

### 8.3 Changelog

Agrupe apenas pelas categorias presentes no PR, em texto limpo:

```markdown
### Features

- Adiciona hero com prova visual dos sistemas
- Atualiza os cards com novas capturas

### Docs

- Atualiza o screenshot do README
```

### 8.4 Template Oficial

```markdown
## Resumo

<!-- 1 a 3 frases diretas explicando o que mudou, quais componentes/rotas foram afetados e o impacto. -->

## Tipo de Mudança

- [ ] Feature
- [ ] Fix
- [ ] Refactor
- [ ] Docs
- [ ] Test
- [ ] Chore

## Changelog

### Features

- <!-- Verbo no presente + entrega objetiva -->

## Como Testar

1. Rode `npm run dev`.
2. Abra `<!-- rota ou página -->` e confira `<!-- comportamento esperado -->`.

## Checklist

- [ ] Build passa (`npm run build`)
- [ ] Lint passa (`npm run lint`)
- [ ] Testes passam (`npm run test:run`)
- [ ] TypeScript sem erros (`npx tsc --noEmit`)
- [ ] Formatação OK (`npm run format:check`)
- [ ] Apenas arquivos do escopo alterados
```

### 8.5 Exemplo Real de Referência (Gold Standard)

Título: `feat(portfolio): adiciona prova visual dos sistemas`

```markdown
## Resumo

Adiciona prova visual dos sistemas na home, com hero e cards usando capturas reais, e atualiza as capturas de ManutFlow, HelpFlow, DevLinks, Lista de Mercado e Crypto Dashboard. Também atualiza o screenshot do README.

## Tipo de Mudança

- [x] Feature
- [x] Docs

## Changelog

### Features

- Adiciona hero com prova visual dos sistemas
- Atualiza os cards com novas capturas
- Atualiza as capturas dos cases ManutFlow e HelpFlow
- Atualiza Lista de Mercado e Crypto Dashboard para as novas imagens

### Docs

- Atualiza o screenshot do README

## Como Testar

1. Rode `npm run dev`.
2. Abra a home e confira o hero e os cards de projetos.
3. Abra `/projetos/manutflow` e `/projetos/helpflow`.
4. Confira os cards de DevLinks, Lista de Mercado e Crypto Dashboard.
5. Verifique o screenshot atualizado no README.

## Checklist

- [x] Build passa (`npm run build`)
- [x] Lint passa (`npm run lint`)
- [x] Testes passam (`npm run test:run`)
- [x] TypeScript sem erros (`npx tsc --noEmit`)
- [x] Formatação OK (`npm run format:check`)
- [x] Apenas arquivos do escopo alterados
```

---

## 9. Checklists

### 9.1 Antes do Commit

- [ ] Mudança atômica (uma responsabilidade)?
- [ ] Apenas arquivos relevantes alterados?
- [ ] Sem `console.log`, `debugger`, `TODO:`?
- [ ] Código segue padrões da seção 12?
- [ ] Componentes existentes reutilizados quando possível?
- [ ] Mensagem de commit segue Conventional Commits?

### 9.2 Antes do Push

- [ ] `npm run build` passou?
- [ ] `npm run lint` passou?
- [ ] `npm run test:run` passou?
- [ ] `npx tsc --noEmit` passou?
- [ ] `npm run format:check` passou?
- [ ] `git diff` contém apenas o esperado?

### 9.3 Antes do PR

- [ ] Checklist 9.2 completo (todos os comandos executados no terminal com exit code 0)
- [ ] Título no formato `tipo(escopo): descrição` (sem emojis)?
- [ ] Resumo de alta densidade (1 a 3 frases) citando módulos/rotas afetados?
- [ ] Tipo de Mudança vertical e sem emojis?
- [ ] Changelog preenchido sem emojis e com verbos na 3ª pessoa do presente?
- [ ] Passos para teste claros e reprodutíveis (iniciando com `1. Rode npm run dev.`)?

### 9.4 Antes do Merge

- [ ] CI Pipeline verde?
- [ ] Sem conflitos com `main`?
- [ ] Branch atualizado com `main`?

### 9.5 Após Merge

- [ ] `git checkout main && git pull`
- [ ] `git branch -d nome-da-branch`
- [ ] `git push origin --delete nome-da-branch`

---

## 10. Stack e Configuração

### 10.1 Stack Oficial

| Camada          | Tecnologia                                      |
| --------------- | ----------------------------------------------- |
| **Framework**   | Next.js 16.x (App Router, Turbopack)            |
| **Linguagem**   | TypeScript strict (ES2022), React 19.2          |
| **Estilização** | Tailwind CSS 3.x (dark mode: `class`)           |
| **Testes**      | Vitest + React Testing Library (jsdom, globals) |
| **Lint/Format** | ESLint (flat config) + Prettier                 |
| **Git Hooks**   | Husky + lint-staged                             |
| **CI**          | GitHub Actions (`.github/workflows/ci.yml`)     |
| **Utilitários** | `cva`, `clsx`, `tailwind-merge`                 |
| **Analytics**   | `@vercel/analytics`                             |

**NOTA:** O projeto **não** utiliza TanStack Query, Axios, Cypress nem nenhuma biblioteca de estado global. Elas foram deliberadamente omitidas por não serem necessárias (sem chamadas HTTP complexas, sem estado global compartilhado). Testes E2E (Cypress) não estão configurados — se necessário no futuro, será adicionado.

### 10.2 Configurações Críticas

```jsonc
// tsconfig.json
{ "compilerOptions": { "target": "ES2022", "strict": true, "paths": { "@/*": ["./src/*"] } } }
```

```jsonc
// .prettierrc
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "endOfLine": "auto",
}
```

```js
// eslint.config.mjs — flat config do eslint-config-next@16 (exports nativos)
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettierConfig from 'eslint-config-prettier/flat';

export default [
  {
    ignores: ['.next/**', 'node_modules/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts'],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
  prettierConfig,
];
```

> ⚠️ O `eslint-config-next@16` exporta configs flat nativas — `FlatCompat` (`@eslint/eslintrc`) não funciona mais aqui.

### 10.3 Scripts

| Comando                 | Descrição                             |
| ----------------------- | ------------------------------------- |
| `npm run dev`           | Next.js dev server                    |
| `npm run build`         | Next.js build (Turbopack)             |
| `npm start`             | Server com build gerado               |
| `npm run lint`          | ESLint                                |
| `npm run lint:fix`      | ESLint auto-fix                       |
| `npm run format`        | Prettier — formatar                   |
| `npm run format:check`  | Prettier — verificar                  |
| `npm run test`          | Vitest (watch)                        |
| `npm run test:run`      | Vitest (run once)                     |
| `npm run test:coverage` | Vitest com cobertura (threshold ≥80%) |
| `npm run test:watch`    | Vitest (watch interativo)             |
| `npm run analyze`       | Build com bundle analyzer             |

---

## 11. Estrutura do Projeto

```
tharcioport/
└── src/
    ├── app/
    │   ├── components/
    │   │   ├── sections/   # Hero, Projects, Process, Capabilities, About, Contact, ProjectCaseStudy
    │   │   ├── ui/         # Button, Pill, Metric, Section, SectionHeader, Icons,
    │   │   │               # BrowserFrame, ProjectScreenShowcase, CopyEmailButton, ReadingProgressBar
    │   │   ├── Navbar.tsx, NavbarClient.tsx, MobileNav.tsx, Footer.tsx, BackToTop.tsx
    │   │   ├── LanguageProvider.tsx, LanguageSwitcher.tsx
    │   │   ├── ThemeProvider.tsx, ThemeSwitcher.tsx, ClientAnalytics.tsx
    │   │   └── __tests__/
    │   ├── hooks/           # useActiveSection, useLanguage
    │   ├── layout.tsx       # RootLayout (SEO, Schema.org, fontes)
    │   ├── page.tsx         # Home (Hero → Projects → Process → ... → Contact)
    │   ├── error.tsx        # Error boundary
    │   ├── not-found.tsx    # Página 404
    │   ├── globals.css      # Tailwind directives, tokens CSS e estilos globais
    │   ├── opengraph-image.tsx, robots.ts, sitemap.ts
    │   └── projetos/[slug]/ # Case study + opengraph-image por projeto
    ├── data/                # capabilities, constants, experience, projects
    │   ├── i18n/            # dictionaries (PT/EN), types, index
    │   └── __tests__/
    └── lib/
        └── utils.ts         # cn()
```

---

## 12. Padrões de Código

### 12.1 Componentes React

**Regras de `'use client'`:**

- Use **apenas** quando necessário (hooks, eventos, interatividade)
- Componentes são Server Components por padrão, inclusive em `ui/`
- Use `'use client'` somente quando hooks, eventos ou APIs do navegador exigirem
- Prefira receber dados como props (server→client)

**Estado atual das seções:** todas as seções de `sections/` são Client Components porque
consomem `useLanguage()` para alternar PT/EN em tempo de execução sem recarregar a página.
Ao criar uma seção nova, mantenha esse padrão; se a seção não precisar de idioma nem de
interatividade, prefira Server Component.

O padrão server→client já é aplicado em `Navbar.tsx`: ele é um Server Component que apenas
renderiza `NavbarClient`, mantendo scroll spy, tema e menu mobile no bundle do cliente.

**Padrão de componente UI:**

```tsx
const buttonVariants = cva('inline-flex items-center justify-center rounded-control', {
  variants: {
    variant: {
      primary: 'bg-btn-primary text-btn-primary-fg hover:bg-btn-primary-hover',
      outline: 'border border-border-default bg-btn-outline text-btn-outline-fg',
      ghost: 'text-btn-ghost-fg hover:bg-btn-ghost-hover',
    },
    size: {
      sm: 'h-8 px-3 font-mono text-metadata',
      default: 'h-10 px-4 text-body',
      lg: 'h-11 px-5 text-body',
    },
  },
  defaultVariants: { variant: 'primary', size: 'default' },
});

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
  )
);
Button.displayName = 'Button';
```

### 12.2 Hooks

| Hook                    | Descrição                                            | Retorno                        |
| ----------------------- | ---------------------------------------------------- | ------------------------------ |
| `useActiveSection(ids)` | Scroll spy via `IntersectionObserver`                | `string` (id ativo)            |
| `useLanguage()`         | Idioma atual (PT/EN), dicionário `t` e `setLanguage` | `{ language, t, setLanguage }` |

### 12.3 Utilitários

```ts
// Use cn() para classes condicionais em código novo ou modificado.
// extendTailwindMerge registra a escala tipográfica própria (hero, section-title,
// subsection, body, body-lg, metadata) no grupo 'font-size'. Sem isso o twMerge
// trataria text-body como cor e removeria a classe de tamanho.
const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        { text: ['hero', 'section-title', 'subsection', 'body', 'body-lg', 'metadata'] },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}
```

> ⚠️ Ao adicionar um novo token de `fontSize` no `tailwind.config.js`, registre-o também em
> `lib/utils.ts`. Caso contrário, o `twMerge` vai descartar a classe em conflito.

### 12.4 Ícones

Todos os ícones vêm de `@/app/components/ui/Icons` (SVG inline, `aria-hidden` por padrão):

`ArrowRightIcon`, `ArrowUpIcon`, `DocumentIcon`, `MenuIcon`, `CloseIcon`,
`SunIcon`, `MoonIcon`, `MailIcon`, `GithubIcon`, `LinkedinIcon`,
`WhatsappIcon`, `ExternalLinkIcon`, `CheckIcon`, `CopyIcon`, `SearchIcon`,
`ChevronLeftIcon`, `ChevronRightIcon`

> Não existe mais `TechIcons.tsx`: os ícones de tecnologia foram removidos no redesign
> editorial. Tecnologias são representadas pelo componente `Pill` com texto, nunca por logo.
> Ao precisar de um ícone novo, adicione-o em `Icons.tsx` — não crie um arquivo de ícones.

### 12.5 Organização de Imports

```
1. React/Next.js
2. Bibliotecas terceiras
3. Componentes @/app/components
4. Hooks @/app/hooks
5. Dados @/data
6. Utilitários @/lib
7. CSS

(Linha em branco entre grupos)
```

### 12.6 CSS Custom Properties

O projeto usa variáveis CSS em dois papéis distintos:

**1. Fontes** (`next/font/google`, definidas em `layout.tsx`):

```css
--font-geist-sans; /* body e headings */
--font-geist-mono; /* código e metadados */
```

**2. Tokens de tema** (definidos em `globals.css` sob `:root` e `.dark`):

| Grupo de tokens   | Exemplo de valor Tailwind               |
| ----------------- | --------------------------------------- |
| Superfícies       | `bg-page`, `bg-surface-card`            |
| Texto             | `text-text-primary`                     |
| Bordas            | `border-border-default`                 |
| Accent            | `bg-accent`, `text-accent-on-subtle`    |
| Botões            | `bg-btn-primary`, `text-btn-outline-fg` |
| Métrica de layout | `--navbar-height` (via ResizeObserver)  |

**Regra:** Consuma sempre a classe Tailwind gerada pelo token. Nunca escreva `dark:` para
cor — o token já resolve os dois temas. Use `dark:` apenas para casos que não são cor.
Não declare variáveis CSS fora de `globals.css` sem necessidade.

### 12.7 Nomenclatura

| Entidade          | Padrão            | Exemplos                  |
| ----------------- | ----------------- | ------------------------- |
| Componentes       | PascalCase        | `ProjectCard`, `Navbar`   |
| Hooks             | camelCase + `use` | `useActiveSection`        |
| Arquivos de dados | kebab-case        | `capabilities.ts`         |
| Constantes        | UPPER_SNAKE_CASE  | `SECTION_IDS`             |
| Variáveis         | camelCase         | `activeSection`           |
| Tipos/Interfaces  | PascalCase        | `Project`, `Capability`   |
| Pastas            | camelCase         | `sections`, `ui`, `hooks` |

---

## 13. Tipos de Dados

### 13.1 Project

```typescript
type Project = {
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
```

### 13.2 Capability

```typescript
type Capability = {
  title: string;
  description: string;
  technologies: string[];
  usedIn: string[];
};
```

### 13.3 ExperienciaAnterior e CompetenciaAplicada

```typescript
type ExperienciaAnterior = {
  period: string;
  role: string;
  org: string;
  summary: string;
};

type CompetenciaAplicada = {
  title: string;
  description: string;
};
```

`getExperiencias(language)` e `getCompetenciasAplicadas(language)` selecionam PT ou EN.

### 13.4 Constantes

```typescript
EMAIL = 'tharciosantos09@gmail.com';
WHATSAPP_NUMBER = '5531995253423'; // + WHATSAPP_DISPLAY, WHATSAPP_MESSAGE, WHATSAPP_URL
SITE_URL = 'https://tharcio-portfolio.vercel.app';
GITHUB_URL = 'https://github.com/tharciosantos';
LINKEDIN_URL = 'https://www.linkedin.com/in/tharcio-santos-dev/';
RESUME_URL = '/curriculo-tharcio-santos.pdf';
SECTION_IDS = ['projetos', 'processo', 'habilidades', 'sobre-mim', 'contato'] as const;
navLinks = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Processo' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#sobre-mim', label: 'Sobre' },
  { href: '#contato', label: 'Contato', cta: true },
];
```

---

## 14. Estilos e Tema

### 14.1 Tema

- `next-themes` com `attribute="class"` — `defaultTheme="light"`, `enableSystem={false}`
  (o tema inicial é o claro; existe alternância manual, mas não segue a preferência do sistema)
- **Nunca use `dark:` para cor.** Os tokens já resolvem os dois temas via `globals.css`

### 14.2 Cores (tokens semânticos)

A direção visual é **editorial**: acento vermelho sobre neutros. Os valores vivem em
`globals.css` sob `:root` (claro) e `.dark` (escuro) e são expostos no Tailwind.

| Uso                | Classe Tailwind             | Claro                 | Escuro                  |
| ------------------ | --------------------------- | --------------------- | ----------------------- |
| Fundo da página    | `bg-page`                   | `#FFFFFF`             | `#09090B`               |
| Superfície sutil   | `bg-surface-subtle`         | `#F6F8FA`             | `#0E0E11`               |
| Card               | `bg-surface-card`           | `#FFFFFF`             | `#121215`               |
| Superfície elevada | `bg-surface-elevated`       | `#EEF1F5`             | `#18181C`               |
| Texto primário     | `text-text-primary`         | `#0A0D12`             | `#FAFAFA`               |
| Texto secundário   | `text-text-secondary`       | `#475467`             | `#A1A1AA`               |
| Borda              | `border-border-default`     | `rgba(10,13,18,.09)`  | `rgba(255,255,255,.08)` |
| Borda hover        | `border-border-hover`       | `rgba(10,13,18,.20)`  | `rgba(255,255,255,.18)` |
| Accent             | `bg-accent` / `text-accent` | `#B91C1C`             | `#EF4444`               |
| Accent hover       | `text-accent-hover`         | `#991B1B`             | `#F87171`               |
| Accent sutil       | `bg-accent-subtle`          | `rgba(185,28,28,.06)` | `rgba(239,68,68,.10)`   |

**Botões** usam tokens próprios: `btn-primary`, `btn-outline`, `btn-ghost` (cada um com
`*-hover`, `*-active` e `*-fg`). No tema claro o botão primário é escuro; no escuro é claro.

**Seções alternadas** usam a prop `surface` do componente `Section`: `default` (`bg-page`) e
`muted` (`bg-surface-subtle`).

> Não existem mais `light-bg`, `dark-bg`, `light-card`, `dark-card`, `border-light`,
> `border-dark`, `primary-text`, `secondary-text` nem `accent-light`.

### 14.3 Fontes

- **Body:** Geist Sans (`var(--font-geist-sans)`)
- **Heading:** Geist Sans (`var(--font-geist-sans)`)
- **Mono:** Geist Mono (`var(--font-geist-mono)`, com `preload: false`)
- Carregadas via `next/font/google` em `layout.tsx`

**Escala tipográfica** (5 níveis, definidos em `tailwind.config.js`):

| Classe                  | Tamanho                         | Uso                             |
| ----------------------- | ------------------------------- | ------------------------------- |
| `text-hero`             | `clamp(2.5rem, 5.2vw, 4rem)`    | H1 do Hero e dos cases          |
| `text-section-title`    | `clamp(1.625rem, 3vw, 2.25rem)` | H2 das seções                   |
| `text-subsection`       | `1.25rem`                       | H3 dentro de uma seção          |
| `text-body` / `body-lg` | `1rem`                          | Corpo de texto                  |
| `text-metadata`         | `0.75rem`                       | Rótulos mono, datas, contadores |

Pesos são contidos (500 nos títulos) com tracking negativo. Não use `text-[Npx]` avulso.

### 14.4 Movimento

Não há animações de entrada declarativas no `tailwind.config.js`. O movimento é restrito a
**transições de 150ms em hover e foco** (`cubic-bezier(0.2, 0, 0, 1)`), aplicadas
globalmente a `a` e `button` em `globals.css`.

| Contexto                     | Duração | Propriedades                                           |
| ---------------------------- | ------- | ------------------------------------------------------ |
| Links e botões               | 150ms   | `background-color`, `border-color`, `color`, `opacity` |
| Setas de CTA (grupo `group`) | 150ms   | `transform` (`translate-x-0.5`)                        |
| Menu mobile                  | 180ms   | `opacity`                                              |
| Barra de progresso           | 150ms   | `transform: scaleX`                                    |

> As animações `fade-in`, `fade-up`, `fade-down`, `scale-x-in` e `ping` foram removidas
> na migração para a estética editorial. Não as reintroduza sem necessidade.

---

## 15. Animações e Hooks

### 15.1 prefers-reduced-motion

Quando o usuário pede menos movimento, a regra global em `globals.css` zera
`animation-duration`, `animation-iteration-count`, `transition-duration` e `scroll-behavior`.
Scroll suave só é ativado sob `prefers-reduced-motion: no-preference`.

### 15.2 Entrada de conteúdo

Não há animação de entrada: o conteúdo aparece direto no primeiro paint. Isso mantém o
LCP baixo e evita CLS. A única animação contínua é a barra de progresso de leitura
(`ReadingProgressBar`), que usa `transform: scaleX` para não disparar layout.

### 15.3 useActiveSection

```ts
function useActiveSection(ids: readonly string[]): string {
  // rootMargin: '-40% 0px -55% 0px'
  // Retorna id da seção visível
}
```

O `NavbarClient` registra `SECTION_IDS` mais `home` e usa o retorno para marcar
`aria-current="location"` no link ativo.

### 15.4 useLanguage

```ts
function useLanguage(): {
  language: 'pt' | 'en';
  t: Dictionary;
  setLanguage: (l: Language) => void;
};
```

Consulta o `LanguageProvider`, que persiste a escolha e atualiza `lang` do documento.
É o motivo pelo qual todas as seções são Client Components.

---

## 16. Regras para IA

### 16.1 Regras Absolutas

| #   | Regra                                               | Motivo                     |
| --- | --------------------------------------------------- | -------------------------- |
| 1   | Nunca alterar código **fora do escopo**             | Cada mudança custa revisão |
| 2   | Nunca atualizar dependências sem autorização        | Pode quebrar build         |
| 3   | Nunca modificar config do projeto sem autorização   | CI valida configurações    |
| 4   | Nunca fazer alterações **cosméticas**               | Polui diff                 |
| 5   | Nunca misturar refactor com feature no mesmo commit | Viola atomicidade          |
| 6   | Nunca fazer **force push**                          | Destrói histórico          |
| 7   | Nunca trabalhar diretamente na `main`               | Exceto docs autorizados    |
| 8   | Nunca ignorar CI — se falhar, **corrija**           | CI é a verdade             |

### 16.2 Regras Obrigatórias

| #   | Regra                                                                                                   |
| --- | ------------------------------------------------------------------------------------------------------- |
| 1   | Sempre revisar `git diff` antes de commitar                                                             |
| 2   | Sempre remover `console.log` e comentários temporários                                                  |
| 3   | Sempre preservar a arquitetura existente                                                                |
| 4   | Sempre reutilizar componentes existentes                                                                |
| 5   | Sempre preferir mudanças pequenas                                                                       |
| 6   | Sempre explicar decisões importantes no PR                                                              |
| 7   | Usar `cn()` para classes condicionais em código novo ou modificado; classes estáticas podem ser strings |
| 8   | Usar `cva` em sistemas reutilizáveis de variantes de estilo                                             |

---

## 17. O que NUNCA Fazer

- **NUNCA** modificar `tsconfig.json`, `tailwind.config.js`, `next.config.mjs`, `eslint.config.mjs`
- **NUNCA** modificar `.github/workflows/ci.yml`, `.husky/pre-commit`, `vitest.config.ts`
- **NUNCA** rodar `npm install`/`uninstall` ou `npm audit fix` sem autorização
- **NUNCA** fazer `git push --force` ou `git push --force-with-lease`
- **NUNCA** commitar na `main` diretamente
- **NUNCA** misturar tipos de mudança no mesmo commit
- **NUNCA** deixar `console.log`, `debugger`, `TODO:`, `FIXME:` no código
- **NUNCA** ignorar erros TypeScript (`strict: true` está ativo)
- **NUNCA** introduzir dependências para algo que o código atual já resolve
- **NUNCA** criar componente novo se um existente pode ser estendido
- **NUNCA** remover props ou alterar interfaces sem atualizar consumidores
- **NUNCA** desativar regras de lint sem justificativa documentada

---

## 18. Validação e Qualidade

### 18.1 Validação Obrigatória

```bash
npx tsc --noEmit       # 1° — tipos
npm run format:check   # 2° — formatação (Prettier)
npm run lint           # 3° — qualidade (ESLint)
npm run test:run       # 4° — comportamento (Vitest)
npm run build          # 5° — build (mais lento)
```

### 18.2 CI Pipeline

Executado em push/PR para `main` (Node `>=22.23.4`):

**Job 1 — quality:**

1. `npm ci` · 2. `npm run format:check` · 3. `npm run lint` · 4. `npx tsc --noEmit`

**Job 2 — build-and-test** (após quality):

1. `npm run test:coverage` · 2. `npm run build` (com cache do `.next`)

**Thresholds de cobertura** (`vitest.config.ts`, provider `v8`):

| Métrica    | Mínimo | Atual |
| ---------- | ------ | ----- |
| Statements | 80%    | ~93%  |
| Branches   | 75%    | ~84%  |
| Functions  | 75%    | ~94%  |
| Lines      | 80%    | ~95%  |

Ficam fora da cobertura por decisão de config: `layout.tsx`, `page.tsx`, `error.tsx`,
`not-found.tsx`, `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, `ClientAnalytics.tsx`
e `ThemeProvider.tsx`.

### 18.3 Husky + lint-staged

- **pre-commit:** `npx lint-staged` (ESLint `--fix` + Prettier em `*.{js,jsx,ts,tsx}`; Prettier em `*.{css,json,md,yml,yaml}`)

### 18.4 Quando Usar Cada Tipo de Teste

| Tipo           | Ferramenta                | Quando usar                                                                                  |
| -------------- | ------------------------- | -------------------------------------------------------------------------------------------- |
| **Unitário**   | Vitest + RTL              | Testar componentes, hooks, funções utilitárias e dados no nível de unidade                   |
| **Integração** | Vitest + RTL              | Testar interações entre componentes (ex: formulário + validação)                             |
| **E2E**        | Cypress (não configurado) | Testar fluxos completos do usuário. Adicionar **apenas** quando houver necessidade explícita |

**Testes manuais:** Execute `npm run dev` e verifique visualmente a mudança no navegador. Foco em: renderização correta, responsividade (mobile/desktop), tema light/dark e comportamento de animações.

---

## 19. Performance

### 19.1 Boas Práticas

- **Bundler:** **Turbopack** (padrão do Next 16) — sem config customizada de bundler
- **Imagens:** formatos `.avif`/`.webp` (configurado), `loading="lazy"` abaixo da dobra
- **Bundle:** prefira dynamic imports; evite imports grandes desnecessários
- **Re-renders:** evite `useEffect` desnecessário; prefira estado derivado
- **CSS:** sem `experimental.optimizeCss` (a opção não está em `next.config.mjs`)
- **Console:** `removeConsole` em produção com `{ exclude: ['error'] }` (preserva `console.error` do `error.tsx`)
- **Compressão:** `compress: true` ativo

### 19.2 Métricas Alvo

- Lighthouse: Performance ≥ 95 · Acessibilidade ≥ 95 · Práticas ≥ 95 · SEO ≥ 95
- FCP < 1.5s · LCP < 2.5s · CLS < 0.1

---

## 20. Segurança, SEO e Acessibilidade

### 20.1 Segurança

- `poweredByHeader: false` (remove `X-Powered-By: Next.js`)
- Contato via `mailto` e cópia de e-mail, sem formulário ou processamento de entrada
- Sem secrets no código — use variáveis de ambiente
- CI com `contents: read` (menor privilégio)

### 20.2 SEO

- Metadata completa em `layout.tsx`: title (`%s | Tharcio Santos`), description, keywords, Open Graph, Twitter cards
- Schema.org JSON-LD: Person, WebSite, ProfilePage
- Sitemap (`sitemap.ts`) + Robots (`robots.ts`)
- OG image estática pré-gerada no build (`opengraph-image.tsx`, rota `○`)

### 20.3 Acessibilidade

- **Skip link:** `.skip-link` ao receber foco
- **Focus-visible:** anel de foco com `ring-accent` e `ring-offset-page` (o offset acompanha o tema)
- **Reduced motion:** animações desativadas em `prefers-reduced-motion: reduce`
- **ARIA:** labels e atributos em componentes interativos
- **Scrollbar customizada:** webkit (claro/escuro)

---

## 21. Consistência de Conteúdo

| Regra           | Valor                                                                     |
| --------------- | ------------------------------------------------------------------------- |
| Conclusão ADS   | **julho de 2027**                                                         |
| ManutFlow       | **publicado, com demo** (projeto próprio)                                 |
| HelpFlow        | **publicado, com demo** (projeto próprio)                                 |
| Cargo           | **Desenvolvedor Full Stack Júnior** (em busca de estágio ou vaga júnior)  |
| Localização     | **Caeté, Minas Gerais**                                                   |
| Disponibilidade | **Presencial ou híbrido em BH e região metropolitana; remoto como opção** |
| Nível de inglês | **Básico — leitura de documentação técnica**                              |
| Idioma conteúdo | Português (BR) com versão EN completa em `data/i18n`                      |
| Idioma código   | Inglês                                                                    |

**Superfícies a verificar:** README.md, AGENTS.md, código fonte, currículo, GitHub, LinkedIn.

> A disponibilidade deve aparecer como **presencial ou híbrido em BH e região
> metropolitana, ou remoto** em todas as superfícies. Não exigir presença fora da região
> metropolitana de BH no Hero, no Contato ou na Sobre — o Hero exibe `Caeté, MG · BH,
região metropolitana e remoto`, com a base geográfica e as modalidades.

---

## 22. Troubleshooting

### 22.1 Build Falha

```
Possíveis causas:
1. Erro de tipo → npx tsc --noEmit
2. Import inexistente → verifique caminhos
3. Módulo não encontrado → npm ci
4. Classe Tailwind inválida → verifique tailwind.config.js
```

### 22.2 Lint Falha

```
1. Variável não utilizada → remova ou use
2. Import não utilizado → remova
3. Hook com deps incorretas → ajuste array
4. any explícito → substitua pelo tipo
```

### 22.3 Testes Falham

```
1. Snapshot desatualizado → atualize
2. Componente mudou de interface → atualize testes
3. Mock desatualizado → atualize
4. Timezone-dependente → vi.setSystemTime()
```

### 22.4 CI Falha

```
1. Husky bloqueou → npx lint-staged manual
2. Formatação → npm run format
3. TypeScript falha no CI mas não local → npx tsc --noEmit
4. Teste local passa, CI falha → verifique ambiente (Node, OS)
```

### 22.5 Git

```
git push rejeitado → git merge main (resolver conflitos)
Force push bloqueado → git pull --rebase
Husky rejeitou commit → corrija lint/formatação
```

---

## 23. Exemplos Completos

### 23.1 Adicionar Projeto ao Portfólio

**Tarefa:** Adicionar um projeto chamado "TaskFlow"

**Branch:** `feat/adiciona-projeto-taskflow`

**Commits:**

```
feat(projects): adiciona TaskFlow à lista de projetos
test(projects): adiciona teste de sanidade para novos projetos
```

**Arquivos:** `src/data/projects.ts` + `src/data/__tests__/projects.test.ts`

**PR:**

```markdown
## Resumo

Adiciona o projeto TaskFlow à lista de projetos em destaque na home (`src/data/projects.ts`) e inclui cobertura de testes de sanidade (`src/data/__tests__/projects.test.ts`).

## Tipo de Mudança

- [x] Feature
- [x] Test

## Changelog

### Features

- Adiciona TaskFlow (featured) aos projetos

### Tests

- Adiciona teste de sanidade para validação do novo projeto

## Como Testar

1. Rode `npm run dev`.
2. Abra a home e role até a seção `#projetos` ("Projetos em Destaque").
3. Confira o card do projeto TaskFlow no grid.

## Checklist

- [x] Build passa (`npm run build`)
- [x] Lint passa (`npm run lint`)
- [x] Testes passam (`npm run test:run`)
- [x] TypeScript sem erros (`npx tsc --noEmit`)
- [x] Formatação OK (`npm run format:check`)
- [x] Apenas arquivos do escopo alterados
```

### 23.2 Corrigir Bug Mobile

**Tarefa:** Menu mobile não fecha ao clicar em link

**Branch:** `fix/menu-mobile-fecha-ao-clicar-link`

**Commit:** `fix(mobile): fecha menu ao clicar em link de navegação`

**Arquivo:** `src/app/components/MobileNav.tsx`

**Mudança:**

```tsx
// ANTES
<button onClick={() => setOpen(false)}>{link.label}</button>

// DEPOIS
<button onClick={() => { setOpen(false); router.push(link.href); }}>
  {link.label}
</button>
```

### 23.3 Refatorar Hook

**Tarefa:** Extrair scroll spy para hook

**Branch:** `refactor/extrai-hook-useActiveSection`

**Commits:**

```
refactor(hooks): extrai useActiveSection do Navbar para hook próprio
```

**Arquivos:** `src/app/hooks/useActiveSection.ts` (novo) + `Navbar.tsx` (simplificado)

---

## 24. Fluxograma ASCII

```
╔══════════════════════════════════════════════════════════╗
║        CICLO COMPLETO DE DESENVOLVIMENTO                ║
╚══════════════════════════════════════════════════════════╝

                  ┌─────────────┐
                  │  TAREFA     │
                  └──────┬──────┘
                         ▼
                  ┌─────────────┐
                  │  CONTEXTO   │
                  └──────┬──────┘
                         ▼
                  ┌─────────────┐
           ┌──────┤ git pull    ├──────┐
           │      │   main      │      │
           ▼      └──────┬──────┘      ▼
    ┌──────────┐         ▼        ┌──────────┐
    │ feat/    │  ┌────────────┐  │ refactor/│
    │ branch   │  │ fix/branch │  │  branch  │
    └────┬─────┘  └─────┬──────┘  └────┬─────┘
         └──────────────┼──────────────┘
                        ▼
                 ┌──────────────┐
                 │ IMPLEMENTAR  │
                 │  (mínimo)    │
                 └──────┬───────┘
                        ▼
          ┌─────────────┼─────────────┐
          ▼             ▼             ▼
   ┌──────────┐  ┌──────────┐  ┌──────────┐
   │  BUILD   │  │  LINT    │  │  TESTES  │
   └────┬─────┘  └────┬─────┘  └────┬─────┘
        └──────────────┼──────────────┘
                       ▼
                ┌──────────────┐
                │  REVISAR     │
                │  (diff +     │
                │   reviewer)  │
                └──────┬───────┘
                       ▼
                ┌──────────────┐
                │   COMMIT     │
                └──────┬───────┘
                       ▼
                ┌──────────────┐
                │    PUSH      │
                └──────┬───────┘
                       ▼
                ┌──────────────┐
                │   CRIAR PR   │
                └──────┬───────┘
                       ▼
                ┌──────────────┐
                │  CI VERDE?   │
                └──────┬───────┘
                    ┌──┴──┐
                    │     │
                    ▼     ▼
              ┌────────┐  ┌──────────┐
              │ MERGE  │  │ CORRIGIR │◄────┐
              └────┬───┘  └─────┬────┘     │
                   ▼            │          │
            ┌────────────┐      │          │
            │ git pull   │◄─────┘          │
            │   main     │                 │
            └──────┬─────┘                 │
                   ▼                       │
            ┌────────────┐                 │
            │ DEL BRANCH │◄────────────────┘
            │ local +    │
            │  remota    │
            └────────────┘
```

---

> **Versão 2.5** · Fonte única de verdade para agentes de IA · Mantido por Tharcio Santos
>
> | Versão | Data     | Mudanças                                                                                                                                                  |
> | ------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1.0    | —        | Documentação inicial do projeto                                                                                                                           |
> | 2.0    | Jul/2026 | Manual operacional completo para agentes de IA                                                                                                            |
> | 2.1    | Ago/2026 | Alinha stack à migração Next 16 (Turbopack), flat config do ESLint, CI com cobertura e pre-commit com lint                                                |
> | 2.2    | Set/2026 | Corrige divergências: fontes (Geist Sans/Mono), paleta (carmesim #B91C1C), tipos (kind sem 'building'), SECTION_IDS (sem 'experiencia'), ícones completos |
> | 2.3    | Out/2026 | Refina padrão de Pull Request com template limpo sem emojis, inclusão de verificação de formatação/tipos no checklist e exemplo Gold Standard             |
> | 2.4    | Nov/2026 | Sincroniza com o redesign: tokens semânticos, tipografia, movimento, tema claro padrão, cobertura real e disponibilidade                                  |
> | 2.5    | Nov/2026 | Sincroniza a escala hero do §14.3 com o tailwind.config.js (`clamp` máx. 4rem, 64px em 1440)                                                              |
