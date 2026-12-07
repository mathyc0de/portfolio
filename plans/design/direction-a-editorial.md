# Direction A: "Editorial" (working title: *The Monograph*)

## 1. Concept

The site reads like a carefully set issue of a research journal about one engineer. It uses a warm paper-white page, a serif display face with real optical sizing, numbered sections (§01–§06), figure captions, a colophon, and one vermilion accent used only where it means something. The layout uses a strict 12-column Swiss grid with a narrow left "margin column" for section numbers, dates and labels, the way academic papers and good magazines hang metadata in the margin. This suits Matheus because his story is *engineering plus research*. A pure "dev dark mode" site undersells the research, and a pure academic site undersells the production apps. The editorial frame holds both: production work is presented as "Selected Work" spreads, and research as abstracts with typeset pipelines. Recruiters get a clear hierarchy (name, positioning, evidence, CV) and a calm, confident page that stands out among neon-gradient dev portfolios. The craft also shows in the details recruiters notice without naming them: rhythm, alignment and restraint.

Positioning line (EN, built only from existing facts; final copy to follow RECOMMENDED_CHANGES §5/§6):
> **Flutter Developer & AI/ML Engineer.** I build AI-powered products, from a production app on Google Play and LLM backends in NestJS to computer-vision and quantum-ML research at FURG.

## 2. Design tokens: color

Light is the hero theme. Neutrals are warm (paper and ink), not blue-grey. The accent is **vermilion** (Swiss poster red-orange, also the color of the brackets in §5).

| Role | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F5F3EE` | `#121211` | page |
| `--surface` | `#FBFAF7` | `#1A1A18` | raised blocks, figure mats, nav on scroll |
| `--text` | `#16150F` | `#ECEAE3` | body, headings |
| `--muted` | `#5C5A52` | `#A3A096` | meta, captions, dates |
| `--border` | `#D9D5CB` | `#34332F` | hairline rules (decorative only) |
| `--border-strong` | `#8A867B` | `#6B6960` | outlines of interactive controls (≥3:1) |
| `--accent` | `#C2370F` | `#FF7547` | links, §-numbers, brackets, primary button, focus ring |
| `--accent-contrast` | `#FFFFFF` | `#121211` | text on accent fill |
| `--accent-subtle` | `#F6DDD2` | `#3A2219` | `::selection`, active row tint (with `--text` only) |

Contrast checked with the WCAG 2.x relative-luminance formula:

| Pair | Light | Dark | Passes |
|---|---|---|---|
| text / bg | 16.49 | 15.57 | AAA |
| text / surface | 17.52 | 14.48 | AAA |
| muted / bg | 6.23 | 7.16 | AA (AAA dark) |
| muted / surface | 6.62 | 6.66 | AA |
| accent / bg (link text) | 4.92 | 7.04 | AA |
| accent / surface | 5.23 | 6.55 | AA |
| accent-contrast / accent (button) | 5.46 | 7.04 | AA |
| border-strong / bg (UI boundary) | 3.28 | 3.40 | AA non-text (3:1) |
| text / accent-subtle | 14.10 | 12.26 | AAA |

Rules: `--border` (1.32 and 1.48) is decorative only and never the sole boundary of a control. In light mode, accent text on `--accent-subtle` is 4.21, which **fails** AA, so tinted areas always use `--text`. The focus ring is `2px solid var(--accent)` with a `3px` offset (≥3:1 against bg in both themes). Theme switching sets `color-scheme: light dark` and swaps tokens on `[data-theme]`.

## 3. Typography

Three families, all free on Google Fonts and Fontsource, self-hosted through `@fontsource-variable/*`, subset to latin + latin-ext (needed for PT diacritics), `font-display: swap`. Only the display serif is preloaded.

