<div align="center">

# Tharcio Santos — Portfólio

Portfólio compacto de Tharcio Santos, Desenvolvedor Full Stack Júnior: ManutFlow, HelpFlow e DevLinks.

[Ver versão pública atual](https://tharcio-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/tharcio-santos-dev) · [Email](mailto:tharciosantos09@gmail.com)

![Captura do portfólio compacto de Tharcio Santos](./screenshot-portfolio.png)

</div>

---

## Sobre

Este repositório apresenta meu portfólio como estudante de Análise e Desenvolvimento de Sistemas (Anhanguera, conclusão jul/2027) e Desenvolvedor Full Stack Júnior em Caeté, MG, disponível para estágio ou vaga júnior (presencial ou híbrido em BH e região, ou remoto).

A interface segue um layout compacto em tema escuro único (`#0b0b0c`) com tipografia nativa (`system-ui, sans-serif`), Canvas 2D puro no Hero, internacionalização completa PT/EN e estudos de caso dedicados para os projetos principais.

---

## Estrutura do Portfólio

1. **Navegação superior (`.top`):** links diretos para Projetos, Sobre, Contato e botão único `EN`/`PT`.
2. **Hero:** nome em 637 pontos decorativos que reagem ao cursor (`NameCanvas`), globo interativo de ferramentas (`ToolsGlobeCanvas`) com arraste, clique e lista focável por teclado, filtros `ManutFlow`/`HelpFlow` que destacam ferramentas no globo e exibem demo e código, além de download do currículo (`/curriculo-tharcio-santos.pdf`), GitHub e LinkedIn.
3. **Projetos (`#projetos`):**
   - **ManutFlow:** ordens de manutenção com indicadores de SLA e histórico (`Next.js · TypeScript · Supabase RLS · 306 testes`), com estudo de caso em `/projetos/manutflow`.
   - **HelpFlow:** service desk multiempresa com dados isolados por empresa (`Next.js · Prisma · NextAuth · 331 testes + 55 E2E`), com estudo de caso em `/projetos/helpflow`.
   - **DevLinks:** perfil público de links com API REST própria (`React · Express · MongoDB · 15 testes de API + E2E`).
   - **Outros publicados:** Portfólio pessoal, Lista de Mercado e Crypto Dashboard, com link para o GitHub.
4. **Sobre (`#sobre`):** foto, frase de apresentação, linha do tempo (Komaq 2022, EPOS 2023, Suporte e Manutenção de TI Autônomo 2024 · hoje), formação (ADS na Anhanguera e Técnico em Mecânica na Fundação Educacional de Caeté) e idiomas (português nativo, inglês básico para leitura técnica).
5. **Contato (`#contato`):** chamada "Vamos conversar?", disponibilidade, cópia de e-mail com fallback acessível, LinkedIn, GitHub e rodapé com ano automático.

---

## Decisões Técnicas

- **Zero bibliotecas de animação ou 3D:** o nome em pontos e o globo de ferramentas usam Canvas 2D nativo com pausa automática fora da tela (`IntersectionObserver` + `visibilitychange`), cleanup completo ao desmontar e respeito a `prefers-reduced-motion: reduce`.
- **Acessibilidade por teclado no globo:** as 13 ferramentas do globo são expostas como botões focáveis que aparecem sob `:focus-within`, atualizam a região `aria-live="polite"` e rotacionam o globo até a ferramenta escolhida.
- **Fonte única de contagens de testes:** `src/data/testCounts.ts` centraliza os números usados nos cards e nos estudos de caso (ManutFlow 306; HelpFlow 331 unitários e 55 E2E; DevLinks 15 de API + E2E).
- **Internacionalização PT/EN sem dependências:** `LanguageProvider`, `useLanguage` e dicionários em `src/data/i18n/` + `src/data/globe.ts` trocam todo o conteúdo, textos dinâmicos e `aria-label`s com persistência em `localStorage`.
- **Estudos de caso estáticos:** `/projetos/manutflow` e `/projetos/helpflow` são pré-renderizados via `generateStaticParams`, com `ProjectScreenShowcase` (carrossel + lightbox acessível) e imagens Open Graph dinâmicas.
- **Tema escuro único e tipografia nativa:** `#0b0b0c`, `#111113`, `#262628`, `#ededec` e `system-ui, sans-serif`, sem `next-themes` nem carregamento de fontes externas.
- **Qualidade e CI:** Vitest, Testing Library (78 testes automatizados), ESLint, Prettier, TypeScript `strict`, Husky e GitHub Actions.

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
│   │   │   ├── sections/    # Hero, Projects, ProjectCard, ProjectCaseStudy, About, Contact
│   │   │   └── ui/          # Button, Pill, Icons, Section, ProjectScreenShowcase
│   │   ├── hooks/           # useLanguage
│   │   └── projetos/[slug]/ # Estudos de caso estáticos e OG images
│   ├── data/                # testCounts, globe, projects, experience, constants e i18n
│   └── lib/                 # Utilitários (cn, resolveNavHref)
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
