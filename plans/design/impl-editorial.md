# Implementation plan: Direction A, "Editorial"

**Branch:** `redesign-editorial` (from `redesign` @ d5d4fe3). Alternative to the shipped "Signal" design; never merged into `main` or `redesign` by this work.
**Brief:** `direction-a-editorial.md`. **IA/copy:** `content-strategy.md`. **Content:** `src/data/content.ts` only.

## 0. What changes against the brief, and why

`decision.md` names two weaknesses of Editorial. The plan answers both directly:

| Weakness | Answer in this build |
|---|---|
| Reads as "humanities", not engineering | The role line `SOFTWARE ENGINEER · AI/ML` sits above the name in mono accent; the lede says "Software engineer building AI into *real products*". Geist / Geist Mono carry every technical element. Each research role has a typeset pipeline with real model names (YOLO26, ByteTrack, CNN/ViT) set in a sidenote column, and stacks are mono lists. The detection-bracket motif stays. |
| Pushes evidence down the page | Hero is compact (no full-viewport hero): name, lede, CTAs and a 4-item "standfirst" fact strip with links to the evidence all sit above the fold at 1440×900. Section padding is `clamp(72px, 9vw, 128px)`, not the brief's 192px. Experience is the first section, not About. |

Other deviations from the brief (all deliberate):
- **Section order** follows the content strategy: Hero → §01 Experience → §02 Projects → §03 Skills → §04 About → §05 Contact. No separate Research section, and no Quantum C3 (removed from content).
- **No track IDs (T01–T03).** That is a Signal device. `tracks` and every `track` field are removed from `content.ts`. Bracket labels use figure IDs instead: `ID 01 · MATHEUS`, `ID 02 · GRANOSI`, `ID 03 · MARKET INVOICES`, `ID 04 · SAFEYE`.
- **Language toggle** stays on the existing routes `/portfolio/` and `/portfolio/pt/` (not `/en/`), and keeps the hash when switching.
- **Default theme:** stored choice → system preference → light (light is the hero theme).

## 1. Grid and spacing

- Container: max `1240px`, side padding `clamp(1.25rem, 5vw, 4rem)`.
- 12 columns, gutter `clamp(1rem, 2.5vw, 2rem)`.
- **Margin column** = cols 1–3 (meta: §-number, dates, org, labels). **Body** = cols 4–9 (text, capped at 66ch). **Sidenote** = cols 10–12 (pipelines, figures, pull quote), Tufte style.
- ≥1100px: three zones. 820–1099px: margin + body (sidenotes drop under the body, pipelines become an inline `→` line). <820px: one column; the margin column becomes an inline kicker row.
- Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Section padding `clamp(72px, 9vw, 128px)`. Every section opens with a full-width 1px rule and a department header.

## 2. Type scale