- **Display / headings / lede:** *Newsreader* (variable: `wght` 200–800, `opsz` 6–72, true italics). A contemporary serif drawn for screens. `font-optical-sizing: auto` lets the huge name use the fine high-contrast cut while small headings stay sturdy.
- **Body / UI:** *Geist* (variable 100–900). A neutral grotesk that keeps the engineering half of the identity crisp.
- **Labels / meta / pipelines:** *Geist Mono* (400–500). Used sparingly for §-numbers, dates, stack lists and bracket labels. It is a technical voice, not a terminal aesthetic.

| Token | Family | Size | Weight | LH | Tracking |
|---|---|---|---|---|---|
| `--fs-display` (name) | Newsreader | `clamp(3rem, 1.6rem + 6.2vw, 7.5rem)` | 360 | 0.94 | -0.03em |
| `--fs-h2` (section) | Newsreader | `clamp(2rem, 1.45rem + 2.4vw, 3.5rem)` | 400 | 1.04 | -0.02em |
| `--fs-h3` (role, project) | Newsreader | `clamp(1.375rem, 1.2rem + 0.7vw, 1.875rem)` | 500 | 1.18 | -0.01em |
| `--fs-lede` | Newsreader | `clamp(1.25rem, 1.08rem + 0.75vw, 1.75rem)` | 400 (italic for emphasis) | 1.38 | -0.005em |
| `--fs-body` | Geist | `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)` | 400 | 1.62 | 0 |
| `--fs-small` | Geist | `0.875rem` | 450 | 1.5 | 0.005em |
| `--fs-label` | Geist Mono | `0.75rem` | 500, uppercase | 1.4 | 0.08em |

Measure: body max `66ch`, lede max `30ch`. Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs, plus `hyphens: auto` with a correct `lang` attribute (PT words run long). In dark mode, Newsreader gets `wght +20` and `opsz` is capped at 48, because thin hairlines bloom on dark backgrounds. Enable `font-variant-numeric: tabular-nums` for dates.

## 4. Layout

**Grid:** 12 columns, `--gutter: clamp(1rem, 2.5vw, 2rem)`, page padding `clamp(1.25rem, 5vw, 4rem)`, content max-width `1240px` (the hero may bleed to `1440px`). Columns 1–3 form the **margin column** for §-number, label and dates. Columns 4–12 hold the content, and text inside them is capped at 66ch. Below 820px the grid collapses to one column and the margin column becomes an inline kicker above each block.

**Spacing scale (4px base):** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192`. Section padding is `clamp(96px, 14vw, 192px)` vertically. A full-width 1px `--border` rule plus the §-label opens every section, like a magazine department header.

**Nav:** sticky, 64px tall, transparent at the top. After 24px of scroll it gets a `--surface` background at 92% with `backdrop-filter: blur(8px)` and a hairline bottom border. On the left is a wordmark, "Matheus P. Silveira" set in Newsreader 500. In the center are text links (Geist 15px). On the right are `EN / PT` and the theme button. On mobile the center links collapse into a "Menu" text button that opens a full-screen sheet with large serif links. The active section is shown by the tracking bracket (§5).

**Hero, desktop (≥1024px):**
```
┌───────────────────────────────────────────────────────────────────────────────┐
│ Matheus P. Silveira     About  Experience  Work  Research  Skills  Contact  EN/PT ◐ │
├───────────────────────────────────────────────────────────────────────────────┤
│ §00 — PORTFOLIO                                                               │
│                                                     ┌─          ─┐            │
│ Matheus                                              ID 01 · MATHEUS          │
│ Pimenta Silveira                                    │   portrait   │          │
│                                                     │   4:5, color │          │
│ Flutter Developer & AI/ML Engineer.                 └─          ─┘            │
│ I build AI-powered products, from a production       Fig. 1 — The author.     │
│ app on Google Play and LLM backends to computer-                              │
│ vision and quantum-ML research at FURG.                                       │
│                                                                               │
│ [ View selected work → ]  [ Download CV ↓ ]   Contact ↗                       │
│ ───────────────────────────────────────────────────────────────────────────── │
│ NOW  Research Assistant, SophIA · iTec FURG   FLUTTER  3+ years   SHIPPED  Google Play │
└───────────────────────────────────────────────────────────────────────────────┘
  cols 1–8: name/lede/CTAs     cols 9–12: portrait     bottom: "standfirst" fact strip
