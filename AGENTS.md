# AGENTS.md — Meu Portfólio

## Visão Geral

- Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript `strict`, Tailwind CSS 3 (tema escuro único `#0b0b0c` + `system-ui, sans-serif`), Vitest + React Testing Library, `@vercel/analytics`.
- Deliberadamente sem: `next-themes`, Google Fonts, TanStack Query, Axios, bibliotecas de animação/3D ou libs de estado global.
- Node: `>=22.23.4`.

## Comandos de Validação

Rodar nesta ordem antes de commitar/abrir PR:

```bash
npx tsc --noEmit       # 1. Tipos
npm run format:check   # 2. Prettier
npm run lint           # 3. ESLint
npm run test:coverage  # 4. Vitest com cobertura
npm run build          # 5. Build Next.js
```

- Cobertura mínima no CI (`vitest.config.ts`): Statements ≥ 80%, Branches ≥ 75%, Functions ≥ 75%, Lines ≥ 80%.
- Dev: `npm run dev` | Fix lint/format: `npm run lint:fix`, `npm run format`.

## Guardrails Críticos

- **Não alterar sem autorização:** `tsconfig.json`, `tailwind.config.js`, `next.config.mjs`, `eslint.config.mjs`, `.github/workflows/ci.yml`, `.husky/pre-commit`, `vitest.config.ts`.
- **Não rodar sem autorização:** `npm install`, `npm uninstall`, `npm audit fix`.
- **Git:** nunca commitar direto na `main`, nunca usar `--force` / `--force-with-lease`; mensagens de commit e títulos/descrições de PR devem ser sempre em **português (PT-BR)** com acentuação correta.
- **ESLint:** `eslint-config-next@16` usa flat config nativa (`FlatCompat` não funciona aqui).

## Convenções do Projeto

- Código em inglês; conteúdo em PT-BR com espelho completo em EN (`src/data/i18n/` e `src/data/globe.ts`), incluindo textos dinâmicos e `aria-label`s.
- Fonte única de contagens de testes em `src/data/testCounts.ts` (usada nos cards e estudos de caso, sem mencionar quantidade de arquivos ou suítes).
- Usar `cn()` (`src/lib/utils.ts`) para classes condicionais e `cva` para variantes reutilizáveis.
- Navegação de âncoras da Home deve usar `scrollToSection()` (`src/lib/utils.ts`) para permitir rolagem repetida sem fixar hash na URL.
- Respeitar `prefers-reduced-motion: reduce` em animações, nos canvas (`NameCanvas` e `ToolsGlobeCanvas`), no auto-avanço de `Process` e na entrada escalonada de `Contact`, pausando fora da tela e ao ocultar a aba.
- Não deixar `console.log`, `debugger`, `TODO:` ou `FIXME:` no código.

## Consistência de Conteúdo

Manter alinhado em código, `src/data/` e `README.md`:

- **Cargo:** Desenvolvedor Full Stack Júnior (estágio ou vaga júnior).
- **Formação:** ADS na Anhanguera (cursando, conclusão jul/2027) e Técnico em Mecânica na Fundação Educacional de Caeté (concluído, 2023).
- **Localização:** Caeté, MG (Hero exibe `Desenvolvedor Full Stack Júnior · Caeté, MG`).
- **Disponibilidade:** Presencial ou híbrido em BH e região, ou remoto (exibida em Contato).
- **Inglês:** Básico — leitura técnica.
- **Projetos publicados:** HelpFlow (331 testes unitários + 55 E2E) e ManutFlow (306 testes) — ambos publicados e em desenvolvimento contínuo, com estudos de caso em `/projetos/helpflow` e `/projetos/manutflow` — DevLinks (15 testes de API + E2E), além de Lista de Mercado e Crypto Dashboard.
- **Canais de contato:** E-mail (`tharciosantos09@gmail.com`), LinkedIn, GitHub e currículo PDF. Sem telefone ou WhatsApp.

## Referências Sob Demanda

Leia apenas quando a tarefa exigir:

- Design system e tokens visuais: `DESIGN.md`
- Escopo e posicionamento do portfólio: `PRODUCT.md`
- Fluxo Git, Conventional Commits e template de PR: `.agents/skills/git-pr-workflow/SKILL.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
