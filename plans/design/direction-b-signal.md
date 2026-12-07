# Direction B: "Signal"

Dark-first, precise, technical-elegant. The site reads like the product page of a small, serious AI lab: fine grid, hairline rules, detection-box corner brackets, tracking IDs, one quiet embedding cloud. No terminal, no prompts, no blinking cursors, no neon glow.

## 1. Concept

Matheus's work, from fish detection with YOLO + ByteTrack to pupil analysis and LLM agents, turns noisy input into labeled, tracked, trustworthy signal. "Signal" makes that the visual grammar. Every piece of content is a *detection*: a project or role sits in a hairline frame whose corner brackets lock on when you hover or focus it. Each of the four practice areas (Mobile, LLM backends, Computer vision, Quantum ML) gets a persistent **track ID** (`T01` to `T04`) and color that follows it through the hero, experience, projects, and skills, the way ByteTrack keeps an identity across frames. Recruiters get the AI/ML positioning in under 5 seconds from the visuals alone, before reading a word. The restraint (one accent, mono used only for metadata, generous whitespace) signals *engineer who ships*, not *hobbyist with effects*. It also scales well: the same box/ID system makes future case-study pages easy.

## 2. Design tokens

Track colors are for identity chips and the cloud only. Body text never uses them.

| Role | Dark | Light | Notes |
|---|---|---|---|
| `--bg` | `#0B0D12` | `#F6F7F9` | page background |
| `--surface` | `#12151C` | `#FFFFFF` | cards, nav on scroll |
| `--raised` | `#181C25` | `#EDF0F4` | hover, chips, code-ish metadata |
| `--border` | `#262B36` | `#D5DBE3` | hairlines and grid (decorative, non-text) |
| `--border-strong` | `#5E6879` | `#848D9C` | button/toggle outlines (UI, >= 3:1) |
| `--text` | `#E8EAF0` | `#0E1116` | primary text |
| `--muted` | `#9AA3B2` | `#535C6B` | secondary text, dates, meta |
| `--accent` ("signal") | `#4FE3C1` | `#0A7461` | links, brackets, primary CTA, focus ring |
| `--accent-contrast` | `#04140F` | `#FFFFFF` | text on accent fill |
| `--secondary` ("track amber") | `#FFB547` | `#9A5300` | track IDs, "Present" badge, highlights |
| `--tertiary` ("quantum violet") | `#A99BFF` | `#5B4BD6` | T04 Quantum ML only |
| `--grid` | `rgb(255 255 255 / .035)` | `rgb(14 17 22 / .05)` | 24px background grid |

Track mapping: T01 Mobile = `--accent`, T02 LLM backends = `--secondary`, T03 Computer vision = `#6CB6FF` / `#1F5FAD`, T04 Quantum ML = `--tertiary`. (T03 checks: 9.04:1 on dark bg, 5.94:1 on light bg.)

**Measured WCAG 2.x contrast (computed, not estimated):**

| Pair | Dark (bg / surface / raised) | Light (bg / surface / raised) |
|---|---|---|
| text | 16.16 / 15.18 / 14.17 | 17.64 / 18.91 / 16.54 |
| muted | 7.64 / 7.18 / 6.70 | 6.30 / 6.75 / 5.91 |
| accent | 12.11 / 11.39 / 10.63 | 5.32 / 5.70 / 4.99 |
| secondary | 11.06 / 10.40 / 9.70 | 5.42 / 5.82 / 5.09 |
| tertiary | 8.16 / 7.67 / 7.16 | 5.72 / 6.14 / 5.37 |
| accent-contrast on accent | 11.77 | 5.70 |
| border-strong (UI, 3:1 min) | 3.45 / 3.25 | 3.12 / 3.35 |

Every text pair passes AA (4.5:1), and dark passes AAA. `--border` (1.3:1) is decorative only and never the sole boundary of an interactive element.
Other tokens: radius `2px` for frames and chips (precise, not bubbly) and `999px` for toggles only. Shadows: none in dark. In light, one `0 1px 2px rgb(14 17 22 / .06)`.

## 3. Typography

- **Geist** (variable, 400 to 650) for display and body. **Geist Mono** (400/500) only for metadata: track IDs, dates, stack chips, section indices. Both are free on Google Fonts and `@fontsource-variable/geist(-mono)`. Self-host, subset to Latin + Latin-Ext (PT accents), `font-display: swap`, preload only Geist's woff2 (~35 KB).
- Fallback metrics: `size-adjust` on Arial (sans) and Courier New (mono) to kill CLS.

