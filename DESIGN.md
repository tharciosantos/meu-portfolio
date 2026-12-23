# DESIGN.md — Tharcio.dev

> Sistema de Design e Diretrizes Visuais para Agentes de IA · v1.0

Este documento define a linguagem visual, os tokens semânticos, a geometria e as regras de interação do portfólio **Tharcio.dev**, seguindo o formato estruturado de `DESIGN.md` (`VoltAgent/awesome-design-md`).

| Documento    | Quem lê               | O que define                                                  |
| ------------ | --------------------- | ------------------------------------------------------------- |
| `AGENTS.md`  | Agentes de engenharia | Workflow Git, padrões de código, validação e PR               |
| `PRODUCT.md` | Agentes de produto    | Público-alvo, posicionamento, evidências e princípios         |
| `DESIGN.md`  | Agentes de design/UI  | Aparência, tokens, grade Swiss, componentes e limites visuais |

---

## 1. Overview (Visão Geral & Direção Estética)

- **Identidade:** Portfólio editorial técnico, minimalista e orientado a evidências para triagem rápida por recrutadores técnicos, Tech Leads e Engineering Managers.
- **Direção estética:** Grade Swiss de especificação técnica com índices monoespaçados (`[00]`–`[05]`, `[404]`), superfícies neutras alternadas, divisores estruturais de `1px`, alto contraste WCAG AA/AAA e um único accent carmesim reservado para ênfase editorial, estados ativos e foco de teclado.
- **Tema padrão:** Claro (`defaultTheme="light"`, `enableSystem={false}` via `next-themes`), com alternância manual para modo escuro via classe `.dark`.
- **Princípio de pintura imediata:** Todo conteúdo visível aparece no primeiro paint (sem splash screens, loaders bloqueantes ou animações de entrada escondendo texto).

---

## 2. Colors (Sistema de Cores & Tokens Semânticos)

Todas as cores vivem como variáveis CSS em `src/app/globals.css` e são expostas como tokens semânticos em `tailwind.config.js`. **Nunca** use valores hexadecimais hardcoded em componentes.

### 2.1 Superfícies, Texto e Bordas

| Papel                  | Token Tailwind          | Variável CSS       | Tema Claro (`:root`)     | Tema Escuro (`.dark`)       |
| ---------------------- | ----------------------- | ------------------ | ------------------------ | --------------------------- |
| Página principal       | `bg-page`               | `--bg-page`        | `#ffffff`                | `#09090b`                   |
| Superfície alternada   | `bg-surface-subtle`     | `--bg-subtle`      | `#f6f8fa`                | `#0e0e11`                   |
| Superfície de card     | `bg-surface-card`       | `--bg-card`        | `#ffffff`                | `#121215`                   |
| Superfície elevada     | `bg-surface-elevated`   | `--bg-elevated`    | `#eef1f5`                | `#18181c`                   |
| Overlay de modal       | `bg-overlay`            | `--bg-overlay`     | `rgba(10, 13, 18, 0.48)` | `rgba(0, 0, 0, 0.78)`       |
| Texto primário         | `text-text-primary`     | `--text-primary`   | `#0a0d12`                | `#fafafa`                   |
| Texto secundário       | `text-text-secondary`   | `--text-secondary` | `#475467`                | `#a1a1aa`                   |
| Borda estrutural (1px) | `border-border-default` | `--border-default` | `rgba(10, 13, 18, 0.09)` | `rgba(255, 255, 255, 0.08)` |
| Borda em hover         | `border-border-hover`   | `--border-hover`   | `rgba(10, 13, 18, 0.2)`  | `rgba(255, 255, 255, 0.18)` |

### 2.2 Accent Carmesim

| Papel                   | Token Tailwind              | Variável CSS         | Tema Claro (`:root`)      | Tema Escuro (`.dark`)     |
| ----------------------- | --------------------------- | -------------------- | ------------------------- | ------------------------- |
| Accent principal        | `text-accent` / `bg-accent` | `--accent`           | `#b91c1c`                 | `#ef4444`                 |
| Accent hover            | `hover:text-accent-hover`   | `--accent-hover`     | `#991b1b`                 | `#f87171`                 |
| Texto sobre fundo sutil | `text-accent-on-subtle`     | `--accent-on-subtle` | `#b91c1c`                 | `#f87171`                 |
| Fundo sutil de destaque | `bg-accent-subtle`          | `--accent-subtle`    | `rgba(185, 28, 28, 0.06)` | `rgba(239, 68, 68, 0.1)`  |
| Borda sutil de destaque | `border-accent-border`      | `--accent-border`    | `rgba(185, 28, 28, 0.28)` | `rgba(239, 68, 68, 0.34)` |

