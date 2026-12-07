# Direction C: "Product Showcase" (codename *Pimenta*)

## 1. Concept

The site reads like the launch page of a small, well-run product company where the product is Matheus. Each piece of work is presented as something shipped or running. Granosi gets a "Live on Google Play" release badge, the experience timeline becomes a **changelog**, and each research system is drawn as a working **pipeline**, not a list of buzzwords. The palette is warm graphite and paper with one pepper-red accent (`--pimenta`, a nod to his middle name). That keeps it personal, and far from the usual purple AI gradient. It suits an AI/ML engineer aiming at recruiters for three reasons. Within 5 seconds, the bento shows both halves of a hybrid profile: production apps (Flutter, Play Store, LLM backend) and applied research (CV, quantum ML). The "pipeline" motif shows systems thinking, which is what separates an ML *engineer* from someone who has trained models. And the polish of a product page signals someone who finishes work.

## 2. Design tokens

Every ratio below was computed with the WCAG 2.x relative-luminance formula. AA requires at least 4.5 for body text and at least 3.0 for UI boundaries and large text.

| Role | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0E0D0C` | `#FAF7F2` | page |
| `--surface` | `#171513` | `#FFFFFF` | cards, nav |
| `--surface-2` | `#211E1B` | `#F1ECE4` | media tiles, chips, nested |
| `--border` | `#2C2824` | `#E4DDD3` | decorative hairlines only |
| `--border-strong` | `#766D63` | `#877D71` | inputs, toggles, secondary buttons |
| `--text` | `#F4F0EA` | `#1B1815` | body, headings |
| `--muted` | `#A8A096` | `#665E55` | meta, captions |
| `--accent` (pimenta) | `#FF7A4D` | `#B53C0B` | links, primary button, pulse, focus |
| `--accent-hover` | `#FF9670` | `#9A3209` | hover/active |
| `--accent-contrast` | `#1A0B05` | `#FFFFFF` | text on accent fill |
| `--signal` (teal) | `#5CCBBA` | `#0F766E` | "Live"/"Current" status dots and labels only; echoes the Granosi icon |