```
**Hero, mobile (<820px):**
```
┌────────────────────────────┐
│ M. P. Silveira     Menu  ◐ │
├────────────────────────────┤
│ §00 — PORTFOLIO            │
│ Matheus                    │
│ Pimenta                    │
│ Silveira                   │
│ ┌─                    ─┐   │
│  ID 01 · MATHEUS           │
│ │  portrait 4:5 (60vw) │   │
│ └─                    ─┘   │
│ Flutter Developer &        │
│ AI/ML Engineer. I build…   │
│ [ View selected work → ]   │
│ [ Download CV ↓ ]          │
│ NOW  SophIA · iTec FURG    │
│ FLUTTER  3+ years          │
└────────────────────────────┘
```
The fact strip uses only facts already in the content. It has no invented metrics, and every "TODO metric" slot stays out until Matheus supplies a number.

**§01 About:** the margin column holds the label "About". Content columns 4–10 hold paragraph one as a Newsreader lede and paragraph two in Geist body. A pull quote in italic serif hangs into columns 10–12 on desktop (taken verbatim from the about text, e.g. "from production consumer apps to high-impact scientific software").
**§02 Experience:** a vertical list, not a zig-zag timeline (§7). Entries are ordered newest first and separated by hairlines. Current roles get a small "Present" mono tag in accent.
**§03 Selected Work:** Granosi and Market Invoices as full-width "spreads". The image sits in a bracketed figure (cols 1–7) and the text in cols 8–12. The second spread mirrors the first.
**§04 Research:** three "abstracts" (SophIA LLM platform, Fishery CV pipeline, Quantum C3), shown in three columns on desktop and stacked on mobile. Each has a mono kicker (`COMPUTER VISION · MPU 2026`), a serif title, a two-sentence abstract and a **typeset pipeline**: `video → YOLO26 → ByteTrack → frame select → species clf → temporal vote`. Each arrow is a real `→` glyph in Geist Mono, and the pipeline wraps gracefully. SafEye's GIF appears here as Fig. 4 (paused by default, see §6).
**§05 Skills:** a book-index table (§7).
**§06 Contact:** a large serif statement, "Open to new opportunities and collaboration.", followed by three big links (LinkedIn, GitHub, Kaggle) as full-width rows with hairlines between them. Each row shows the label on the left and the handle plus ↗ on the right, and the whole row is clickable. The CV button repeats here.
**Footer / colophon:** two columns. On the left: "© 2026 Matheus Pimenta Silveira". On the right, a small colophon: "Set in Newsreader, Geist & Geist Mono. Corner brackets reference the detection boxes from my computer-vision work. Built with Astro." The colophon is the editorial wink that explains the signature element.

## 5. Signature element: "Tracking brackets"

A detection bounding box, reduced to four corner brackets plus a persistent **track label** (`ID 01 · MATHEUS`, `ID 02 · GRANOSI` …). It comes directly from his CV work (YOLO detection plus ByteTrack's persistent IDs) and is used in three places:

1. **Hero portrait:** the brackets *draw in* on load. The label shows a track ID and a name only, never a fake confidence score.
2. **Figures (project images, SafEye GIF):** brackets sit 8px outside the image. On hover or focus-within of the spread they tighten to 0px, as if the box were refining onto the object.
3. **Nav "tracker":** one bracket box follows the active section link as you scroll and slides to whichever link you hover, the way a tracker follows an object across frames.

**Implementation (no libraries, under 1 KB JS):**
- Figure brackets: a wrapper `.tracked` with `position: relative` and one inline SVG overlay `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">` containing four `<path>` L-shapes, with `vector-effect: non-scaling-stroke`, `stroke: var(--accent)` and `stroke-width: 1.5`. A pure-CSS alternative is two pseudo-elements, each carrying two corners through `background: linear-gradient(var(--accent),var(--accent))` slices (8 gradient layers, 14px arms). Tightening is done by transitioning `inset: -8px → 0`.
- Draw-in: each path has `pathLength="1"`, `stroke-dasharray: 1` and `stroke-dashoffset: 1 → 0` over 700ms, staggered 60ms per corner. The label `<span class="track-label">` (Geist Mono 11px uppercase, `--accent-contrast` on an `--accent` fill, sitting on the top-left edge) fades and slides 4px.
- Nav tracker: one absolutely positioned `<span class="tracker" aria-hidden="true">` inside the nav list. An `IntersectionObserver` (`rootMargin: "-45% 0px -50% 0px"`) sets `aria-current="true"` on the active link. JS reads that link's `offsetLeft` and `offsetWidth` and sets `--x` and `--w`. The tracker uses `transform: translateX(var(--x)); width: var(--w)` with `transition: 320ms var(--ease-out)`. Without JS, active state falls back to an underline.
- **Reduced motion:** brackets render fully drawn and static, figure brackets don't tighten, and the tracker jumps instantly with no transition. Everything is decorative (`aria-hidden`), so screen readers lose nothing. The meaning is already conveyed by `aria-current` and the figcaption.