- **Regra de moderação:** Máximo de 1 ponto focal carmesim por dobra/seção (ênfase tipográfica no hero, indicador de disponibilidade, item ativo de navegação ou aba selecionada). Nunca aplicar em grandes áreas de fundo ou gradientes.

### 2.3 Tokens de Botões

| Variante    | Estado         | Token Tailwind                     | Tema Claro (`:root`)              | Tema Escuro (`.dark`)               |
| ----------- | -------------- | ---------------------------------- | --------------------------------- | ----------------------------------- |
| **Primary** | Fundo base     | `bg-btn-primary`                   | `#0a0d12`                         | `#fafafa`                           |
|             | Hover / Active | `bg-btn-primary-hover` / `-active` | `#222731` / `#303744`             | `#e4e4e7` / `#d4d4d8`               |
|             | Texto          | `text-btn-primary-fg`              | `#ffffff`                         | `#09090b`                           |
| **Outline** | Fundo base     | `bg-btn-outline`                   | `#ffffff`                         | `#121215`                           |
|             | Hover / Active | `bg-btn-outline-hover` / `-active` | `#f6f8fa` / `#eef1f5`             | `#18181c` / `#1f1f24`               |
|             | Texto          | `text-btn-outline-fg`              | `#0a0d12`                         | `#fafafa`                           |
| **Ghost**   | Hover / Active | `bg-btn-ghost-hover` / `-active`   | `rgba(10, 13, 18, 0.05)` / `0.09` | `rgba(255, 255, 255, 0.06)` / `0.1` |
|             | Texto / Hover  | `text-btn-ghost-fg` / `-hover`     | `#475467` / `#0a0d12`             | `#a1a1aa` / `#fafafa`               |

---

## 3. Typography (Tipografia)

### 3.1 Famílias (`next/font/google` em `src/app/layout.tsx`)

| Papel               | Classe         | Fonte           | Variável CSS         | Uso                                                            |
| ------------------- | -------------- | --------------- | -------------------- | -------------------------------------------------------------- |
| Títulos & Métricas  | `font-heading` | **Inter Tight** | `--font-inter-tight` | `h1`–`h6` (peso `500`), valores de métricas                    |
| Corpo & UI          | `font-sans`    | **Geist**       | `--font-geist-sans`  | Parágrafos, botões, links de navegação                         |
| Metadados & Índices | `font-mono`    | **Geist Mono**  | `--font-geist-mono`  | Índices `[00]`, tags, datas, URLs, contadores (`tabular-nums`) |

### 3.2 Escala Tipográfica (`tailwind.config.js`)

| Nível               | Classe                       | Tamanho                          | Line Height | Letter Spacing | Peso          |
| ------------------- | ---------------------------- | -------------------------------- | ----------- | -------------- | ------------- |
| Hero                | `text-hero`                  | `clamp(2.5rem, 5.5vw, 4.375rem)` | `1.02`      | `-0.045em`     | `500`         |
| Métrica             | `text-metric`                | `2.125rem`                       | `1`         | `-0.04em`      | `500`         |
| Título de Seção     | `text-section-title`         | `clamp(1.625rem, 3vw, 2.25rem)`  | `1.16`      | `-0.025em`     | `500`         |
| Subseção            | `text-subsection`            | `1.25rem`                        | `1.3`       | `-0.015em`     | `500`         |
| Corpo / Corpo Longo | `text-body` / `text-body-lg` | `1rem`                           | `1.65`      | —              | `400`         |
| Corpo Compacto      | `text-body-sm`               | `0.875rem`                       | `1.6`       | —              | `400`         |
| Metadado            | `text-metadata`              | `0.8125rem`                      | `1.4`       | `0.01em`       | `400` / `500` |

### 3.3 Regras Tipográficas

- Aplicar `[text-wrap:balance]` em títulos principais (`text-hero` e `text-section-title`).
- Limitar largura de leitura em prosa para `max-w-prose-wide` (`680px`) ou `max-w-[54ch]`.
- Manter `font-variant-numeric: tabular-nums` em toda classe `.font-mono`.
- Não usar travessões decorativos (`—` ou `–`) em textos visíveis; usar vírgula, dois-pontos ou hífen simples (`-`).

