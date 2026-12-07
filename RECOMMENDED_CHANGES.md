# Recommended changes

These fixes bring the portfolio in line with the CV and the LinkedIn profile. Recruiters often check all three, so a mismatch between them costs credibility.

## 1. Broken portfolio link on the CVs (fix first)

The CVs list the portfolio as `mathyc0de.github.io/Portfolio/`, which returns **404 – Site not found**. GitHub Pages paths are case-sensitive, and only the lowercase URL works:

- Working: https://mathyc0de.github.io/portfolio/
- Broken: https://mathyc0de.github.io/Portfolio/

**Fix:** update the link in both CV files (the mobile and data science versions, `.docx` and `.pdf`). LinkedIn already uses the lowercase URL.

## 2. SafEye start date

`assets/content.js`, line 170:

```js
period: l("January 2024 — October 2025", "Janeiro 2024 — Outubro 2025"),
```

The CV and LinkedIn say **February 2024**. Change it to:

```js
period: l("February 2024 — October 2025", "Fevereiro 2024 — Outubro 2025"),
```

## 3. English level

`assets/content.js`, line 308:

```js
l("English (advanced — course in progress)", "Inglês (avançado — curso em andamento)"),
```

The CV and LinkedIn say **Full Professional**. Change it to:

```js
l("English (full professional)", "Inglês (profissional completo)"),
```

## 4. "Your Name" placeholder in the HTML

`index.html`, line 6 and line 144:

```html
<title>Portfolio | Your Name</title>
...
<span id="footer-name">Your Name</span>
```

`main.js` replaces both with the name at runtime, but link previews (LinkedIn, WhatsApp, Slack), search engines and visitors without JavaScript read the raw HTML and see "Your Name". Change both to the real name:

```html
<title>Portfolio | Matheus Pimenta Silveira</title>
...
<span id="footer-name">Matheus Pimenta Silveira</span>
```

## 5. Headline doesn't match the CVs

`assets/content.js`, lines 75–76:

```js
"Fullstack Developer & Software Engineer",
"Desenvolvedor Fullstack e Engenheiro de Software"
```

The CVs use *Flutter Developer | Mobile Software Engineer* and *AI/ML Engineer | Computer Vision*, and LinkedIn uses *AI/ML Researcher | Mobile dev | Flutter*. "Fullstack" appears nowhere else. A headline that names both target tracks fits better, for example:

```js
"Flutter Developer & AI/ML Engineer",
"Desenvolvedor Flutter e Engenheiro de IA/ML"
```

## 6. Optional: the "About" intro leans only toward mobile

The hero intro and the first "About" paragraph present only mobile work ("Software Developer focused on AI-powered mobile applications"). The computer vision research (Fishery Video Monitoring, SafEye) and the GenAI work (SophIA, Granosi) appear only further down. For data science and ML roles, consider a sentence in the intro that names the research side too, using only facts already on the page.
