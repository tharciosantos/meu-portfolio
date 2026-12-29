---
name: git-pr-workflow
description: Fluxo GitHub Flow, Conventional Commits em português (PT-BR) e template padrão de Pull Request para este repositório. Usar ao criar branches, fazer commits ou abrir Pull Requests.
---

# Fluxo de Git e Pull Request

## Idioma Obrigatório

- **Mensagens de commit, títulos e descrições de Pull Request devem ser sempre em português (PT-BR)**, com acentuação correta.
- Apenas os prefixos técnicos de Conventional Commits (`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`) e nomes de código/arquivos permanecem em inglês.

## Branches (GitHub Flow)

- Sempre partir da `main` atualizada (`git checkout main && git pull origin main`).
- Padrão de nome: `<tipo>/<descricao-curta-kebab-case>` (`feat/`, `fix/`, `refactor/`, `docs/`, `test/`, `chore/`, `perf/`, `ci/`).
- Nunca commitar diretamente na `main` nem usar `git push --force` ou `--force-with-lease`.

## Commits (Conventional Commits em PT-BR)

- Formato: `tipo(escopo): descrição concisa em português no presente/imperativo (≤ 72 chars)`.
- Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Exemplos:
  - `feat(hero): adiciona canvas interativo do nome e globo`
  - `fix(showcase): restaura fundo escuro nos botões de seta do carrossel`
  - `docs(workflow): padroniza commits e PRs em português`
- Um commit por tipo de mudança (não misturar refatoração com funcionalidade nova).

## Pull Request (Padrão do Repositório)

- **Título:** `tipo(escopo): descrição concisa em português no presente do indicativo (≤ 72 chars)`.
- **Merge:** preferir squash merge mantendo o título do PR em português como mensagem final na `main`.
- **Sem emojis** no título, cabeçalhos ou listas.
- **Resumo:** 1 a 3 frases diretas em português citando módulos, componentes, rotas ou métricas impactadas.
- **Changelog:** verbos na 3ª pessoa do singular no presente (_Adiciona_, _Atualiza_, _Corrige_, _Remove_, _Extrai_). Agrupar apenas pelas categorias presentes (`### Features`, `### Fixes`, `### Refactor`, `### Docs`, `### Tests`, `### Chore`).
- **Como Testar:** passos reprodutíveis começando pelo comando (`1. Rode npm run dev.`) e rotas/ações exatas.
- **Checklist:** executar cada comando no terminal e confirmar saída com código 0 antes de marcar `[x]`.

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
