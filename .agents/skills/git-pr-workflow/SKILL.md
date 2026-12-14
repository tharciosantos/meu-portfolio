---
name: git-pr-workflow
description: GitHub Flow, Conventional Commits, and Gold Standard Pull Request template for this repository. Use when creating branches, committing changes, or opening a Pull Request.
---

# Git & Pull Request Workflow

## Branches (GitHub Flow)

- Sempre partir da `main` atualizada (`git checkout main && git pull origin main`).
- Padrão de nome: `<tipo>/<descricao-curta-kebab-case>` (`feat/`, `fix/`, `refactor/`, `docs/`, `test/`, `chore/`, `perf/`, `ci/`).
- Nunca commitar diretamente na `main` nem usar `git push --force`.

## Commits (Conventional Commits)

- Formato: `tipo(escopo): descrição concisa no imperativo/presente (≤ 72 chars)`.
- Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Um commit por tipo de mudança (não misturar refactor com feature).

## Pull Request (Gold Standard)

- **Título:** `tipo(escopo): descrição concisa no presente do indicativo (≤ 72 chars)`.
- **Sem emojis** no título, cabeçalhos ou listas.
- **Resumo:** 1 a 3 frases densas citando módulos, componentes, rotas ou métricas impactadas.
- **Changelog:** verbos na 3ª pessoa do singular no presente (_Adiciona_, _Atualiza_, _Corrige_, _Remove_, _Extrai_). Agrupar apenas pelas categorias presentes (`### Features`, `### Fixes`, `### Refactor`, `### Docs`, `### Tests`, `### Chore`).
- **Como Testar:** passos reprodutíveis começando pelo comando (`1. Rode npm run dev.`) e rotas/ações exatas.
- **Checklist:** executar cada comando no terminal e confirmar exit code 0 antes de marcar `[x]`.

### Template Oficial

```markdown
## Resumo

<!-- 1 a 3 frases diretas explicando o que mudou, arquivos/rotas afetados e impacto. -->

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
2. Abra `<!-- rota ou arquivo -->` e confira `<!-- comportamento esperado -->`.

## Checklist

- [ ] Build passa (`npm run build`)
- [ ] Lint passa (`npm run lint`)
- [ ] Testes passam (`npm run test:run`)
- [ ] TypeScript sem erros (`npx tsc --noEmit`)
- [ ] Formatação OK (`npm run format:check`)
- [ ] Apenas arquivos do escopo alterados
```
