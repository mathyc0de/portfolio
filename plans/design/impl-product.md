# Implementation plan: Direction C, "Product" (codename *Pimenta*)

**Branch:** `redesign-product` (from `redesign` @ d5d4fe3). An alternative to Signal; `main` and `redesign` are untouched.
**Brief:** `direction-c-product.md`, adjusted by `decision.md` and `content-strategy.md`.

## 0. What changes against the original Product spec

The decision doc names two weaknesses for Product. This build answers both.

| Weakness | Response |
|---|---|
| "Bento template" look | The bento is cut to **four content-sized cells**, and each one carries a real artifact: the Granosi store screenshots, the fishery flow strip, the SophIA agent flow, and the stats. It sits inside the hero block as the "highlights strip" from the content strategy, and each cell links to its evidence further down. There are no decorative or filler cells. Warm paper and graphite, Bricolage, and the pimenta accent keep it away from the default SaaS look. |
| Depends on screenshots that don't exist | `granosi-screens.png` (real store screens) now exists. Market Invoices uses its real screenshot in a CSS phone frame. SafEye uses its MP4 demo. |

Other adjustments:
- **No Research section, and no Quantum C3.** Section order follows the content strategy: Hero (+ At a glance) → Experience → Projects → Skills → About → Contact.
- **Flow strips appear once per system.** The animated strips live in the bento: Fishery has 6 stages and SophIA has 4. The experience changelog is text-first: summary, bullets, tags, and the SafEye video. This avoids drawing the same diagram twice.
- **No invented numbers or versions.** The changelog is keyed by real dates, not fake version numbers. The stats come straight from `content.ts`: 3+ years of Flutter, Granosi localized into 12 languages, and SafEye at TRL 7.
- **Mobile bullets stay visible** (no `<details>`). Three roles × three bullets reads fine on a phone, and a recruiter shouldn't have to tap to see the evidence.

## 1. Tokens

These are the colors from the spec, with ratios as measured there.

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0E0D0C` | `#FAF7F2` |
| `--surface` | `#171513` | `#FFFFFF` |
| `--surface-2` | `#211E1B` | `#F1ECE4` |
| `--border` | `#2C2824` | `#E4DDD3` |
| `--border-strong` | `#766D63` | `#877D71` |
| `--text` | `#F4F0EA` | `#1B1815` |
| `--muted` | `#A8A096` | `#665E55` |
| `--accent` (pimenta) | `#FF7A4D` | `#B53C0B` |
| `--accent-hover` | `#FF9670` | `#9A3209` |
| `--accent-contrast` | `#1A0B05` | `#FFFFFF` |
| `--signal` (teal, status only) | `#5CCBBA` | `#0F766E` |

- **Radii:** chip 8, button 10, card 16, bento cell 20, pill 999.
- **Shadows:** light mode uses the 3-step shadow from the spec. Dark mode uses `inset 0 1px 0 rgb(255 255 255/.05)` with no drop shadow.
- **Dot grid:** used only on media tiles and the bento, faded with a radial mask.
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128. Section padding is `clamp(64px, 9vw, 128px)`. The section header is followed by a 48px gap.
- **Container:** 1200px max (1120px of content) with gutters of `clamp(16px, 4vw, 32px)`.

## 2. Type

All fonts are self-hosted through `@fontsource-variable`. Only the **latin** subset is declared, by hand, in `Base.astro`, and the woff2 URLs come from imports. Bricolage and Instrument Sans are preloaded. Fallback `@font-face` rules use `size-adjust` on Arial to limit CLS.

- **Display:** Bricolage Grotesque, using the opsz file (opsz 12–96, wght 200–800).
- **Text:** Instrument Sans (wght 400–700).
- **Meta:** JetBrains Mono, only for dates, step numbers, and tiny labels.

