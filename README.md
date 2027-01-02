<div align="center">

# Tharcio Santos — Portfólio

Portfólio compacto de Tharcio Santos, Desenvolvedor Full Stack Júnior: HelpFlow, ManutFlow e DevLinks.

[Ver versão pública atual](https://tharcio-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/tharcio-santos-dev) · [Email](mailto:tharciosantos09@gmail.com)

![Captura do portfólio compacto de Tharcio Santos](./screenshot-portfolio.png)

</div>

---

## Sobre

Este repositório apresenta meu portfólio como estudante de Análise e Desenvolvimento de Sistemas (Anhanguera, conclusão jul/2027) e Desenvolvedor Full Stack Júnior em Caeté, MG, disponível para estágio ou vaga júnior (presencial ou híbrido em BH e região, ou remoto).

A interface segue um layout compacto em tema escuro único (`#0b0b0c`) com tipografia nativa (`system-ui, sans-serif`), Canvas 2D puro no Hero, internacionalização completa PT/EN e estudos de caso dedicados para os projetos principais.

---

## Estrutura do Portfólio

1. **Navegação superior (`.top`):** links diretos para Projetos, Processo, Sobre, Contato (com rolagem repetida via `scrollToSection()`, sem fixar hash na URL) e botão único `EN`/`PT`.
2. **Hero:** nome em matriz fixa de pontos que reagem ao cursor (`NameCanvas`), globo interativo de ferramentas (`ToolsGlobeCanvas`) com arraste, clique, painel contextual (categoria, aplicação e projetos relacionados) e lista acessível por teclado/touch, abas sublinhadas `Explorar HelpFlow`/`Explorar ManutFlow` revelando demonstração, estudo de caso e código, além de ações com raio de `8px` (`Baixar currículo ↓`, `GitHub ↗` e `LinkedIn ↗`) apontando o currículo para `/curriculo-tharcio-santos.pdf`.
3. **Projetos (`#projetos`):** índice editorial expansível (accordion acessível com **HelpFlow** aberto por padrão, moldura de navegador com capturas reais, destaque de segurança, tags e botão primário para estudo de caso):
   - **HelpFlow** _(Publicado · Em desenvolvimento contínuo)_: service desk multiempresa com dados isolados por empresa (`Next.js · Prisma · NextAuth · 331 testes + 55 E2E`), com [estudo de caso](https://tharcio-portfolio.vercel.app/projetos/helpflow).
   - **ManutFlow** _(Publicado · Em desenvolvimento contínuo)_: ordens de manutenção com indicadores de SLA e histórico (`Next.js · TypeScript · Supabase RLS · 306 testes`), com [estudo de caso](https://tharcio-portfolio.vercel.app/projetos/manutflow).
   - **DevLinks:** perfil público de links com aplicação web e API REST separadas (`React · Express · MongoDB · 15 testes de API + E2E`).
   - **Outros projetos complementares:** Lista de Mercado e Crypto Dashboard, com link para o GitHub.
4. **Como eu desenvolvo (`#processo`):** fluxo técnico em 3 blocos (`1. Pergunta real` → `2. Decisão prática` → `3. Na prática · projeto`) cobrindo as 4 etapas (`01` a `04`) com exemplos do HelpFlow e do ManutFlow, troca automática a cada 7s com barra de progresso na aba ativa, pausa automática fora da tela/hover/foco/aba oculta, parada permanente após clique ou teclado e botão discreto de pausar/retomar (oculto em `prefers-reduced-motion`).
5. **Sobre (`#sobre`):** foto circular e dossiê em 2 colunas separando **Experiência profissional** (seletor de anos `2022 · 2023 · 2024`: `Komaq 2022 · jan–mai`, `EPOS 2023 · mai–out` e `Suporte e Manutenção de TI Autônomo 2024 · hoje`, com foco inicial no trabalho atual) e **Formação acadêmica** (cards estruturados de ADS na Anhanguera com conclusão jul/2027 e Técnico em Mecânica concluído em 2023, além dos idiomas).
6. **Contato (`#contato`) e Rodapé:** faixa editorial aberta com entrada escalonada ao rolar (_"Tem um problema interessante para resolver?"_ / _"Vamos conversar."_), disponibilidade, cópia de e-mail com estado verde de confirmação e fallback acessível, links táteis (`LinkedIn`, `GitHub`, baixar currículo) e rodapé em dois blocos com identidade, colunas `Seções` e `Estudos de caso`, copyright com ano automático e botão `↑ Voltar ao topo`.

---

## Decisões Técnicas

- **Desempenho das animações:** o nome e o globo usam Canvas 2D nativo. Para evitar processamento desnecessário, `IntersectionObserver` e `visibilitychange` pausam os canvas, o auto-avanço da seção Processo e o estado ambiente de Contato fora da tela ou quando a aba fica oculta. Todos respeitam `prefers-reduced-motion: reduce`.
- **Acessibilidade por teclado no globo:** as 13 ferramentas do globo são expostas como botões focáveis que aparecem sob `:focus-within`, atualizam a região `aria-live="polite"` e rotacionam o globo até a ferramenta escolhida.
- **Fonte única de contagens de testes:** `src/data/testCounts.ts` centraliza os números usados nos cards e nos estudos de caso (ManutFlow 306; HelpFlow 331 unitários e 55 E2E; DevLinks 15 de API + E2E).
- **Internacionalização PT/EN sem dependências:** `LanguageProvider`, `useLanguage` e dicionários em `src/data/i18n/` + `src/data/globe.ts` trocam todo o conteúdo, textos dinâmicos e `aria-label`s com persistência em `localStorage`.
- **Estudos de caso estáticos:** `/projetos/helpflow` e `/projetos/manutflow` são pré-renderizados via `generateStaticParams`, com `ProjectScreenShowcase` (carrossel + lightbox acessível) e imagens Open Graph dinâmicas.
- **Tema escuro único e tipografia nativa:** `#0b0b0c`, `#111113`, `#262628`, `#ededec` e `system-ui, sans-serif`, sem `next-themes` nem carregamento de fontes externas.
- **Qualidade e CI:** Vitest, Testing Library (95 testes automatizados), ESLint, Prettier, TypeScript `strict`, Husky e GitHub Actions.

---

## Estrutura de Pastas

```txt
meu-portfolio/
├── .github/workflows/       # Pipeline de CI
├── .husky/                  # Hooks de pre-commit
├── public/                  # Imagens (WebP), ícones, currículo PDF e manifest
├── src/
│   ├── app/                 # App Router, layout, páginas e rotas SEO/OG
│   │   ├── components/
│   │   │   ├── hero/        # NameCanvas e ToolsGlobeCanvas
│   │   │   ├── sections/    # Hero, Projects, ProjectCard, ProjectCaseStudy, Process, About, Contact
│   │   │   └── ui/          # Button, Pill, Icons, Section, ProjectScreenShowcase
│   │   ├── hooks/           # useLanguage, useReducedMotion, useTabs
│   │   └── projetos/[slug]/ # Estudos de caso estáticos e OG images
│   ├── data/                # testCounts, globe, projects, process, experience, constants e i18n
│   └── lib/                 # Utilitários (cn, resolveNavHref, scrollToSection)
└── vitest.setup.ts          # Configuração global dos testes
```

---

## Como Executar

### Pré-requisitos

- Node.js `>=22.23.4`
- npm

### Instalação e desenvolvimento

```bash
git clone https://github.com/tharciosantos/meu-portfolio.git
cd meu-portfolio
npm install
npm run dev
```

### Validação antes de PR

```bash
npx tsc --noEmit
npm run format:check
npm run lint
npm run test:coverage
npm run build
```

---

## Autor

**Tharcio Santos**

- [LinkedIn](https://www.linkedin.com/in/tharcio-santos-dev)
- [GitHub](https://github.com/tharciosantos)
- [Email](mailto:tharciosantos09@gmail.com)
- [Portfólio publicado](https://tharcio-portfolio.vercel.app)
