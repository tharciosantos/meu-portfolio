# AGENTS.md — Meu Portfólio

## Visão Geral

- Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript `strict`, Tailwind CSS 3 (`darkMode: 'class'`), Vitest + React Testing Library, `@vercel/analytics`.
- Deliberadamente sem: TanStack Query, Axios, Cypress ou libs de estado global.
- Node: `>=22.23.4`.

## Comandos de Validação

Rodar nesta ordem antes de commitar/abrir PR:

```bash
npx tsc --noEmit       # 1. Tipos
npm run format:check   # 2. Prettier
npm run lint           # 3. ESLint
npm run test:run       # 4. Vitest (ou npm run test:coverage)
npm run build          # 5. Build Next.js
```

- Cobertura mínima no CI (`vitest.config.ts`): Statements ≥ 80%, Branches ≥ 75%, Functions ≥ 75%, Lines ≥ 80%.
- Dev: `npm run dev` | Fix lint/format: `npm run lint:fix`, `npm run format`.

## Guardrails Críticos

- **Não alterar sem autorização:** `tsconfig.json`, `tailwind.config.js`, `next.config.mjs`, `eslint.config.mjs`, `.github/workflows/ci.yml`, `.husky/pre-commit`, `vitest.config.ts`.
- **Não rodar sem autorização:** `npm install`, `npm uninstall`, `npm audit fix`.
- **Git:** nunca commitar direto na `main`, nunca usar `--force` / `--force-with-lease`.
- **ESLint:** `eslint-config-next@16` usa flat config nativa (`FlatCompat` não funciona aqui).

## Convenções do Projeto

- Código em inglês; conteúdo em PT-BR com espelho completo em EN (`src/data/i18n/`).
- Usar `cn()` (`src/lib/utils.ts`) para classes condicionais e `cva` para variantes reutilizáveis.
- Respeitar `prefers-reduced-motion: reduce` em animações.
- Não deixar `console.log`, `debugger`, `TODO:` ou `FIXME:` no código.

## Consistência de Conteúdo

Manter alinhado em código, `src/data/i18n/` e `README.md`:

- **Cargo:** Desenvolvedor de Software Full Stack (aberto a posições Júnior e Estágio apenas na linha de disponibilidade/contato).
- **Formação:** Conclusão ADS em julho de 2027.
- **Localização:** Caeté, Minas Gerais.
- **Disponibilidade:** Aberto a posições Júnior e Estágio · Presencial/híbrido em BH e região metropolitana, ou remoto (Hero exibe `Desenvolvedor de Software Full Stack · Caeté, MG · BH, região metropolitana e remoto`).
- **Inglês:** Básico — leitura de documentação técnica.
- **Projetos publicados com demo:** ManutFlow e HelpFlow (projetos próprios).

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