| Token | Value |
|---|---|
| display | `clamp(2.5rem, 1.6rem + 4.2vw, 4.75rem)` / 650 / 1.0 / -0.035em |
| h2 | `clamp(1.75rem, 1.35rem + 1.8vw, 2.75rem)` / 600 / 1.1 / -0.025em |
| h3 | `clamp(1.125rem, 1.05rem + .4vw, 1.375rem)` / 600 / 1.25 |
| stat | `clamp(2.25rem, 1.8rem + 2vw, 3.5rem)` / 700 / tabular-nums |
| lead | `clamp(1.0625rem, 1rem + .3vw, 1.25rem)` / 1.55 |
| body | 1rem / 1.6 |
| meta | .75rem mono uppercase, 0.08em tracking |

Headings use `text-wrap: balance` and paragraphs use `pretty`. Prose is capped at 66ch.

## 3. Sections

**Nav** (`Nav.astro`)
- Sticky, 64px tall, transparent at the top. Once the sentinel scrolls away (IntersectionObserver), it becomes `--surface` at 80% opacity with a blur and a bottom border.
- Left: the `mps` wordmark in Bricolage with a pimenta dot.
- Center: links.
- Right: CV (secondary small button), a segmented EN|PT control with a sliding thumb, and the theme button.
- At 900px or less: the links and CV move into a sheet opened by the menu button. The sheet sets `aria-expanded`, makes `main` inert, closes on Escape, and returns focus to the button. EN|PT and the theme button stay in the bar.

**Hero** (`Hero.astro`). Nothing animates above the fold except a one-shot pulse.
- **Desktop:** 7 columns of copy and a 4-column photo card (offset).
  - Copy: an eyebrow with the role in mono, the H1 name (display), a headline in Bricolage 500 with "real products" underlined in pimenta, the sub (muted), then the actions (primary "See my work", secondary "Download CV", ghost "Get in touch →"), then the social icons.
  - Photo card: radius 20, tilted 1.5°, straightens on hover. A floating status pill reads "● Open to new opportunities" (signal teal). The caption shows the location and work model in muted small text.
- **≤ 860px:** a single column. The photo shrinks to a 96px rounded tile next to the status pill, above the H1.

**At a glance** (`Glance.astro`, part of the hero block, `aria-labelledby` with a small h2)
```
≥1024 (12 col)                          820 (2 col)             ≤640 (1 col)
┌ Granosi 5c ──┬ Fishery flow 7c ─────┐ ┌ Fishery (span 2) ──┐  Granosi
│ ● Live       │ 6-stage strip        │ ├ Granosi ─┬ SophIA ─┤  Fishery
│ screenshot   ├ SophIA 4c ─┬ Stats 3c┤ │          ├ Stats ──┤  SophIA
│ (2 rows)     │ 4-stage    │ 3 nums  │ └──────────┴─────────┘  Stats
└──────────────┴────────────┴─────────┘
```
- Each cell is an `<article>` whose h3 link is stretched over the whole cell with `::after`, so there are no nested links. The link targets the matching evidence anchor.
- Rows are sized by content (`grid-auto-rows: minmax(180px, auto)`).

**Flow strip** (`Flow.astro`, the signature)
- A `figure.flow` acts as an inline-size container. It holds an `ol` of stages, each with a step number, a stage name, and an optional tool. A hairline rail joins the stage dots, and a pimenta packet travels along it. Each dot lights up as the packet passes.
- **Horizontal** at a container width of 520px or more. The stages sit in equal grid columns, with the dots on a top rail and the labels underneath. The rail runs from the first dot's center to the last, computed with `cqi` and `--n`.
- **Vertical** below 520px. The rail moves to the left, the packet is hidden, and node lighting is kept.
- **JS:** one shared IntersectionObserver. Only the strip nearest the viewport center gets `data-playing`.
- **Reduced motion:** no packet and no node animation. The step numbers carry the order.
- A `figcaption.sr-only` holds the sentence form for screen readers.

**Experience: changelog** (`Experience.astro`)
- A `200px | 1fr` grid along a 1px rail.
- Left column (sticky at 96px): the period in mono, a status pill ("● Current" in teal, or "Completed"), and the org.
- Right column: a card (r16, padding 24–32) with:
  - the type meta
  - an h3 with the project and the role (muted)
  - the summary, then bullets with 6px pimenta squares
  - tags
  - the SafEye video (16:9-ish, poster, play/pause button, plays only while visible, never under reduced motion)
