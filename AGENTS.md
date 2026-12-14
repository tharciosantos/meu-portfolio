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

- **Cargo:** Desenvolvedor Full Stack Júnior (em busca de estágio ou vaga júnior).
- **Formação:** Conclusão ADS em julho de 2027.
- **Localização:** Caeté, Minas Gerais.
- **Disponibilidade:** Presencial ou híbrido em BH e região metropolitana, ou remoto (Hero exibe `Caeté, MG · BH, região metropolitana e remoto`).
- **Inglês:** Básico — leitura de documentação técnica.
- **Projetos publicados com demo:** ManutFlow e HelpFlow (projetos próprios).

## Referências Sob Demanda

Leia apenas quando a tarefa exigir:

- Design system e tokens visuais: `DESIGN.md`
- Escopo e posicionamento do portfólio: `PRODUCT.md`
- Fluxo Git, Conventional Commits e template de PR: `.agents/skills/git-pr-workflow/SKILL.md`