| Token | Family | Size | Wt | LH | Tracking |
|---|---|---|---|---|---|
| `--fs-display` (name) | Newsreader | `clamp(3rem, 1.4rem + 5.6vw, 6.75rem)` | 360 (dark +20) | 0.94 | -0.03em |
| `--fs-h2` | Newsreader | `clamp(2.25rem, 1.5rem + 2.6vw, 3.75rem)` | 380 | 1.02 | -0.02em |
| `--fs-h3` | Newsreader | `clamp(1.5rem, 1.25rem + 0.8vw, 2rem)` | 450 | 1.15 | -0.01em |
| `--fs-lede` | Newsreader | `clamp(1.25rem, 1.08rem + 0.75vw, 1.75rem)` | 400 / italic | 1.32 | -0.005em |
| `--fs-index` (skills) | Newsreader | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` | 400 / 600 | 1.5 | 0 |
| `--fs-body` | Geist | `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)` | 400 | 1.62 | 0 |
| `--fs-small` | Geist | `0.875rem` | 450 | 1.5 | 0 |
| `--fs-label` | Geist Mono | `0.75rem` | 500 upper | 1.4 | 0.08em |

Fonts: `@fontsource-variable/newsreader` (opsz + wght axes, upright + italic), Geist, Geist Mono; only the latin upright Newsreader file is preloaded. `text-wrap: balance` on headings, `pretty` on paragraphs, `hyphens: auto` on body copy (with correct `lang`). Dark mode: serif weight +20 and display `opsz` capped at 48. Dates use `tabular-nums`.

## 3. Color tokens

Exactly the brief's table (verified with `contrast.py`, WCAG 2.x):

| Role | Light | Dark | Key ratio (L / D) |
|---|---|---|---|
| `--bg` | `#F5F3EE` | `#121211` | text 16.49 / 15.57 |
| `--surface` | `#FBFAF7` | `#1A1A18` | |
| `--text` | `#16150F` | `#ECEAE3` | |
| `--muted` | `#5C5A52` | `#A3A096` | on bg 6.23 / 7.16 |
| `--border` | `#D9D5CB` | `#34332F` | decorative only |
| `--border-strong` | `#8A867B` | `#6B6960` | control edge 3.28 / 3.40 |
| `--accent` | `#C2370F` | `#FF7547` | on bg 4.92 / 7.04 |
| `--accent-contrast` | `#FFFFFF` | `#121211` | on accent 5.46 / 7.04 |
| `--accent-subtle` | `#F6DDD2` | `#3A2219` | `::selection`; only `--text` on it |

Accent is used only where it means something: role line, §-numbers, brackets, links, the primary button, the "Current" tag, pipeline arrows, focus ring. Focus: `2px solid var(--accent)`, offset 3px.

## 4. Sections

**Nav (64px, sticky).** Wordmark "Matheus P. Silveira" (Newsreader 500) left; links center (Geist 15px) with the bracket **tracker** that follows the active section (IO) and the hovered/focused link; right: `CV ↓` text link, `EN / PT` (mono), theme button (◐ rotates). Transparent at top, `--surface` 92% + blur + hairline after 24px. <960px: links collapse into a "Menu" text button that opens a full-screen sheet with large numbered serif links and the CV link; `main`/`footer` become `inert`, Esc closes and returns focus.

**Hero.**
```
desktop ≥1100                                         mobile <820
SOFTWARE ENGINEER · AI/ML (mono accent)               SOFTWARE ENGINEER · AI/ML
Matheus                                ┌ID 01·MATHEUS Matheus
Pimenta Silveira                       │ portrait 4:5│ Pimenta
Software engineer building AI into     └            ┘ Silveira
real products. (serif lede, italic em)  Fig. 1 — …   [portrait 4:5, 64vw, brackets]
I build Flutter apps … (Geist muted)                  lede, sub
[See my work →] [Download CV · PDF EN] Get in touch   [See my work →] (full width)
● Open to new opportunities · Remote or hybrid …      [Download CV]
──────────────────────────────────────────────────    availability
01 MOBILE  | 02 PRODUCT | 03 COMPUTER VISION | 04 RESEARCH   (2×2 grid → 1 col at 360)
```
Fact strip = the four `hero.highlights`, each a link to its evidence, serif text + mono label + ↘.

**§01 Experience.** Department header (rule, `§01` + label in margin col, h2 + lead in body). Each role is an `<article>` on the grid: margin col = period (mono, tabular), org, `CURRENT` tag (accent outline), type; body = h3 project name (serif), role line, summary, bullets with hanging accent en-dash, stack as `A / B / C` mono; sidenote = typeset pipeline (numbered vertical list with `↓` between stages) or, for SafEye, the tracked figure with the demo video (paused by default, play button, never autoplays). Hairlines between roles.

**§02 Projects.** Two spreads. Granosi: figure (cols 1–7) on a `--surface` mat with tracked brackets + figcaption "Fig. 2 — …"; text (cols 8–12): big muted index `01`, label (mono accent), h3, tagline (serif italic), body, stack, CTA link ↗. Market Invoices mirrors it (text left, figure right). Brackets tighten (inset 10px → 0) on hover / focus-within.

