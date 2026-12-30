# DESIGN.md — Portfólio Compacto de Tharcio Santos

> Sistema de Design e Diretrizes Visuais · v2.0

Este documento define a linguagem visual, a paleta escura única, a tipografia nativa e os comportamentos interativos do portfólio compacto de **Tharcio Santos**.

---

## 1. Direção Estética

- **Identidade:** Portfólio compacto em tema escuro único, focado em demonstração direta de projetos, interatividade leve em Canvas 2D puro e leitura rápida.
- **Estrutura definitiva da Home:**
  1. **Topo (`.top`):** links `Projetos`, `Processo`, `Sobre`, `Contato` e botão único de idioma `EN`/`PT`.
  2. **Hero (`.hero`):** ocupa toda a dobra inicial (`min-height: calc(100svh - 52px)`), com nome em matriz binária fixa de 15 linhas que foge do cursor (`NameCanvas`), subtítulo, descrição dinâmica (`#say`), botões `Explorar HelpFlow`/`Explorar ManutFlow` revelando `Ver demonstração · Estudo de caso · Ver código` (`#proj`), CTAs (`Baixar currículo`, `GitHub`, `LinkedIn`) e globo 3D de ferramentas (`ToolsGlobeCanvas`) com arraste, destaque no hover/seleção, painel contextual (`.globe-panel`) e lista acessível por teclado e toggle `Ver lista`.
  3. **Projetos (`#projetos`):** HelpFlow (esquerda) e ManutFlow (direita) em `.cards` com status `Publicado · Em desenvolvimento contínuo`, DevLinks em faixa menor (`.card.wide`) e linha de projetos complementares (Lista de Mercado e Crypto Dashboard).
  4. **Como eu desenvolvo (`#processo`):** conceito _"Código é apenas uma parte do processo."_, linha conectando 4 etapas (`01` a `04`) interativas por clique e teclado (`tablist`/`tabpanel`).
  5. **Sobre (`#sobre`):** foto circular `1:1`, conceito _"Minha trajetória não começou no código."_, linha do tempo interativa de Experiência profissional (`Komaq 2022 · jan–mai`, `EPOS 2023 · mai–out`, `Suporte e Manutenção de TI Autônomo 2024 · hoje`) separada do bloco Formação acadêmica e idiomas.
  6. **Contato (`#contato`):** card pontilhado `.cta` com deriva ambiente suave (_"Tem um problema interessante para resolver?"_ / _"Vamos conversar."_, copiar e-mail com fallback, LinkedIn, GitHub, baixar currículo, `#mail`) e rodapé com ano automático.
- **Estudos de caso (`/projetos/manutflow` e `/projetos/helpflow`):** reutilizam a mesma paleta escura em `:root` e `system-ui, sans-serif`, com carrossel + lightbox (`ProjectScreenShowcase`) e ledger de engenharia.

---

## 2. Cores (Tema Escuro Único)

Todas as cores vivem em `src/app/globals.css`:

| Papel                        | Variável / Valor                     | Uso                                                                                   |
| ---------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------- |
| Fundo da página              | `--bg-page: #0b0b0c`                 | `body`, fundo dos canvas e pill das tags no globo                                     |
| Superfície de card / caixa   | `--bg-card: #111113`                 | `.card`, `.box`, `.slot`, `.cta` e cards dos case studies                             |
| Borda estrutural             | `--border-default: #262628`          | Divisores, cards, `.box`, `.cta` e `footer`                                           |
| Borda de botões e hover      | `#444` / `#555558` / `#777`          | `.btn`, `.slot` tracejado e hover de cards                                            |
| Texto primário               | `--text-primary: #ededec`            | Títulos, corpo, pontos do nome e botão `.btn.main`                                    |
| Texto secundário             | `#999` / `--text-secondary: #8a8a8a` | `.dim`, `#tool`, metadados dos cards, datas e rodapé                                  |
| Destaque de projeto no globo | `--accent: #8ff0b5`                  | Ferramentas destacadas ao selecionar ManutFlow ou HelpFlow e acentos dos case studies |
| Foco de teclado              | `#7aa2ff`                            | `:focus-visible` global (`outline: 2px solid #7aa2ff; outline-offset: 2px`)           |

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
- **Breakpoint único (`820px`):** `.hero`, `.cards`, `.wide`, `.a-top` e `.a-line` empilham em 1 coluna sem rolagem horizontal até `360px`.
- **Imagens com `next/image`:**
  - Cards de projeto: proporção `16:10` (espaço reservado `.slot.shot` de `1600 × 1000 px` quando sem imagem).
  - Foto em Sobre: proporção circular `1:1` (`border-radius: 9999px`).

---

## 5. Movimento, Canvas e Acessibilidade

- **Canvas 2D nativo e animações controladas:**
  - `touch-action: pan-y` em `#name` e `#globe`; gestos verticais no touch liberam a rolagem da página.
  - Pausa automática via `IntersectionObserver` (fora da tela) e `visibilitychange` (aba oculta) nos canvas e na deriva ambiente do `.cta`, com cleanup completo ao desmontar.
  - Hover e seleção no globo destacam visualmente a ferramenta ativa com contorno e cursor `pointer`.
- **`prefers-reduced-motion: reduce` (via hook compartilhado `useReducedMotion`):**
  - Nenhum loop `requestAnimationFrame` roda sozinho; pontos do nome iniciam nas posições finais e o globo só redesenha em resposta à interação.
  - Cards não aplicam reveal `.wait` nem tilt 3D; `.cta` congela a deriva ambiente; `html { scroll-behavior: auto }`.
- **Teclado:**
  - Todas as 13 ferramentas do globo ficam acessíveis em `.globe-tools` (lista de botões focáveis que aparece no `:focus-within`), atualizando `#tool` (`aria-live="polite"`) e girando o globo até a ferramenta selecionada.
  - Todos os textos dinâmicos e `aria-label`s seguem o idioma ativo (`PT`/`EN`).
