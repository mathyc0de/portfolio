# Portfolio: Matheus Pimenta Silveira

Personal portfolio for a **Software Engineer · AI/ML**. It is a static site built with [Astro](https://astro.build), bilingual (EN at `/`, PT at `/pt/`), and deployed to GitHub Pages at https://mathyc0de.github.io/portfolio/.

## Develop

```bash
npm install
npm run dev       # http://localhost:4321/portfolio/
npm run build     # static output in dist/
npm run preview   # serve dist/
npm run check     # type-check .astro/.ts
```

Requires Node ≥ 22.

## Edit content

All text lives in **`src/data/content.ts`**. Every string is an `l("English", "Português")` pair.

- **Unlock hidden features:** in `person`, set `email`, `cvUrl` (e.g. `l("/portfolio/cv-en.pdf", "/portfolio/cv-pt.pdf")`, with the PDFs placed in `public/`), `location` and `education`. The matching buttons and lines appear automatically. Until then they stay hidden, never shown as placeholders.
- **Images:** files go in `src/assets/images/` and are optimized at build time (AVIF/WebP). The SafEye demo is `public/media/safeye.mp4`.
- **Link previews:** `public/og-en.png` and `public/og-pt.png` (1200×630).

## Structure

```
src/
  data/content.ts         all content (EN + PT)
  layouts/Base.astro      <head>: SEO, Open Graph, hreflang, JSON-LD, theme bootstrap
  components/             Nav, Hero, InferencePanel, Experience, Projects, Skills, About, Contact, Footer
  styles/global.css       design tokens ("Signal") + shared primitives (.detect, .chip, .track, .btn)
  pages/index.astro       EN
  pages/pt/index.astro    PT
public/                   favicon, OG images, media
plans/                    brainstorm, design directions, decision, content strategy
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site with Node and publishes `dist/` to GitHub Pages.