**§03 Skills.** Book index `<dl>`: `dt` mono label in margin col, `dd` serif list with `·` separators. `core` items are **bold**, as in a book index ("bold entries are principal"); the lead explains it. `also` items are listed in italic after "Also".

**§04 About.** Paragraph 1 as serif lede, the rest in Geist body; a pull quote taken verbatim from paragraph 1 ("where production apps meet applied research") hangs in the sidenote column. Facts as a hairline-separated `<dl>`: Based in, Work model, Education, Languages, Research home.

**§05 Contact.** "Let's talk." at display size, body text, then full-width link rows (Email, LinkedIn, GitHub, Kaggle): label in serif left, handle in mono right + ↗; the whole row is the link; hover shifts the arrow and tints the row. CV button repeated.

**Footer / colophon.** © year + name; colophon: "Set in Newsreader, Geist and Geist Mono. The corner brackets come from the detection boxes in my computer-vision work. Built with Astro, hosted on GitHub Pages." + back to top.

## 5. Components

`Nav`, `Hero`, `SectionHead`, `Experience`, `Projects`, `Skills`, `About`, `Contact`, `Footer`, `Tracked` (figure wrapper: SVG corner brackets with `pathLength=1`, `non-scaling-stroke`, track label), `Icon` (small set, inline SVG). Global styles: tokens, base, `.grid12`, buttons (primary / secondary / link), labels, skip link, sr-only, focus.

## 6. Motion

- Easing `--ease-out: cubic-bezier(0.2, 0.7, 0.1, 1)`. Micro 150ms, component 240–320ms, entrance 600–700ms.
- Hero entrance (pure CSS, `both` fill): name lines rise 12px + fade (80ms stagger), lede/CTAs follow, portrait brackets draw in (dash offset, 60ms per corner). Under 1.1s.
- Section rule `scaleX(0 → 1)` via `animation-timeline: view()` inside `@supports`; no JS fallback needed (rule is simply static).
- Nav tracker slides 320ms. Theme switch uses a 250ms View Transition where supported.
- Body text never animates. `prefers-reduced-motion: reduce` → durations 0.01ms, brackets static and fully drawn, tracker jumps, video never autoplays (it never does anyway).

## 7. Responsive

Breakpoints: 1100 (three zones → two), 960 (nav → menu), 820 (one column), 480 (fact strip and buttons stack). Checked at 360 / 390 / 820 / 1440, EN and PT, both themes.

## 8. JavaScript budget

One small inline module in `Nav` (scroll state, theme, menu, tracker, lang-hash) and one in `Experience` (video play/pause). No framework, no libraries.

## 9. Self-review (strict)

Verified with Playwright (Chromium) at 360 / 390 / 820 / 1440 px, EN and PT, light and dark (16 full-page shots), plus a reduced-motion pass, a keyboard pass, the mobile menu, the nav tracker, the theme toggle, the video toggle and the language switch. Every run ended with no horizontal overflow (`scrollWidth == innerWidth`) and no console errors.

### Found and fixed