## 6. Motion principles

Motion is restrained: it confirms state and does not perform.
- **Easing:** `--ease-out: cubic-bezier(0.2, 0.7, 0.1, 1)`; `--ease-in-out: cubic-bezier(0.6, 0, 0.2, 1)`.
- **Durations:** micro (hover, underline) `150ms`; component (bracket tighten, tracker, menu) `240–320ms`; entrance (hero only) `600–700ms`.
- **Hero entrance:** name lines rise 12px and fade (staggered 80ms), then the lede, CTAs and brackets draw. Total under 1.1s. Content is never hidden if JS fails (pure CSS `@keyframes`, `animation-fill-mode: both`).
- **Section reveal:** one subtle effect only. Each section's header rule scales `scaleX(0 → 1)` from the left over 500ms when it enters the viewport (`animation-timeline: view()` with an IO fallback). Body text doesn't animate, since recruiters skim and text that moves is slower to read.
- **Theme switch:** a View Transitions API cross-fade of 250ms where supported, otherwise an instant swap. Colors are not transitioned on `*`.
- **SafEye GIF:** replaced by a muted `<video>` (smaller than a GIF) that is paused by default and shows a play button. It never autoplays under reduced motion.
- **`prefers-reduced-motion: reduce`:** all `animation-duration` and `transition-duration` become `0.01ms`, smooth scrolling is turned off, and the static states described in §5 apply.

## 7. Component specs

**Experience item:** a `<article>` on the grid. The margin column (cols 1–3) holds the period in Geist Mono tabular (`OCT 2026 — PRESENT`) and the company in Geist 500 `--muted` below it. Content (cols 4–11) holds the role as an `h3` serif with the project name after an em-dash in *italic*, then the summary in body text, then highlights as a list with a hanging `–` marker in `--accent` (`padding-left: 1.25em; text-indent: -1.25em`). Items are separated by a 1px `--border`, with 48px of padding. Current roles get a `PRESENT` tag (mono label, 1px accent outline, accent text, 4.92 ratio). There are no cards, shadows or icons.

**Project spread:** a `<figure class="tracked">` in cols 1–7 holds the image at 16:10 with `object-fit: cover`, `object-position` driven by the content's `focus` values, a `--surface` mat with 24px padding and a 1px border. A `figcaption` in mono `--muted` reads "Fig. 2 — Granosi, Google Play listing." The text column (cols 8–12) contains a large serif index number `01` in `--muted`, a title `h3`, the summary, the stack as an inline mono list joined by ` / ` (not pills), and a link styled as a tertiary button with ↗. The whole spread has a single link target (the title link is stretched over the figure with `::after`) so keyboard users get one tab stop. Hover or focus-within tightens the brackets.