- The rail node is 10px: pimenta with a 4px ring when current, `--border-strong` otherwise.
- **≤ 860px:** the meta column becomes a single row above the card, and the rail moves to the far left.

**Projects: "Shipped"** (`Projects.astro`)
- Two product pages that alternate sides: a 7-column media tile (surface-2, dot grid, radius 20) and 5 columns of copy.
- **Granosi:** the screenshot sits on a deep teal panel with a glow. The status pill reads "● Live on Google Play". The CTA is a primary button with an ↗ icon.
- **Market:** a CSS phone frame cropped to the top of the screenshot. The status pill reads "Client project". The CTA is a secondary button.
- Copy: the pill, the h3, the tagline (lead), the body (muted), stack chips, then the CTA.

**Skills: "Tech specs"** (`Skills.astro`)
- A spec sheet of hairline rows: the group name (h3) and its count on the left, chips on the right.
- Core chips use `--text` on `--surface` with a `--border-strong` border and a pimenta dot. The rest use `--muted` on `--surface-2`.
- The "Also" row comes last.
- At 640px or less, each row stacks.

**About** (`About.astro`)
- Prose (lead size) on 7 columns. A facts card (`dl`) on 5 columns lists languages, education, location, work model, and research home.

**Contact** (`Contact.astro`)
- One large surface card, radius 20.
- Left: the kicker, a big h2 "Let's talk.", the body, and a primary "Email me" button with the address shown in mono.
- Right: link rows for the CV PDF, LinkedIn, GitHub, and Kaggle. Each row has an icon, a name, a mono handle, and an arrow that nudges on hover.

**Footer:** © name · "Built with Astro" · back to top. It stacks on mobile.

## 4. Motion

- **Easing:** `--ease-out: cubic-bezier(.2,.8,.2,1)` and `--ease-inout: cubic-bezier(.45,0,.55,1)`.
- **Durations:** 120ms for color, 200ms for lift and thumb, 320ms for reveals, 3.6s for the flow loop.
- **Reveal:** `.reveal` elements fade and move up 8px once, but only after `html.js` is set, so there is no blank page without JS. Bento cells stagger 60ms each, capped at 240ms.
- **Cards:** on hover or `:focus-within`, cards lift 2px and switch to the strong border. Media scales to 1.02, and ↗ arrows nudge.
- **Theme:** `startViewTransition` cross-fade with an instant fallback.
- **`prefers-reduced-motion`:** all animations and transitions drop to 0.01ms, with no transforms, no reveals, no packet, and no video autoplay.

## 5. Accessibility checklist

- Skip link.
- Landmarks: `header`, `nav`, `main`, `footer`, and `section[aria-labelledby]`.
- One h1, with h2 per section and h3 per card.
- `:focus-visible` shows a 2px pimenta outline offset by 2px.
- Every external link carries the sr-only text "(opens in a new tab)".
- The language links use `hreflang` and `aria-current`.
- The theme button's label changes with state.
- The menu button uses `aria-expanded` and `aria-controls`, closes on Escape, and makes `main` inert.
- The video has an aria-label and a pause button.
- Contrast is AA in both themes. The teal signal color is used only for status text and dots, and never as the only cue.

## 6. Verification

**Pages checked:** `npm run build` passes, and both routes were served with `astro preview --port 4502`.

**Screenshots:** Python Playwright took full-page shots at 360, 390, 820, 1024 and 1440 px, in EN and PT, in dark and light (20 combinations). It scrolled through each page first so lazy images loaded.

**Overflow and console:**
- No combination has horizontal overflow (`scrollWidth == innerWidth`).
- An element-level scan found nothing outside the viewport.
- There are no console errors or page errors.

**Keyboard:**
- Tab order runs: skip link → brand → 5 nav links → CV → EN → PT → theme → hero CTAs → socials.
- Every stop shows the 2px pimenta outline.
- A bento cell's focus ring wraps the whole cell, drawn by the stretched link's `::after`.

**Mobile menu (390, PT):**
- Enter opens it: `aria-expanded=true`, focus lands on the first link, `main` is inert, and the label changes to "Fechar".
- Escape closes it, returns focus to the toggle, and removes inert.