| Pri | Area | Finding | Fix |
|---|---|---|---|
| P0 | Layout | The sheet-only CV button showed up inside the desktop nav and pushed the links up, because the global `.btn` display won over the scoped `display: none`. | Raised the selector to `.nav-links .sheet-cv`. |
| P0 | Overflow | At 360px the skills index overflowed by 17px. The `·` separator used `white-space: pre`, which removes the line-break opportunity. | Separator is now `NBSP · ` with normal wrapping. |
| P1 | Images | Project screenshots overflowed their mat (a `height: 100%` img in a grid item whose height comes from `aspect-ratio` doesn't resolve). | Mat is now a flex container; the image is `height: 100%; max-width: 100%; object-fit: contain`. |
| P1 | A11y | The h1's accessible text read "MatheusPimenta Silveira", and the role h3s read "SophIAResearch Assistant" (the block spans had no whitespace between them). | Added a real space in the h1 and a visually hidden ", " in the h3s. |
| P1 | Copy | The fact "CV pipeline architecture…" is ambiguous on a page with a "Download CV" button. | Changed to "Computer vision pipeline architecture…" (EN). PT already said "visão computacional". |
| P1 | Hierarchy | At 1440×900 the standfirst fact strip was cut by the fold, so evidence fell below it (the decision note's main criticism of Editorial). | Tightened the hero rhythm (top padding, lede margin, strip margin). The whole strip now sits above the fold in EN and PT. |
| P1 | Mobile | Inline pipelines wrapped with a line starting on `→`, so stages read as orphaned. | Each stage is `nowrap` and carries its own trailing arrow, so a line ends with an arrow and never starts with one. |
| P1 | Mobile | Hero meta row at 820px wrapped, leaving a stray left hairline at the start of line 2. | At ≤1099px the meta row stacks with no separators. |
| P1 | Specificity | At 820px item 3 of the 2×2 fact grid kept a left hairline, because Astro's per-compound scope attribute made `li + li` outrank `li:nth-child(3)`. | Changed to `li:not(:first-child)`. |
| P1 | A11y | The SafEye toggle combined `aria-pressed` with a changing label, which is the known double-signal anti-pattern. | Label only ("Play demo" / "Pause demo"); a `data-playing` attribute drives the icon. |
| P2 | Rhythm | About facts: dd values sat at different heights across a row (grid stretch), and 5 facts left an orphan cell. | `align-content: start`; Education is moved last and spans both columns. |
| P2 | Wrapping | `hyphens: auto` on desktop prose hyphenated words a wide measure didn't need to break, and PT mobile broke very short fragments. | Hyphenation only below 820px, with `hyphenate-limit-chars: 8 4 4`. |
| P2 | Rhythm | The "Let's talk." display heading nearly touched the department rule. | `.big .titles` gets 12px of extra top padding. |
| P2 | Mobile | Phone plate (Market Invoices) was tiny in a 4:3 mat on narrow screens, and the portrait was oversized at 390px. | Plates are 1:1 at ≤1099px with 16px padding on mobile; the mobile portrait is capped at `min(62vw, 260px)`. |
| P2 | Mobile | Figure brackets at -10px sat almost on the viewport edge at 360px. | `--inset: -6px` below 520px. |

### Checked and passing

- **Keyboard:** skip link first, then brand, 5 nav links, CV, EN, PT, theme, hero CTAs. Every stop shows the 2px accent outline (offset 3px). Menu sheet: focus moves to the first link, `main` and `footer` are `inert`, Esc closes it and returns focus to the button, and following a link closes the sheet and scrolls to the target.
- **Accessible names:** EN/PT links read "EN – Read in English" etc. (the visible label is part of the name). The theme button label states the action. Section §-kickers and the pull quote are `aria-hidden` because they repeat visible text. Every `<img>` has alt text, and the video has an `aria-label`. Heading outline: h1 → h2 (At a glance, sections, Colophon) → h3 (roles, projects).
- **Reduced motion:** no entrance animation, brackets render fully drawn, the scroll-linked rules are static, the tracker jumps, and the video never autoplays in any mode.
- **Contrast:** tokens checked against the brief (all text AA or better in both themes; `--border-strong` ≥3:1 for control edges). Accent text never sits on `--accent-subtle`.
- **PT length:** the nav fits at 1100px+ with the PT labels; below 960px it collapses to the sheet. The PT hero, fact strip and section leads wrap cleanly at 360px, and the name keeps "Pimenta Silveira" on one line from 360px up.

### Open (not blocking)

- P2: the Newsreader italic is a second ~50 KB file and is not preloaded, so the italic lede can show a brief FOUT.
- P2: there is no JS fallback for the active-section state (without JS there is simply no tracker). Links still change colour on hover and show the focus ring.
- P2: OG images were regenerated in the Editorial style (`public/og-*.png`) and the favicon was redrawn. Both are cosmetic and easy to revert if Signal wins.
