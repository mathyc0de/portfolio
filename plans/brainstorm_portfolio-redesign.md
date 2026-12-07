# Brainstorm: Portfolio Redesign

**Date:** 2026-12-07

---

## Core

### What are you building?
A complete redesign of Matheus Pimenta Silveira's personal portfolio, with a new stack if needed. Only the personal information from the current site is kept. The goal is to impress **tech recruiters**. The site positions Matheus as a **hybrid profile: a software engineer focused on AI/ML**, combining production apps (Flutter, cloud, LLM backends) with applied research (computer vision, quantum ML).

**Project type:** personal project, public-facing professional portfolio.

### MVP Features
- Hero with a clear positioning statement (Software Engineer, AI/ML), name, photo, and primary CTAs (projects, CV, contact).
- About section.
- Experience timeline with concrete, **real** facts. Metrics are never invented: where a number is missing, a `TODO` is left for Matheus.
- Featured projects with images, stack, and links (Granosi on the Play Store, Market Invoices).
- Research highlights: computer vision (fishery monitoring, SafEye), quantum ML, and the LLM platform (SophIA).
- Skills and stack, grouped.
- CV download/link and contact (LinkedIn, GitHub, Kaggle).
- Bilingual PT/EN with a language switch.
- High-end visual polish: typography, motion, responsive, accessible, dark/light theme.
- Good SEO and link previews (real `<title>`, Open Graph tags, no "Your Name").

### Verification: Success and Proof
- **Success looks like:** a recruiter who opens the site understands within about 5 seconds that Matheus is a software engineer focused on AI/ML. They can see the evidence (experience, projects, research) and reach the CV and contact in one click, in PT or EN.
- **How to verify:** `npm run build` passes. The static site runs locally, with Playwright screenshots at desktop and mobile sizes for both languages and both themes. Lighthouse scores are high for performance, accessibility, and SEO. All content matches `assets/content.js` and the fixes in `RECOMMENDED_CHANGES.md`. The `redesign` branch is pushed.

---

## Optional Questions

### Future Features / Ideas (v2+)
- Live widgets (GitHub activity, status).
- Detailed per-project case-study pages.
- Analytics.

### Out of Scope
- Terminal/OS aesthetic (the inspiration's identity: **do not copy**).
- Blog, guestbook, newsletter, login, CMS, or any backend.

### Design & Style
- Quality reference: https://romulodm.dev/pt ([repo](https://github.com/romulodm/romulodm.dev)). Admired for its polish, quantified impact, coherent information architecture, and micro-details. It is **not** a visual template.
- Claude proposes 2–3 original visual directions and implements the most promising one.

### Tech Stack
- Framework: undecided. It must produce a static site. Astro is the likely choice.
- Hosting: free. GitHub Pages already works at https://mathyc0de.github.io/portfolio/ (deployed by a workflow). Vercel or Cloudflare Pages are acceptable if they are free.
- Database / Auth: none.

### Other Engineering Requirements
- Cost: free hosting preferred, nothing expensive.
- PT/EN parity for all content.

### Existing Context
- `assets/content.js`: the source of truth for personal data.
- `assets/images/`: profile photo and project images.
- `RECOMMENDED_CHANGES.md`: known fixes (SafEye start date February 2024, English "full professional", headline, CV link case).

### What Agents Should Ask You
- **Autonomy granted:** full autonomy over the stack and design. Work on the `redesign` branch, commit, and **push the branch**.
- **Check with me first:** merging into `main` (it auto-deploys the live site), adding any paid service, and inventing any metric or claim not backed by existing content.

### Open Questions and Next Step
- **Open questions:** Real impact numbers (Granosi downloads/users, model accuracy, etc.). Whether to host a CV PDF on the site (no PDF is in the repo yet). A contact email (none on the current site).
- **Next step:** multi-agent design exploration (2–3 directions), then a plan, then implement the most promising direction overnight on `redesign`.