Measured contrast. In dark mode the values are given against bg / surface / surface-2. In light mode they are given against bg / surface (#FFF) / surface-2.

| Pair | Dark | Light |
|---|---|---|
| text | 17.10 / 16.04 / 14.61 | 16.54 / 17.68 / 15.03 |
| muted | 7.52 / 7.05 / 6.42 | 5.96 / 6.37 / 5.42 |
| accent as text | 7.53 / 7.06 / 6.43 | 5.43 / 5.81 / 4.94 |
| signal as text | 9.90 / 9.28 / 8.46 | 5.12 / 5.47 / 4.65 |
| border-strong (UI, at least 3:1) | 3.83 / 3.59 / 3.27 | 3.78 / 4.04 / 3.43 |
| accent-contrast on accent | 7.44 | 5.81 (white on hover: 7.41) |
| accent-hover on bg | 9.11 | 6.93 |

`--border` sits below 3:1 by design and must never be the only cue for an interactive boundary.

Other tokens:
- **Radii:** chip 8, button 10, card 16, bento cell 20, pill 999. A nested element gets its parent's radius minus the padding.
- **Shadows, light:** `0 1px 0 rgb(27 24 21/.04), 0 1px 2px rgb(27 24 21/.06), 0 12px 32px -16px rgb(27 24 21/.18)`.
- **Shadows, dark:** cards have no drop shadow. Use `inset 0 1px 0 rgb(255 255 255/.05)` with `--border` instead, so depth comes from tone.
- **Dot grid** (bento and media tiles only): `radial-gradient(var(--border) 1px, transparent 1px) 0 0/16px 16px`, faded with `mask-image: radial-gradient(closest-side, #000 40%, transparent)`.

## 3. Typography

All fonts are self-hosted through Fontsource, with the latin subset only. That subset covers every Portuguese diacritic, since ç, ã, õ, and é all sit inside U+00–FF. Preload only Bricolage 650 and Instrument Sans 400.

- **Display:** *Bricolage Grotesque* (`@fontsource-variable/bricolage-grotesque`, opsz plus wght). Its quirky, warm grotesque shapes give the personality; the high opsz cut is for big sizes.
- **Text:** *Instrument Sans* (`@fontsource-variable/instrument-sans`), a neutral, crisp face that is very readable at 15–17px.
- **Meta:** *JetBrains Mono* (`@fontsource-variable/jetbrains-mono`), only for dates, step numbers, and tiny labels. Never use it for paragraphs, and never style it as a prompt.

| Token | Size | Wt | LH | Tracking |
|---|---|---|---|---|
| display (H1) | `clamp(2.5rem, 1.6rem + 4.2vw, 4.75rem)` | 650 | 1.0 | -0.035em |
| h2 | `clamp(1.75rem, 1.35rem + 1.8vw, 2.75rem)` | 600 | 1.1 | -0.025em |
| h3 | `clamp(1.125rem, 1.05rem + .4vw, 1.375rem)` | 600 | 1.25 | -0.01em |
| stat | `clamp(2.25rem, 1.8rem + 2vw, 3.5rem)` | 700, `tabular-nums` | 1.0 | -0.03em |
| lead | `clamp(1.0625rem, 1rem + .3vw, 1.25rem)` | 400 | 1.55 | 0 |
| body | `1rem` | 400 | 1.6 | 0 |
| small | `.875rem` | 450 | 1.5 | 0.005em |
| meta (mono, uppercase) | `.75rem` | 500 | 1.4 | 0.08em |

Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs. Prose is capped at `max-width: 66ch`.

## 4. Layout

- **Container:** `max-width: 1200px` (1120px of content plus gutters), with gutters of `clamp(16px, 4vw, 32px)`. The grid has 12 columns and a 16px gap on desktop, 8 columns at 768px or less, and 4 columns at 480px or less.
- **Spacing scale (4px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding is `clamp(64px, 9vw, 128px)` top and bottom. A section header (meta label + h2 + one-line lede) is followed by a 48px gap.
- **Section order:** Nav → Hero → Bento overview → Experience (changelog) → Projects (product pages) → Research → Skills → Contact → Footer.

**Nav.** The nav is sticky and 64px tall. It is transparent at the top of the page. After 8px of scroll (detected with an IntersectionObserver on a sentinel element), it switches to `--surface` at 80% opacity, `backdrop-filter: blur(12px)`, and a bottom `--border`.
```
[mps●]   About  Experience  Projects  Research  Skills  Contact   [EN|PT] [☾] [Download CV]
mobile:  [mps●]                                        [CV] [≡] → sheet dialog with links + toggles
```

**Hero.** Above the fold, nothing animates (this protects LCP).
```
desktop                                                        mobile
┌───────────────────────────────────────┬──────────────┐       ┌──────────────────┐
│ ● Open to opportunities      (pill)   │ ┌──────────┐ │       │ [photo 88px] ● Open
│ Matheus Pimenta Silveira     (H1)     │ │ profile  │ │       │ Matheus Pimenta  │
│ Flutter Developer & AI/ML Engineer    │ │ .jpeg 4:5│ │       │ Silveira         │
│ (lead: intro sentence, 2 lines max)   │ └──────────┘ │       │ Flutter Dev &    │
│ [View projects] [Download CV] Contact→│ iTec FURG ·  │       │ AI/ML Engineer   │
│                                       │ FURG (meta)  │       │ lead…            │
└───────────────────────────────────────┴──────────────┘       │ [View projects]  │
                                                               │ [CV] [Contact]   │
                                                               └──────────────────┘
```
The headline follows RECOMMENDED_CHANGES §5. The photo card is 7 columns of text plus a 4-column offset; the photo has radius 20, `--border`, and a 1-degree tilt that straightens on hover. **TODO:** no CV PDF exists yet, so link to LinkedIn until Matheus adds one.

**Bento overview** (title: "At a glance / Em resumo"). Rows are `grid-auto-rows: minmax(200px, auto)` and sized by content, never by a fixed height, because PT text runs about 20% longer than EN.
```
desktop (12 col)
┌──────────────────────┬──────────────────────────────────────┐
│ A  GRANOSI  (5c×2r)  │ C  FISHERY CV PIPELINE (7c) ★signature│
│ [icon 120px, teal    │ Video→YOLO26→ByteTrack→Frames→       │
│  glow on dot grid]   │ EfficientNet/ConvNeXt/ViT→Vote       │
│ ● Live on Google Play├──────────────────┬───────────────────┤
│ Flutter·Riverpod·GCP │ B  SOPHIA (4c)   │ D  STATS (3c)     │
│ ·RAG [Play Store ↗]  │ NestJS·LLM gw·   │ 3+ yrs Flutter    │
├────────────┬─────────┴──────┬───────────┴───────────────────┤
│ G MARKET   │ F SAFEYE (5c)  │ E QUANTUM C3 (4c)             │
│ (3c) phone │ video loop +   │ NN→quantum repr→optimize→NN   │
│ crop top   │ IR camera note │ MPU 2026                      │
└────────────┴────────────────┴───────────────────────────────┘
mobile: single column, order A, C, B, D, F, E, G (one cell per row, gap 12px)
```
Every cell uses only content from `content.js`:
- **A, Granosi:** `widget.png`, the title "Granosi: Languages with AI", a "● Live on Google Play" pill in signal teal, the line "Generative AI for practice correction and assisted conversation", the chips Flutter · Riverpod · GCP · Firebase Cloud Functions · RAG & Embeddings, and a link to the Play Store. **TODO:** downloads and rating.
- **B, SophIA (Now building · iTec FURG · Oct 2026–present):** "Backend microservices for an AI-assisted medical-education platform". Mini flow: Professor / Student → NestJS → LLM gateway → OpenRouter → agents. A MongoDB chip.
- **C, Fishery Video Monitoring (FURG · May 2026–present):** the signature flow strip (§5), captioned "Modular architecture presented at MPU 2026".
- **D, Stats:** "3+ years Flutter" · "1 app live on Google Play" · "4 research roles since 2024". These are counts taken straight from the content. Nothing is invented, and real metrics go here once Matheus provides them.
- **E, Quantum C3:** Classical NN → quantum representation → optimization → optimized classical NN. "Quantum training, classical inference · MPU 2026."
- **F, SafEye (iTec FURG · Feb 2024–Oct 2025):** `safeye.gif` converted to a muted MP4/WebM loop with a poster frame. "Infrared camera control via Platform Channels + Kotlin · REST API for collection and inference."
- **G, Market Invoices:** `market.png` in a CSS phone frame, cropped to the top 40% (focus y 12%). "Built with Flutter + SQLite for a real produce-retail client." Repository link.

Every cell is an `<article>` with an h3. When a cell links somewhere, the whole card is clickable through a stretched `::after` on the title link, so there are no nested links.

**Experience** is presented as a changelog.
```
desktop                                          mobile
 OCT 2026 — PRESENT ● │ ┌ card ───────────────┐    ● OCT 2026 — PRESENT  Current
 [Current]            │ │ Research Assistant — │    ┌ card ──────────────┐
                      ● │ SophIA · iTec FURG   │    │ role · org          │
 (left col 200px,     │ │ summary / 3 bullets  │    │ summary             │
  sticky top:96px)    │ │ NestJS OpenRouter …  │    │ ▸ Details (<details>)│
                      │ └──────────────────────┘    └────────────────────┘
```

**Projects ("Shipped").** Two full-width product pages that alternate sides:
- Media on 7 columns: a tile with `--surface-2` and the dot grid, holding a device frame or the icon.
- Copy on 5 columns.

**Research.** Three cards in a 3-up grid (stacked on mobile): Fishery CV, Quantum C3, and SophIA. Each card has its own flow strip, the organization, the period, a one-line summary, and an "MPU 2026" badge where the content supports it.

**Skills.** Seven groups taken from `content.js`, in a 3-column grid (2 columns at tablet width, 1 on mobile). The Languages group is a slim full-width row at the end: Portuguese (Native) · English (full professional), per RECOMMENDED_CHANGES §3.

**Contact** is a single large surface card.
```
┌──────────────────────────────────────────────────────────────┐
│ Let's build something useful. (h2)    intro sentence (muted) │
│ ┌ LinkedIn ↗ ┐ ┌ GitHub ↗ ┐ ┌ Kaggle ↗ ┐ ┌ Download CV ┐      │
│ (link rows: icon, label, handle in mono; hover = arrow nudge)│
└──────────────────────────────────────────────────────────────┘   TODO: email address
```

**Footer.** One row on a `--border` top line. Left: "© 2026 Matheus Pimenta Silveira". Center: "Built with Astro · Hosted on GitHub Pages". Right: language and theme toggles plus "Back to top ↑". Stacks on mobile.

## 5. Signature element: the "Flow Strip"

Each system is drawn as an ordered list of real stages joined by a hairline. A small pimenta **packet** travels along that line, and each node lights up as the packet passes. The same component appears in three places: bento cell C, the research cards, and (in miniature) bento cells B and E. Repeated like this, it becomes the site's visual signature: *show the system*.

```html
<figure class="flow" data-flow style="--steps:6">
  <ol class="flow__nodes">
    <li style="--i:0"><span class="flow__n">01</span> Video <small>FishNet</small></li>
    <li style="--i:1"><span class="flow__n">02</span> Detect <small>YOLO26</small></li> …
  </ol>
  <figcaption class="sr-only">Pipeline: video, detection with YOLO26, tracking with ByteTrack, …</figcaption>
</figure>
```
```css
.flow { container-type: inline-size; position: relative; --dur: 3.6s; }
.flow__nodes { display:flex; justify-content:space-between; gap:8px; position:relative; z-index:1; }
.flow__nodes li { background:var(--surface-2); border:1px solid var(--border-strong); border-radius:999px;
  padding:6px 12px; animation: node var(--dur) linear infinite; animation-delay: calc(var(--i) * var(--dur) / var(--steps)); }
.flow::before { content:""; position:absolute; inset-inline:0; top:50%; height:1px; background:var(--border-strong); }
.flow::after { content:""; position:absolute; top:calc(50% - 1px); left:0; width:28px; height:3px; border-radius:3px;
  background:linear-gradient(90deg, transparent, var(--accent)); animation: packet var(--dur) cubic-bezier(.45,0,.55,1) infinite; }
@keyframes packet { from { transform: translateX(0) } to { transform: translateX(calc(100cqi - 28px)) } }
@keyframes node { 0%,12% { border-color: var(--accent); color: var(--text) } 20%,100% { border-color: var(--border-strong) } }
.flow:not([data-playing]) *, .flow:not([data-playing])::after { animation-play-state: paused; }
@container (max-width: 520px) { /* vertical: column list, ::before becomes a left rail; packet hidden, node lighting kept */ }
```
- **JS** (about 12 lines, one shared IntersectionObserver): set `data-playing` when the strip is at least 40% visible. Only the strip nearest the viewport center plays, so there is never more than one packet moving at a time.
- **Reduced motion** (`@media (prefers-reduced-motion: reduce)`): there is no packet (`::after { display:none }`) and no node animation. Step numbers and a static `→` between nodes carry the order. The strip still reads fully as a diagram.
- **Text:** node labels are real HTML text, so they translate, wrap, and stay selectable.

## 6. Motion principles

Motion confirms an action. It never performs for its own sake.
- **Easing:** `--ease-out: cubic-bezier(.2,.8,.2,1)`, `--ease-inout: cubic-bezier(.45,0,.55,1)`.
- **Durations:** 120ms for color and border on hover; 200ms for card lift, toggle thumb, and arrow nudge; 320ms for scroll reveal; 3.6s for the flow-strip loop.
- **Reveal:** sections below the fold fade in with `opacity 0→1` and `translateY(8px)→0`, once each, triggered by an IntersectionObserver adding `.is-in`. Bento cells stagger by 40ms each, capped at 240ms. Content is visible by default and only hidden once JS has added `html.js`, so there is never a blank page.
- **Cards:** on hover or `:focus-within`, cards lift with `translateY(-2px)`, switch to `--border-strong`, and gain the light-mode shadow step. Media inside scales to 1.02. External-link arrows nudge 2px toward the top right.
- **Theme switch:** a 200ms `document.startViewTransition` cross-fade, with an instant fallback.
- **Language:** switching languages is a route change (`/en/`, `/pt/`) with no animation.
- **Reduced motion:** a global `prefers-reduced-motion: reduce` block sets every transition and animation duration to 0.01ms, except color fades, and disables transforms, reveals, and video autoplay. SafEye then shows its poster frame with a play button.

## 7. Component specs

- **Experience item:**
  - A two-column grid (`200px 1fr`) along a 1px `--border` rail. The rail node is 10px: an accent fill with a 4px `--accent`/20% ring when Current, otherwise `--border-strong`.
  - Left column: the period in mono meta, plus a status pill ("Current" with a signal dot, or "Completed").
  - Right card: padding 24, radius 16. It holds the role (h3), then the organization (muted small), the summary (body), highlights in a `<ul>` with 6px accent square markers, and a tag row.
  - Tags are pulled from the highlights, e.g. NestJS, OpenRouter, MongoDB for SophIA.
  - SafEye embeds a 16:9 video thumbnail.
  - On mobile, highlights sit inside a `<details>` element labeled "Details".
- **Project card:**
  - Media tile with radius 20 and `aspect-ratio: 4/3`. Images use `astro:assets`, are served as AVIF/WebP, and are lazy-loaded except Granosi in the bento.
  - Body:
    - A status pill: "● Live · Google Play" or "Open source · GitHub".
    - The name (h3), the summary, and stack chips.
    - A CTA button with an ↗ icon and `rel="noopener"`. Its visually hidden text reads "(opens in new tab)" in EN and "(abre em nova aba)" in PT.
- **Skill group:**
  - A surface card with radius 16 and padding 20.
  - The header is a meta label plus a count, e.g. "AI / ML · 9".
  - Chips are 28px tall, `--surface-2`, 1px `--border`, `.8125rem` text. They are not interactive and have no hover state.
  - The list is a `<ul role="list">`.
- **Buttons:**
  - All buttons are 44px tall (the touch target), padded `0 18px`, radius 10, Instrument Sans 550 at 15px.
  - **Primary:** `--accent` fill, `--accent-contrast` text, `--accent-hover` on hover.
  - **Secondary:** `--surface` background, 1px `--border-strong`, `--text`.
  - **Ghost:** text plus an arrow; the text underlines on hover.
  - Active state: `translateY(1px)`.
  - Focus: `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }`. The accent sits at least 4.9:1 against every background.
- **Language toggle:**
  - A segmented control: `<nav aria-label="Language/Idioma">` with two `<a hreflang>` links (EN, PT), the current one marked `aria-current="page"`.
  - A sliding thumb (`--surface-2`, 200ms) under the active link; the track has a 1px `--border-strong` border.
  - Each link carries `hreflang`, and the page `<head>` carries `<link rel="alternate">`.
- **Theme toggle:**
  - An icon button (sun or moon, 20px icon, 40px hit area) with `aria-pressed` and a label taken from `ui.themeDarkAria`/`ui.themeLightAria`.
  - It defaults to `prefers-color-scheme` and persists to `localStorage`.
  - An inline `<head>` script sets `data-theme` before first paint, so the theme never flashes.

## 8. Risks and weaknesses

1. **Templated look.** Bento plus cards is the default 2024–26 SaaS layout. Without the pimenta palette, Bricolage, and the flow strips, it would read as a template. The signature has to ship, not be cut for time.
2. **Thin product evidence.** Granosi's only image is its app icon, not a screenshot. Market Invoices is a single tall screenshot with a Portuguese UI. "Product showcase" promises product visuals the repo barely has. Matheus should supply 2–3 Granosi screenshots, or the media tiles will lean on the dot grid.
3. **No real metrics yet.** The stats cell holds only safe counts. Recruiters may find it underwhelming until the TODOs for downloads, accuracy, and similar figures are filled.
4. **Performance trap.** `safeye.gif` is 5.6 MB. It must be transcoded to WebM/MP4 at 1 MB or less with a poster frame, or it will wreck LCP and Lighthouse scores.
5. **Bilingual length.** PT strings are longer and can unbalance bento cells. This needs content-sized rows and testing in both languages at 1024px, the tightest bento width.
6. **Accent semantics.** A red-orange accent can read as "error". The site has no error states, but alerts must never use the accent. Hues must also stay off-purple and off-neon to keep the warmth.
7. **Polish cost.** The micro-interactions, view transitions, device frames, and video handling add many details to verify in two themes and two languages. That makes it the most time-consuming of the directions for a single overnight build.
8. **Content not in the skill list.** NestJS, OpenRouter, YOLO26, and ByteTrack appear in experience but not in `skills`. The design shows them only as experience tags, and Matheus should decide whether to add them to the skill groups.