**Names and structure:**
- No link or button is missing an accessible name, and no image is missing `alt`.
- There are no duplicate ids.
- Headings follow h1 → h2 per section → h3 per card.

**Theme:** the toggle swaps `data-theme` and its label, and the choice persists.

**Flow strips:** only one strip has `data-playing` at a time, the one nearest the viewport centre.

**`prefers-reduced-motion: reduce`:**
- No strip is playing and the packet has `display: none`.
- The SafEye video stays paused while in view.
- Every `.reveal` element is fully visible.

## 7. Self-review (strict design reviewer)

| # | Pri | Finding | Status |
|---|---|---|---|
| 1 | P1 | The Market Invoices phone was cropped to the top of a mostly empty screen. The tile looked dead, and the alt text ("…with products, prices and total") described a total that wasn't visible. | **Fixed.** The tile now shows the full screen in the phone frame, plus a magnified callout of the invoice rows cropped from the same screenshot, on a warm glow. |
| 2 | P1 | The section rhythm had about 250px of dead space: the 128px section padding was doubled at each boundary, and a lone ghost link sat in between. | **Fixed.** Section padding is now `clamp(56px, 7vw, 104px)`, and the "next" links are tighter. |
| 3 | P1 | Stats at 360–400px: "TRL 7" wrapped onto two lines. | **Fixed.** The value is `nowrap` and sits in a fixed 5.25rem column. |
| 4 | P1 | Contact on PT mobile: the availability line wrapped and left an orphaned "· Rio Grande, RS · Brasil". | **Fixed.** Location is removed from that line. It already appears in the hero and in Quick facts. |
| 5 | P1 | The experience h3 accessible name read "SophIAResearch Assistant" because flex children had no whitespace between them. | **Fixed.** A visually hidden ", " separator was added. |
| 6 | P1 | The video toggle combined `aria-pressed` with a changing `aria-label`, so screen readers announced the state twice. | **Fixed.** The label alone carries the state now, and the icons switch via `data-state`. |
| 7 | P2 | The skills count badge floated at the far edge of the head column, detached from its group name. | **Fixed.** The count now sits right after the name. |
| 8 | P2 | Instrument Sans has a narrow word space, so the " · " separators looked cramped ("RS·Brazil"). | **Fixed.** `word-spacing: .03em` on body. |
| 9 | P2 | At 1024px, the SophIA kicker "EM DESENVOLVIMENTO · ITEC FURG" wraps, and the status dot appears only on the first line. | Accepted. It reads fine, and the cell is content-sized. |
| 10 | P2 | The Granosi screenshot appears twice: as the bento teaser and as the project hero. | Accepted. It is the only product visual. The bento crops it smaller and links down to the full product page. |
| 11 | P2 | From 1024 to about 1180px, the 7-column fishery cell is narrower than 520px, so the strip falls back to vertical. | Accepted by design. The container query keeps the labels readable, and the row is content-sized. |
| 12 | P2 | `og-en.png` / `og-pt.png` still use the Signal palette. | Open. Regenerating them is optional per the brief. |
| 13 | P2 | The fallback font metrics (`size-adjust` on Arial) are approximations and were not measured. | Open, and low impact. The fonts are preloaded and use `swap`. |

**Contrast:** the colors are the spec's measured pairs, which are AA or better in both themes. The new uses all stay on those pairs:
- `--accent` as text on `--surface`, for the type meta: 7.06 dark / 5.81 light.
- `--signal` only on `--surface`/`--bg` or its own 8–12% tint.
- `--muted` for flow tools and stat labels.

The Granosi media tile keeps the app's own deep-teal surface in both themes. It is decorative, and its text lives outside the tile.

**PT length:** the longest strings were checked at 360, 820 and 1024:
- "Bolsista de Iniciação Científica"
- "Videomonitoramento da Pesca"
- "Seleção de quadros"
- "Detecção e Rastreamento de Objetos (YOLO, ByteTrack)"
- "Baixar currículo (EN)"

They wrap cleanly with no overflow, and the bento rows grow with their content.