| Token | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|
| display (hero name) | `clamp(2.5rem, 1.6rem + 4.2vw, 5rem)` | 600 | 1.02 | -0.035em |
| h2 (section) | `clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem)` | 600 | 1.1 | -0.025em |
| h3 (role/project) | `clamp(1.125rem, 1rem + .5vw, 1.375rem)` | 550 | 1.3 | -0.01em |
| lead | `clamp(1.0625rem, 1rem + .35vw, 1.25rem)` | 400 | 1.55 | -0.005em |
| body | `1rem` (17px root on >= 768px) | 400 | 1.65 | 0 |
| meta (mono) | `0.75rem` | 500 | 1.4 | 0.06em, uppercase |
| chip (mono) | `0.8125rem` | 400 | 1.2 | 0.01em |

Measure capped at `68ch` for prose. Use `font-variant-numeric: tabular-nums` for dates.

## 4. Layout

- **Grid:** 12 columns, `max-width: 1200px` content (`1320px` for the hero frame), gutters `clamp(16px, 3vw, 32px)`. Background: a fixed 24px hairline grid (CSS `linear-gradient`, no image) masked with a radial fade so it only appears near the hero and section heads.
- **Spacing scale (4px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding block is `clamp(64px, 10vw, 128px)`.
- **Section header pattern:** mono index + rule + h2: `01 / ABOUT ———————`. The index uses `--muted`, and the rule is `--border` drawn to the column edge.

**Nav:** sticky, 56px, transparent over the hero. Past 80px of scroll it becomes `--surface` at 85% with `backdrop-filter: blur(12px)` and a bottom hairline. Left: monogram "MPS" in a 2px bracket box. Center: anchor links, with the active one marked by a 2px accent underline driven by IntersectionObserver. Right: CV button (outline), PT/EN segmented toggle, theme toggle. Mobile: monogram, CV, and a menu button that opens a full-height sheet.

**Hero:** left 7 columns: eyebrow, name, positioning line, intro, CTAs, and a meta row. Right 5 columns: the **Inference panel** (signature, §5). Copy: eyebrow `SOFTWARE ENGINEER · AI/ML`, h1 name, a lead of one sentence (from `hero.intro`), CTAs "View work" (primary) and "Download CV" (outline), and a meta row with LinkedIn/GitHub/Kaggle icons plus `Rio Grande, BR` only if confirmed (TODO).

```
DESKTOP (>=1024)
┌──────────────────────────────────────────────────────────────────────┐
│ [MPS]      About  Experience  Research  Projects  Skills   [CV][PT|EN][◐]│
├──────────────────────────────────────────────────────────────────────┤
│ · · · · · · · · · · · · fine grid fades out · · · · · · · · · · · · · │
│  SOFTWARE ENGINEER · AI/ML           ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐  │
│                                      │   ·  ∙ ·    ∙   ·  · ∙      │  │
│  Matheus                             │ ┌T01──────┐  ∙ ·  ·        │  │
│  Pimenta Silveira                    │ │ (photo) │ · ∙  ┌T03──┐   │  │
│                                      │ │         │   ·  │ ∙·∙ │   │  │
│  Builds production apps and LLM      │ └─────────┘ ∙    └─────┘   │  │
│  backends, and does computer-vision  │  · ∙ ┌T02─┐  ·  ∙ ┌T04┐    │  │
│  and quantum-ML research.            │      │·∙· │      │ ∙ │    │  │
│                                      └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘  │
│  [ View work → ]  [ Download CV ]     T01 Mobile  T02 LLM backends    │
│  in  gh  kg                           T03 Vision  T04 Quantum ML      │
└──────────────────────────────────────────────────────────────────────┘

MOBILE (<640)
┌────────────────────────┐
│ [MPS]        [CV] [≡]  │
├────────────────────────┤
│ SOFTWARE ENGINEER·AI/ML│
│ Matheus                │
│ Pimenta Silveira       │
│ ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐  │
│ │ ┌T01────┐ · ∙ ┌T03┐│  │  panel: 4:3, 40 pts,
│ │ │(photo)│ ∙ · └───┘│  │  no hover; legend
│ │ └───────┘ ┌T02┐┌T04┐│ │  wraps as 2x2 chips
│ └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘  │
│ Builds production apps │
│ and LLM backends ...   │
│ [ View work → ]        │
│ [ Download CV ]        │
│ in  gh  kg             │
└────────────────────────┘
```

**About:** 2 columns: prose (7 columns), then a "Focus" card (5 columns) listing the four tracks, each with a one-line real description (for example, T03: "YOLO + ByteTrack pipelines for fishery video").
**Experience:** a single vertical timeline. The left rail (3 columns, sticky on desktop) holds the period in mono, the org, and track chips. The right side (9 columns) holds the role, summary, and highlights. Current roles get an amber `● PRESENT` badge. Mobile stacks everything with the rail on top.
**Research (new section, from experience data):** 3 frames for Fishery CV, Quantum ML, and SophIA LLM. Each has a "pipeline strip": a horizontal row of mono stage chips linked by hairline arrows (for example `DETECT → TRACK → SELECT → CLASSIFY → AGGREGATE`, or `CLASSICAL NN → QUANTUM REP → OPTIMIZE → CLASSICAL NN`). These are real, recruiter-legible architecture facts. The SafEye GIF appears here as media.
**Projects:** 2 large cards side by side (stacked on mobile): media at 16:10, title, summary, stack chips, and links. Granosi gets a "Live on Google Play" amber badge.
**Skills:** 3-column masonry of skill groups (§7). No bars or percentages.
**Contact:** a large h2 ("Let's build something that ships." / PT equivalent), the intro, and 3 large link rows (LinkedIn, GitHub, Kaggle, plus email when provided) with a hover arrow. A faint decaying loss-curve SVG spans the section top as a divider, purely decorative (`aria-hidden`).
**Footer:** hairline top, name, ©, "Built with Astro", and back-to-top. All in mono at 0.75rem.

## 5. Signature element: the Inference panel

A hero panel showing an **embedding point cloud with four tracked clusters**, one per practice area. The profile photo is itself a detection (`T01`-style bracket box, label `MATHEUS · ID 00`). The clusters drift slowly, like frames of a tracked video. Their bounding boxes follow them, and the boxes' mono labels name the track (`T03 VISION`). Hovering or focusing a legend item highlights that cluster (others fade to 25%) and offers a link that scrolls to the matching section. The same IDs reappear as chips across the site, so the hero is a legend for the whole page.

**Implementation**
- **Markup:** inline `<svg viewBox="0 0 480 400">` rendered at **build time** by an Astro component. It uses a seeded PRNG (mulberry32) to place 4 Gaussian clusters of 12 to 16 points each (56 `<circle r=1.6>` in total, plus 18 background "noise" points). The static SVG is the complete, meaningful first paint, so there is no layout shift and nothing depends on JS.
- **Boxes:** each is a `<g>` of 4 corner-bracket `<path>`s plus a `<text>` label in Geist Mono. Box bounds are the cluster's bounding rect plus 8px of padding, computed at build time.
- **Photo:** an `<image>` or overlaid `<img>` (AVIF/WebP, 320px, `fetchpriority=high`) clipped inside the panel at top-left, with its own bracket box.
- **Motion island (~2.5 KB min+gz, vanilla TS, no deps):** every cluster gets a slow Lissajous offset (amplitude 6 to 10px, period 14 to 22s). Points jitter at most 1.5px around their cluster offset. A single rAF loop updates the cluster `<g>` `transform` values (4 writes per frame, not 74), and boxes move with their group. Labels on boxes are static text. No fake confidence numbers ever animate (see §8).
- **Lifecycle:** start after `requestIdleCallback`, pause through IntersectionObserver when offscreen and on `visibilitychange`, and cap updates to 30fps (skip alternate frames).
- **Interaction:** the legend is a real `<ul>` of buttons, and `aria-describedby` points to the visually hidden sentence "Four focus areas: mobile, LLM backends, computer vision, quantum ML." The SVG itself has `role="img"` plus that label. Clusters are not focusable, so keyboard users get the same function through the legend.
- **Budget:** SVG under 9 KB inline, JS 2.5 KB gz, 0 dependencies, no canvas or WebGL. The target is under 1ms per frame of scripting and no impact on LCP (the LCP element is the h1 text).
- **Reduced motion:** `prefers-reduced-motion: reduce` means the island never starts the loop. The static build-time frame is shown, and legend highlighting still works as an instant opacity swap. With JS disabled, the static frame shows and the legend items are plain anchor links.
- **Reused motif (CSS only):** `.detect` frames everywhere use 4 corner brackets drawn with 4 `background` linear-gradients (no extra DOM). On `:hover` and `:focus-within` they animate from 8px to 14px long and change color from `--border-strong` to `--accent`. That "lock-on" is the site's single micro-interaction vocabulary.

## 6. Motion principles

- **Purpose only:** motion means "the system found something". Brackets lock on, a section enters, a track highlights. Nothing loops except the hero cloud.
- **Easing:** `--ease-out: cubic-bezier(.2,.8,.2,1)` for entering and `--ease-snap: cubic-bezier(.3,1.4,.5,1)` for the bracket lock-on (a tiny overshoot).
- **Durations:** 120ms (color, toggle thumb), 200ms (bracket lock-on, button press), 420ms (section reveal: `opacity 0 to 1` and `translateY(8px to 0)`, staggered 40ms per child, max 5), and 14 to 22s (hero drift).
- **Reveals:** done with CSS `@starting-style` or a single IntersectionObserver that adds `.in` once and never re-animates. Above-the-fold content is never hidden before JS runs. Only below-the-fold sections get `.pre-reveal`, and only when the `js` class is present on `<html>`.
- **Theme switch:** View Transitions API cross-fade at 180ms when supported, otherwise instant.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` sets `*{animation:none!important; transition-duration:.01ms!important; scroll-behavior:auto}`. Reveals become instant, and brackets still change color but don't grow.

## 7. Component specs

**Experience item.** `.detect` frame, padding 24/32px, `--surface` background.
- Rail: period in mono meta (`OCT 2026 — PRESENT`), org in `--muted`, and track chips (`T02 LLM`).
- Body: h3 role (with the "— SophIA" suffix split into a muted span), a summary in lead/muted, and highlights in a `<ul>`. Bullets are 6px squares in the track color, not dots.
- The optional media (SafEye GIF) is a 16:10 thumbnail that opens a `<dialog>` lightbox, and it is lazy-loaded.
- Hover/focus: brackets lock on. The whole card is not a link, so there are no nested-link traps.

**Project card.**
- Media sits on top with `object-position` taken from `focus` in content.js, inside a 1px `--border` frame on `--raised` with a subtle 24px grid behind transparent screenshots.
- Below the media: a mono meta row (`PROJECT · FLUTTER`), h3, a 3-line summary, stack chips (`--raised` background, 2px radius, mono 13px, maximum 6 before "+n"), and a CTA link with a `↗` arrow and `aria-label` "(opens in new tab)".
- The card has one primary link, which is stretched with `::after` so the whole card is clickable, while the chips stay non-interactive.

**Skill group.** h3 small caps in mono meta, preceded by a track swatch (an 8px square), then a wrapped list of plain text items separated by `·` in `--muted`. Using text rather than pills keeps the section calm. "Languages" (spoken) sits last as a compact row.

**Buttons.** Height 44px, padding 0 20px, Geist 15px/550, radius 2px.
- Primary: `--accent` fill with `--accent-contrast` text. On hover the fill shifts 6% lighter (dark) or darker (light) and the arrow moves 3px.
- Secondary: transparent with a 1px `--border-strong` border, changing to `--accent` on hover.
- Focus: `outline: 2px solid var(--accent); outline-offset: 3px` on every interactive element.
- Active: `translateY(1px)`.

**Language toggle.** A segmented control of 2 `<a>` elements (`PT` | `EN`), because they are real routes (`/pt/`, `/en/`) with `hreflang`, not JS state. The active one uses `--raised` with `aria-current="true"`. The container is 32px with a 1px `--border-strong`, in mono 12px. On first visit with no saved choice, `/` redirects by `navigator.language`, with a static fallback to EN.

**Theme toggle.** A 32px icon `<button aria-pressed>` with a sun/moon glyph morph and an `aria-label` from `ui.themeDarkAria`/`themeLightAria`. The default is the system preference and the choice persists in `localStorage`. A blocking inline script under 300 B in `<head>` sets `data-theme` before paint to avoid a flash.

## 8. Risks and weaknesses

1. **Gimmick drift.** The ML metaphor is easy to overdo (scan lines, fake HUDs, glowing boxes). This direction depends on discipline: brackets and IDs only, a single animated element, and nothing that looks like a sci-fi overlay. Reviewers should check that each ML motif still reads as decoration and not as UI noise.
2. **Fake metrics temptation.** "Confidence scores" are on-brand, but any number like `0.97` next to a skill or person reads as an invented claim. That conflicts with the brief's no-invented-metrics rule and is a known recruiter turn-off. **Decision: no numeric scores anywhere. Use only IDs, dates, and real stage names.**
3. **Mono overuse.** Too much Geist Mono drifts toward the banned terminal look. Keep mono under about 10% of visible text, limited to metadata and never in paragraphs or headings.
4. **Cold or generic risk.** Dark, techy, and teal is a crowded look among AI startups. Personality has to come from content: the real pipelines, the fishery and pupil work, and the photo as a "detection". The light theme (warm near-white, deep teal) may end up as the more distinctive of the two.
5. **The photo as a "detection" could feel odd** to some viewers. Mitigation: a neutral label (`MATHEUS · ID 00`, not "person 0.99"), with a plain framed photo as the fallback if it tests poorly.
6. **Thin project section.** Only 2 consumer projects exist, while research carries the ML story. The Research section with pipeline strips does a lot of the work, and it depends on content the user must approve (stage names come straight from content.js).
7. **Track color mapping adds cognitive load** if the legend isn't obvious. Every color is always paired with a text label, never color-only, which also satisfies WCAG 1.4.1.
8. **Light theme accent is less punchy** (deep teal at 5.3:1 against vivid mint in dark), so the two themes feel more different than in a single-hue system. That is acceptable, but both need screenshot QA.