**Skill group (book index):** a `<dl>` laid out as a table. The `dt` (cols 1–3) is a mono label such as `AI / ML`. The `dd` (cols 4–12) is a single paragraph of items in Newsreader 1.25rem, separated by thin mid-dots `·` in `--muted`. AI/ML is listed first. Rows have hairlines between them. The section reads like the index of a book, not a wall of chips, and stays fast to scan.

**Buttons:**
- Primary: `--accent` fill, `--accent-contrast` text, Geist 500 15px, height 48px, padding 0 22px, radius 2px (nearly square, as in print), trailing arrow that moves 3px on hover; hover darkens the fill 8% (light) or lightens it (dark).
- Secondary: transparent, 1px `--border-strong`, `--text`; on hover the border becomes `--text`.
- Tertiary/link: `--accent` text, underline at `text-underline-offset: 0.22em` and `1px` thickness, `2px` on hover.
- All buttons have a minimum 44×44 target and the focus ring defined in §2. "Download CV" uses `download` and shows `PDF · EN` / `PDF · PT` in a mono suffix once the PDF exists (open question).

**Language toggle:** real links to `/en/…` and `/pt/…` (Astro i18n routes, so each language is statically rendered for SEO, with `hreflang` alternates). The toggle shows `EN / PT` in Geist Mono, the current language in `--text` with `aria-current="page"` and the other in `--muted`, inside a 44px tall hit area. It includes `lang` on each link and `aria-label="Language: Português"`, and it preserves the hash/section when switching.

**Theme toggle:** a 44×44 icon button showing a half-filled circle SVG (◐) that rotates 180° between themes (200ms, none under reduced motion). It is an `aria-pressed` button with a label from content (`themeDarkAria` / `themeLightAria`). An inline `<head>` script reads `localStorage`, then `prefers-color-scheme`, and sets `data-theme` before first paint, so there is no flash. Default: follow the system; when nothing is set, use light.

## 8. Risks and weaknesses

- **The serif may read as "humanities" rather than "engineer".** Mitigations: Geist and Geist Mono carry every technical element, typeset pipelines put real model names on screen, and the brackets keep a CV and tooling flavor. A recruiter still might not register "AI/ML" in 5 seconds unless the positioning line is strong, and the copy matters more here than in flashier directions.
- **Whitespace costs scroll.** Generous spacing pushes evidence below the fold, especially on mobile. The fact strip and an early "View selected work" CTA compensate, and section padding must be tuned against real screenshots.
- **Few images.** There are only three project visuals (Granosi widget, Market Invoices, SafEye GIF) and none for SophIA, Fishery or Quantum. The editorial style relies on type, which is good, but the Research section can feel text-heavy. Typeset pipelines help, and a simple SVG diagram per abstract could be a v2 addition.
- **Light as hero theme.** Many developers and recruiters browse in dark mode. The dark theme must be designed equally well (weight and opsz adjustments, warm near-black), not merely inverted, or half the audience sees the weaker version.
- **Brackets can become a gimmick.** If they are used on everything, they turn into noise. Limit them to the portrait, figures and the nav tracker, never cards or buttons.
- **Font payload.** Variable Newsreader with opsz plus italics is roughly 90–120 KB per subset. Ship the upright latin subset preloaded, load italics lazily (used only in the lede and pull quote), and accept a slight FOUT.
- **Subtlety is not always memorable.** Compared with a bolder direction, this one wins on credibility and polish but may be remembered less vividly. Its memorability depends on execution quality, which is unforgiving of misaligned grids or sloppy spacing.
- **PT strings run about 20–30% longer.** Headings like "Desenvolvedor Flutter e Engenheiro de IA/ML" wrap differently, and both locales need screenshot checks at 360px.