---

## 4. Layout & Grid (Grade Swiss & Ritmo)

- **Container máximo:** `max-w-container` (`1152px`), centralizado com `mx-auto` e respiro horizontal `px-4 sm:px-6`.
- **Coluna de índice Swiss (`lg:`):** Blocos principais (`Hero`, `SectionHeader`, `NotFoundContent`) usam `lg:grid-cols-[72px_minmax(0,1fr)]` (ou `lg:grid-cols-[72px_1fr]`). O conteúdo subsequente alinha-se ao mesmo eixo via `lg:ml-[96px]` ou `lg:pl-[96px]`.
- **Alternância de superfícies:** Seções intercalam `surface="default"` (`bg-page`) e `surface="muted"` (`bg-surface-subtle`), delimitadas por `border-b border-border-default` (nunca alternar cores fortes ou gradientes).
- **Ritmo vertical (`Section` `spacing`):**
  - `hero`: `py-8 sm:py-10 lg:py-12`
  - `compact`: `py-10 sm:py-14`
  - `default` / `editorial`: `py-16 sm:py-20 lg:py-24` (token `--section`: `clamp(4rem, 7vw, 6rem)`)
- **Scroll spy e âncoras:** `section[id]` respeita `scroll-margin-top: var(--navbar-height)` (`59px` base, sincronizada em runtime via `ResizeObserver` na `NavbarClient`).

---

## 5. Elevation & Depth (Elevação & Profundidade)

- A hierarquia visual vem de **contraste entre superfícies** + **bordas estruturais de `1px`** (`border-border-default` / `border-border-hover`), não de sombras empilhadas.
- Sombra única (`shadow-card` → `--shadow-card`) reservada exclusivamente a frames elevados (`ProjectScreenShowcase`, modal lightbox) e controles flutuantes (`BackToTop`):
  - Claro: `0 2px 8px rgba(10, 13, 18, 0.04)`
  - Escuro: `0 2px 10px rgba(0, 0, 0, 0.28)`
- Proibido usar `backdrop-blur` (glassmorphism), brilhos neon (`drop-shadow` colorido) ou múltiplas camadas de `box-shadow`.

---

## 6. Shapes (Geometria & Raios)

Raios intencionalmente secos e precisos para reforçar estética de documentação técnica:

| Token             | Valor    | Onde usar                                                       |
| ----------------- | -------- | --------------------------------------------------------------- |
| `rounded-card`    | `4px`    | Cards, molduras de showcase, modal lightbox                     |
| `rounded-control` | `4px`    | Botões, links em estilo botão, switches, `BackToTop`, skip link |
| `rounded-tag`     | `2px`    | `Pill`, abas de seleção de tela                                 |
| `rounded-full`    | `9999px` | Apenas pontos indicadores de status (`h-1.5 w-1.5` / `h-2 w-2`) |

---

## 7. Components (Anatomia dos Primitivos UI)

- **`Button` / `buttonVariants` (`src/app/components/ui/Button.tsx`):**
  - Variantes `primary`, `outline` e `ghost`; tamanhos `sm` (`h-8 px-3 font-mono text-metadata`), `default` (`h-10 px-4`), `lg` (`h-11 px-5`) e `icon` (`h-9 w-9`).
  - `primary` e `outline` aplicam `hover:-translate-y-px active:translate-y-0` em `150ms`.
- **`Section` & `SectionHeader` (`src/app/components/ui/Section*.tsx`):**
  - `SectionHeader` renderiza o índice `[NN]` à esquerda em `lg:` com `aria-hidden="true"`, seguido por `h2` (`text-section-title`) e subtítulo opcional.
- **`Pill` (`src/app/components/ui/Pill.tsx`):**
  - Tag técnica com `rounded-tag`, `border-border-default`, `bg-transparent`, `font-mono text-metadata`.
- **`Metric` (`src/app/components/ui/Metric.tsx`):**
  - Valor em `font-heading text-metric` + descrição curta em `font-mono text-metadata`.
