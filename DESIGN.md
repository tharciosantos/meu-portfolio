# DESIGN.md — Portfólio Compacto de Tharcio Santos

> Sistema de Design e Diretrizes Visuais · v2.1

Este documento define a linguagem visual, a paleta escura única, a tipografia nativa e os comportamentos interativos do portfólio compacto de **Tharcio Santos**.

---

## 1. Direção Estética

- **Identidade:** Portfólio compacto em tema escuro único, focado em demonstração direta de projetos, interatividade leve em Canvas 2D puro e leitura rápida.
- **Estrutura definitiva da Home:**
  1. **Topo (`.top`):** links `Projetos`, `Processo`, `Sobre`, `Contato` e botão único de idioma `EN`/`PT`. As âncoras da Home usam `scrollToSection()` para permitir rolagem repetida sem fixar o hash na URL.
  2. **Hero (`.hero`):** ocupa toda a dobra inicial (`min-height: calc(100svh - 52px)`), com nome em matriz binária fixa de 15 linhas que foge do cursor (`NameCanvas`), subtítulo, descrição dinâmica (`#say`), abas sublinhadas `Explorar HelpFlow`/`Explorar ManutFlow` (`.hero-project-tabs` / `.hero-project-tab`, com linha indicadora `--accent`) revelando `Ver demonstração · Estudo de caso · Ver código` (`#proj`), botões de ação com raio de `8px` (`.hero-btn`: `Baixar currículo ↓`, `GitHub ↗`, `LinkedIn ↗`) e globo 3D de ferramentas (`ToolsGlobeCanvas`) com arraste, destaque no hover/seleção, painel contextual (`.globe-panel`) e lista acessível por teclado e toggle `Ver lista`.
  3. **Projetos (`#projetos`):** índice editorial expansível (`.proj-index`, accordion acessível com `HelpFlow` aberto por padrão) contendo `HelpFlow` e `ManutFlow` com status `Publicado · Em desenvolvimento contínuo` e `DevLinks`, cada painel expandido com moldura de navegador, captura real, destaque de segurança, tags e botão primário `Estudo de caso` (quando aplicável), seguido pela linha de projetos complementares (Lista de Mercado e Crypto Dashboard).
  4. **Como eu desenvolvo (`#processo`):** conceito _"Código é apenas uma parte do processo."_, fluxo técnico em 3 blocos (`.process-flow`: `1. Pergunta real` → `2. Decisão prática` → `3. Na prática · projeto`) em abas `tablist`/`tabpanel` (`01` a `04`) com troca automática a cada 7s, barra de progresso (`.process-tab-progress`) na aba ativa, pausa automática fora da tela/hover/foco/aba oculta, parada permanente após clique ou teclado e botão discreto de pausar/retomar (`.process-autoplay-btn`, oculto em `prefers-reduced-motion`).
  5. **Sobre (`#sobre`):** foto circular `1:1`, conceito _"Minha trajetória não começou no código."_ e dossiê em 2 colunas (`.about-dossier`) separando **Experiência profissional** (seletor de anos `2022 · 2023 · 2024` com `Komaq 2022 · jan–mai`, `EPOS 2023 · mai–out` e `Suporte e Manutenção de TI Autônomo 2024 · hoje`, experiência atual selecionada por padrão) à esquerda e **Formação acadêmica** (cards estruturados `.about-edu-card` com selos `jul/2027` e `2023` + idiomas) à direita.
  6. **Contato (`#contato`) e Rodapé (`footer`):** faixa editorial aberta (`.cta`, sem caixa fechada) com entrada escalonada (`.cta-stagger`) ao rolar (_"Tem um problema interessante para resolver?"_ / _"Vamos conversar."_), botão de copiar e-mail com estado verde `.is-copied` e fallback acessível, links táteis com sublinhado expansível e setas deslizantes, além de rodapé em dois blocos (`.site-footer-grid`: identidade + colunas `Seções` e `Estudos de caso`, copyright com ano automático e botão `↑ Voltar ao topo`).
- **Estudos de caso (`/projetos/manutflow` e `/projetos/helpflow`):** reutilizam a mesma paleta escura em `:root` e `system-ui, sans-serif`, com carrossel + lightbox (`ProjectScreenShowcase`) e ledger de engenharia.

---

## 2. Cores (Tema Escuro Único)

Todas as cores vivem em `src/app/globals.css`:

| Papel                        | Variável / Valor            | Uso                                                                                                                     |
| ---------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Fundo da página              | `--bg-page: #0b0b0c`        | `body`, fundo dos canvas e pill das tags no globo                                                                       |
| Superfície de card / caixa   | `--bg-card: #111113`        | `.proj-index`, `.process-flow`, `.about-card`, `.about-edu-card`, `.hero-btn`, `.box`, `.slot` e cards dos case studies |
| Borda estrutural             | `--border-default: #262628` | Divisores, `.proj-index`, `.process-flow`, `.about-card`, `.about-edu-card`, `.box` e `footer`                          |
| Borda de botões e hover      | `#444` / `#555558` / `#777` | `.btn`, `.hero-btn`, `.slot` tracejado e hover de cards                                                                 |
| Texto primário               | `--text-primary: #ededec`   | Títulos, corpo, pontos do nome e botão `.btn.main`                                                                      |
| Texto secundário             | `--text-secondary: #aaaab0` | `.dim`, `#tool`, metadados dos projetos, datas e rodapé                                                                 |
| Destaque de projeto no globo | `--accent: #8ff0b5`         | Indicador de `.hero-project-tab`, ferramentas destacadas no globo, `.is-copied` em Contato e acentos dos case studies   |
| Foco de teclado              | `#7aa2ff`                   | `:focus-visible` global (`outline: 2px solid #7aa2ff; outline-offset: 2px`)                                             |

---

## 3. Tipografia

- **Família única:** `system-ui, sans-serif` em todo o site (sem Google Fonts externas), com base `15px / 1.55`.
- **Escala da Home:**
  - `.role`: `20px`
  - `.list h2`: `28px`, peso `700`, tracking `-0.02em`
  - `.lead`: `21px`, line-height `1.5`
  - `.cta h3`: `clamp(28px, 5vw, 46px)`, peso `700`, line-height `1.1`, tracking `-0.02em`
  - `small` e rodapé: `0.833em` / `13px`

---

## 4. Layout, Mídia e Responsividade

- **Container:** `max-width: 1200px`, centralizado com respiro horizontal de `20px`.
- **Breakpoint principal (`820px`):** `.hero`, `.proj-panel-content`, `.a-top`, `.about-dossier` e `.process-flow` empilham em 1 coluna. Ajustes finos complementares em `720px` (`.site-footer-grid`), `640px` (oculta `.proj-metric-pill` em `.proj-head`), `480px` (`.site-footer-bottom`), `460px` (quebra `.role-loc` no Hero) e `400px` (espaçamento compacto de `.top`, `.hero-project-tabs` e `.hero .g .btn`), sem rolagem horizontal até `360px`.
- **Imagens com `next/image`:**
  - Moldura de navegador no índice expansível de projetos: proporção `16:10` (capturas reais; espaço reservado `.slot.shot` de `1600 × 1000 px` quando sem imagem).
  - Foto em Sobre: proporção circular `1:1` (`border-radius: 9999px`).

---

## 5. Movimento, Canvas e Acessibilidade

- **Canvas 2D nativo e animações controladas:**
  - `touch-action: pan-y` em `#name` e `#globe`; gestos verticais no touch liberam a rolagem da página.
  - Pausa automática via `IntersectionObserver` (fora da tela) e `visibilitychange` (aba oculta) nos canvas, no auto-avanço de `Process` e na revelação/estado ambiente de `.cta`, com cleanup completo ao desmontar.
  - Hover e seleção no globo destacam visualmente a ferramenta ativa com contorno e cursor `pointer`.
- **`prefers-reduced-motion: reduce` (via hook compartilhado `useReducedMotion`):**
  - Nenhum loop `requestAnimationFrame` roda sozinho; pontos do nome iniciam nas posições finais e o globo só redesenha em resposta à interação.
  - O auto-avanço de `Process` é desativado (e `.process-autoplay-btn` fica oculto); `.cta` renderiza sem espera `.wait` nem animações escalonadas (`.cta-stagger`); `html { scroll-behavior: auto }`.
- **Teclado:**
  - Todas as 13 ferramentas do globo ficam acessíveis em `.globe-tools` (lista de botões focáveis que aparece no `:focus-within`), atualizando `#tool` (`aria-live="polite"`) e girando o globo até a ferramenta selecionada.
  - Todos os textos dinâmicos e `aria-label`s seguem o idioma ativo (`PT`/`EN`).