- **`ProjectScreenShowcase` (`src/app/components/ui/ProjectScreenShowcase.tsx`):**
  - Moldura editorial com `aspect-[1920/909]`, barra superior limpa sem ornamentos decorativos (`01 / 05` + botão `Ampliar`), abas de tela com `flex-wrap` (sem recorte horizontal em `390px`), navegação manual por abas/setas/teclado/swipe (sem autoplay interferindo na leitura), setas `<`/`>` visíveis em repouso (`opacity-85 sm:opacity-70`), legenda com quebra natural no mobile (`whitespace-normal sm:truncate`) e lightbox modal com focus trap.
- **`NavbarClient`, `LanguageSwitcher`, `ThemeSwitcher`, `BackToTop`, `NotFoundContent`:**
  - Controles de barra superior mantêm altura uniforme (`h-11` no mobile para alvos de toque de `44px`, `sm:h-9` no desktop), com resposta visual tangível no hover (`rotate-12`, sublinhado `scale-x-100`, ou translação de ícone). `BackToTop` fica restrito a `sm:flex` para não sobrepor texto em telas de `390px`.

---

## 8. Motion & Interaction (Movimento & Microinterações)

- **Duração padrão:** `150ms` com curva `cubic-bezier(0.2, 0, 0, 1)` para propriedades `background-color, border-color, color, opacity, transform`.
- **Feedback obrigatório em controles primários:** Nenhum botão, link de navegação, aba ou CTA primário deve responder ao hover apenas trocando cor (`colorOnly`). Sempre combinar mudança de superfície/borda com feedback espacial ou estrutural:
  - CTAs: `hover:-translate-y-px` + translação no ícone (`group-hover:translate-x-0.5` / `translate-x-1` / `-translate-y-0.5`).
  - Links de navbar: sublinhado deslizante via `after:scale-x-0 hover:after:scale-x-100`.
  - Controles compactos (`LanguageSwitcher`, `ThemeSwitcher`, `BackToTop`): escala sutil (`hover:scale-[1.04]`), rotação (`group-hover:rotate-12`) ou elevação.
- **Transição entre rotas:** `src/app/template.tsx` aplica `.animate-route-enter` (`220ms`, `opacity: 0.72 → 1`, `translateY: 6px → 0`) apenas após a primeira montagem no cliente, mantendo o primeiro paint imediato.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` reduz todas as animações/transições para `0.01ms` e desativa `scroll-behavior: smooth`.

---

## 9. Accessibility & Copy Standards (Acessibilidade & Conteúdo)

- **Foco visível:** Obrigatório em todo elemento interativo (`focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-page`).
- **Skip link:** `.skip-link` (`Pular para o conteúdo`) deve permanecer o primeiro elemento focável do `body`, apontando para `#conteudo-principal`.
- **WCAG 2.5.3 (Label in Name):** Todo `aria-label` em elemento com texto visível **deve** conter o texto visível exatamente como exibido na tela.
- **Mobile (`390px`):** Zero overflow horizontal (`overflowX: false`), alvos de toque confortáveis (≥ `36px–44px`), e contraste verificado em ambos os temas.
- **Copy orientada a evidências:** Nomes de projetos, contagens de testes, camadas de arquitetura e histórico profissional devem ser factuais, sem _lorem ipsum_ ou métricas inventadas.

---

## 10. Do's and Don'ts

### Do (Faça)

- **Use os tokens semânticos** de `globals.css` e `tailwind.config.js` para garantir suporte automático a claro/escuro.
- **Mantenha a grade Swiss** com índices `[NN]` e divisores de `1px` separando blocos e métricas.
- **Garanta hover composto** (superfície/borda + movimento sutil ou sublinhado) em todo controle primário.
- **Preserve o primeiro paint imediato** sem animações que ocultem o hero no carregamento inicial.
- **Valide responsividade a `390px`** garantindo que abas e legendas não sejam cortadas.

### Don't (Nunca Faça)

- **Nunca** introduza gradientes coloridos (roxo/azul/neon), glassmorphism (`backdrop-blur`) ou bordas arredondadas exageradas (`rounded-xl`, `rounded-2xl`).
- **Nunca** adicione cursor customizado, smooth scroll artificial que sequestre o scroll nativo, nem loaders/splash screens bloqueantes.
- **Nunca** coloque texto ou controle primário com `opacity: 0` aguardando scroll reveal para aparecer no carregamento inicial.
- **Nunca** deixe `aria-label` contradizer ou omitir o texto visível de um link ou botão.
- **Nunca** use cores hexadecimais diretas nos componentes JSX/TSX; defina ou reutilize tokens em `globals.css`.
