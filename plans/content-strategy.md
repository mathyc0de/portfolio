# Content Strategy: Portfolio Redesign

**Date:** 2026-12-07
**Positioning:** Software Engineer focused on AI/ML (hybrid: production apps + applied research)
**Audience:** tech recruiters and hiring managers who skim for about 30 seconds
**Source of truth:** `assets/content.js`, with the fixes from `RECOMMENDED_CHANGES.md` applied:
- SafEye start date is **February 2024**.
- English level is **full professional**.
- No "Your Name" left in the raw HTML.
- The "Fullstack" headline is replaced.
- Every link uses the lowercase URL `https://mathyc0de.github.io/portfolio/`.

> Rule for implementers: every fact below comes from `content.js` or `RECOMMENDED_CHANGES.md`. Anything marked `TODO(matheus): …` is unknown. **Do not ship a TODO as visible text.** Hide the element (stat, button, line) until Matheus supplies the value. All TODOs are collected in section 9.

---

## 0. Copy rules (apply everywhere)

- **Tone:** plain, specific, confident. No "passionate", "rockstar" or "high-impact" unless a number backs it. The current copy's "high-impact scientific application" is dropped for this reason.
- **Bullets:** start with a verb and leave out the subject. Use the present tense for current roles (*Build*, *Design*) and the past tense for finished roles (*Developed*). The PT bullets use the first person singular (*Desenvolvo*, *Desenvolvi*), which reads naturally in Brazilian CVs.
- **Dates:** short months with an en dash. EN: `Feb 2024 – Oct 2025`, `Oct 2026 – Present`. PT: `fev. 2024 – out. 2025`, `out. 2026 – atual`.
- **Term consistency:** "AI/ML" (EN) and "IA/ML" (PT). Keep tech terms in English in PT (*pipeline*, *back-end*, *LLM gateway*, *Deep Learning*). Write "back-end" in PT and "backend" in EN.
- **Role title:** EN `Research Assistant` / PT `Bolsista de Iniciação Científica` (as in `content.js`). Don't upgrade titles.
- **PT/EN parity:** every string exists in both languages, with the same facts in each.

---

## 1. Information architecture

A recruiter's questions, in order:

1. Who is this, and what role do they fit?
2. Is there proof?
3. Where have they worked, and on what?
4. Can I see something real?
5. Do the keywords match my requisition?
6. How do I get the CV or make contact?

The page answers them in that order.

| # | Section | Anchor | Nav EN | Nav PT | Why it is here |
|---|---------|--------|--------|--------|----------------|
| 1 | **Hero** | `#top` | (logo/name) | (logo/name) | Passes the 5-second test: name, role ("Software Engineer · AI/ML"), a one-line hybrid positioning, and the CV and contact actions above the fold. |
| 2 | **Highlights strip** (3–4 proof chips, part of the hero block) | none | (none) | (none) | Gives a skimmer verifiable facts without scrolling. Each chip links to the card that proves it. |
| 3 | **Experience** | `#experience` | Experience | Experiência | This is the strongest AI/ML evidence (LLM agents, a computer vision pipeline, quantum ML, mobile with hardware access). Recruiters look here second. |
| 4 | **Projects** | `#projects` | Projects | Projetos | Shows shipped, clickable products: a live Play Store app and a client app with a public repo. It is the "production" half of the hybrid. |
| 5 | **Skills** | `#skills` | Skills | Habilidades | Recruiters scan this against job requirements. It comes after the evidence, so the keywords are already backed. |
| 6 | **About** | `#about` | About | Sobre | A short narrative plus a facts row (languages, education, location). It comes late because the hero already covers the "who". About is context, not the hook. |
| 7 | **Contact** | `#contact` | Contact | Contato | Ends the page with one clear call to action. |
| ⤓ | **CV button** (persistent in the nav) | external PDF | CV | Currículo | The most-used recruiter action. It is always one click away. Hidden until the PDF exists (see Gaps). |

Notes:
- Use singular "Experience". The current "Experiences" is unidiomatic in EN.
- **No separate "Research" section.** Every role in `content.js` is a research position at FURG or iTec FURG, and there is no industry employment to put against it. A "Research vs Industry" split would leave the Industry column empty and draw attention to the gap. Instead:
  - **Experience** holds all four roles, each with a **type tag** (see section 4) so the research areas are visible.
  - **Projects** holds the products.
  - The **Highlights strip** points to both.
  - This covers the brainstorm's "Research highlights" requirement without duplicate content.
- Language switch (EN | PT) and theme toggle go at the far right of the nav. The CV button sits just before them.

---

## 2. Hero

### Anatomy (top to bottom)

1. Eyebrow / role line: **Software Engineer · AI/ML** (PT: **Engenheiro de Software · IA/ML**)
2. H1: **Matheus Pimenta Silveira**
3. Headline (one of the options below)
4. Subheadline
5. Actions: primary **See my work** → `#experience` · secondary **Download CV** (hidden until the PDF exists) · tertiary icon links (LinkedIn, GitHub, Kaggle)
6. Availability line (see below)
7. Highlights strip
8. Profile photo: `assets/images/profile.jpeg`

### Headline options

**Option A: "real products"** ✅ *pick*
- EN headline: **Software engineer building AI into real products.**
- EN sub: I build Flutter apps and LLM-powered backends, and do applied research in computer vision and quantum machine learning at FURG.
- PT headline: **Engenheiro de software que leva IA para produtos reais.**
- PT sub: Desenvolvo apps Flutter e back-ends com LLMs, e faço pesquisa aplicada em visão computacional e quantum machine learning na FURG.

**Option B: "research to production"**
- EN headline: **From research models to production apps.**
- EN sub: Software Engineer focused on AI/ML: 3+ years with Flutter, an AI language app live on Google Play, and computer vision research at FURG.
- PT headline: **Da pesquisa em IA ao app em produção.**
- PT sub: Engenheiro de Software com foco em IA/ML: mais de 3 anos com Flutter, um app de idiomas com IA na Google Play e pesquisa em visão computacional na FURG.

**Option C: "title-first"**
- EN headline: **Software Engineer, AI/ML.**
- EN sub: Flutter, LLM agents and computer vision, from an AI app on Google Play to research pipelines at FURG.
- PT headline: **Engenheiro de Software, IA/ML.**
- PT sub: Flutter, agentes de LLM e visão computacional, de um app com IA na Google Play a pipelines de pesquisa na FURG.

**Why A:**
- It puts the searchable role ("software engineer") and the specialization ("AI") in the largest text after the name, so it passes the 5-second test.
- "Real products" is backed by a verifiable link (Granosi on Google Play).
- The subheadline names both halves of the hybrid in one sentence.
- B is more memorable but leaves the role out of the headline.
- C is the clearest but generic, and it repeats the eyebrow.
- B's proof points are not lost: they move into the Highlights strip.

### Availability / location line

Facts only. `content.js` supports "open to new opportunities". Location and work model are not in it.

- EN: `Open to new opportunities · TODO(matheus): City, Country · TODO(matheus): Remote / Hybrid / On-site`
- PT: `Aberto a novas oportunidades · TODO(matheus): Cidade, País · TODO(matheus): Remoto / Híbrido / Presencial`

Until Matheus fills these in, render only "Open to new opportunities" / "Aberto a novas oportunidades".

### Highlights strip (3–4 chips, each linking to its evidence)

| EN | PT | Links to |
|----|----|----------|
| 3+ years building with Flutter | Mais de 3 anos com Flutter | `#experience` |
| AI app live on Google Play | App com IA na Google Play | Granosi card |
| 4 research roles since 2024: LLMs, computer vision, quantum ML | 4 funções de pesquisa desde 2024: LLMs, visão computacional, quantum ML | `#experience` |
| CV pipeline architecture presented at MPU 2026 | Arquitetura de pipeline de visão computacional apresentada na MPU 2026 | Fishery card |

Optional upgrade: replace or add a chip with a real number (e.g. `TODO(matheus): Granosi installs`).

---

## 3. About

### EN

I'm a software engineer focused on AI/ML, working where production apps meet applied research. I have 3+ years of experience with Flutter, including **Granosi**, an AI language-practice app live on Google Play that uses generative AI to correct exercises and hold assisted conversations.

At FURG I work on research projects that need solid software:
- NestJS microservices with LLM agents for an AI-assisted medical education platform (SophIA)
- a computer vision pipeline that turns fishery videos into per-specimen data
- quantum machine learning research

Before that, I spent nearly two years on **SafEye**. I developed its Flutter app, including native infrared camera control on Android, and built the REST API behind its data collection and inference.

I care about maintainable architecture: Clean Code, design patterns, and modular systems in which each stage can be evaluated or replaced on its own.

**Facts row**
- Languages: Portuguese (native) · English (full professional)
- Education: `TODO(matheus): degree, university, expected graduation`
- Based in: `TODO(matheus): city, country`

### PT

Sou engenheiro de software com foco em IA/ML e trabalho onde apps em produção encontram pesquisa aplicada. Tenho mais de 3 anos de experiência com Flutter, incluindo o **Granosi**, app de prática de idiomas com IA disponível na Google Play, que usa IA generativa para corrigir exercícios e conduzir conversas assistidas.

Na FURG, atuo em projetos de pesquisa que exigem software sólido:
- microsserviços NestJS com agentes de LLM para uma plataforma de educação médica assistida por IA (SophIA)
- uma pipeline de visão computacional que transforma vídeos de pesca em dados por espécime
- pesquisa em quantum machine learning

Antes disso, passei quase dois anos no **SafEye**, onde desenvolvi o app Flutter, com controle nativo da câmera infravermelha no Android, e a REST API de coleta de dados e inferência.

Valorizo arquitetura sustentável: Clean Code, design patterns e sistemas modulares, em que cada etapa pode ser avaliada ou substituída de forma independente.

**Linha de fatos**
- Idiomas: Português (nativo) · Inglês (profissional completo)
- Formação: `TODO(matheus): curso, universidade, previsão de conclusão`
- Localização: `TODO(matheus): cidade, país`

> "Nearly two years" comes from Feb 2024 – Oct 2025 (20 months). "At FURG" covers both FURG and iTec FURG.

---

## 4. Experience

### Order and grouping

- **One reverse-chronological timeline, sorted by start date.** Recruiters expect this order, and the three current roles carry the strongest AI/ML keywords.
- Show a **"Current" badge** on the three ongoing roles. Each card gets a small **type tag** so the hybrid reads at a glance.
- Order:
  1. SophIA (Oct 2026)
  2. Fishery Video Monitoring (May 2026)
  3. Quantum C3 (2026, start month unknown; the `TODO` decides whether it moves above Fishery)
  4. SafEye (Feb 2024 – Oct 2025)
- **SafEye goes last but is the only card with media** (`safeye.gif`). That keeps it visually strong. It is also the longest role and the most production-like one.
- Give Quantum C3 (volunteer) slightly lighter visual weight than the paid roles. Keep "Volunteer" in the title.
- **Don't** split it into Research vs Industry sections (see section 1).
- v2 idea: filter chips (All / AI·ML / Mobile / Backend).

---

### 4.1 SophIA: iTec FURG

- **Role:** EN `Research Assistant — SophIA` · PT `Bolsista de Iniciação Científica — SophIA`
- **Org:** iTec FURG
- **Period:** EN `Oct 2026 – Present` · PT `out. 2026 – atual` · badge: Current / Atual
- **Type tag:** EN `LLMs · Backend` · PT `LLMs · Back-end`

**Summary**
- EN: Backend microservices with LLM agents for an AI-assisted medical education platform. Professors generate simulated clinical cases, and students solve them with AI-assisted feedback.
- PT: Microsserviços de back-end com agentes de LLM para uma plataforma de educação médica assistida por IA. Professores geram casos clínicos simulados, e estudantes os resolvem com feedback assistido por IA.

**Bullets: EN**
- Build NestJS microservices that integrate LLM agents through an LLM gateway, with distinct Student and Professor user types.
- Route agent access through OpenRouter, so each user type calls the agents for case generation and resolution feedback.
- Persist platform data in MongoDB.

**Bullets: PT**
- Desenvolvo microsserviços em NestJS que integram agentes de LLM por meio de um LLM gateway, com perfis distintos de Estudante e Professor.
- Conecto o acesso aos agentes via OpenRouter, para que cada perfil chame os agentes de geração de casos e de feedback de resolução.
- Persisto os dados da plataforma em MongoDB.

**Tags:** NestJS · LLM Agents · LLM Gateway · OpenRouter · MongoDB · Microservices
(`TODO(matheus): confirm TypeScript` and add it as a tag if accurate.)

---

### 4.2 Fishery Video Monitoring: FURG

- **Role:** EN `Research Assistant — Fishery Video Monitoring` · PT `Bolsista de Iniciação Científica — Videomonitoramento da Pesca`
- **Org:** FURG
- **Period:** EN `May 2026 – Present` · PT `mai. 2026 – atual` · badge: Current / Atual
- **Type tag:** EN `Computer Vision` · PT `Visão Computacional`

**Summary**
- EN: A modular computer vision pipeline that turns fishery operation videos into structured, per-specimen data.
- PT: Pipeline modular de visão computacional que transforma vídeos de operações pesqueiras em dados estruturados por indivíduo.

**Bullets: EN**
- Proposed and presented a modular architecture at MPU 2026. Detection, tracking, frame selection, species classification and temporal aggregation are separate stages, so each can be evaluated or swapped on its own.
- Detect fish with YOLO26 and track individuals across frames with ByteTrack, building on FishNet.
- Design species classification around CNN/ViT candidates (EfficientNet, ConvNeXt, Vision Transformer). Temporal aggregation (majority vote or weighted probabilities) makes per-specimen decisions more stable.

**Bullets: PT**
- Propus e apresentei na MPU 2026 uma arquitetura modular. Detecção, rastreamento, seleção de quadros, classificação de espécies e agregação temporal são etapas separadas, que podem ser avaliadas ou substituídas de forma independente.
- Detecção de peixes com YOLO26 e rastreamento persistente de indivíduos entre quadros com ByteTrack, sobre o FishNet.
- Classificação de espécies com candidatos CNN/ViT (EfficientNet, ConvNeXt, Vision Transformer). A agregação temporal (votação majoritária ou probabilidades ponderadas) torna as decisões por espécime mais estáveis.

**Tags:** Computer Vision · YOLO26 · ByteTrack · Object Tracking · EfficientNet · ConvNeXt · Vision Transformer
(`TODO(matheus): confirm Python / PyTorch` for this project and add them as tags if accurate.)

Optional metric slot (hide until filled):
- EN: `TODO(matheus): detection mAP / classification accuracy / number of species`
- PT: same metrics, translated.

---

### 4.3 Quantum C3: FURG (volunteer)

- **Role:** EN `Volunteer Researcher — Quantum C3` · PT `Pesquisador Voluntário — Quantum C3`
- **Org:** EN `Quantum C3 Research Group — FURG` · PT `Grupo de Pesquisa Quantum C3 — FURG`
- **Period:** EN `2026 – Present` · PT `2026 – atual` (`TODO(matheus): start month`) · badge: Current / Atual
- **Type tag:** EN `Quantum ML · Research` · PT `Quantum ML · Pesquisa`

**Summary**
- EN: Research on whether classical neural networks can be optimized in the quantum domain and then rebuilt for conventional inference.
- PT: Pesquisa sobre otimizar redes neurais clássicas no domínio quântico e depois reconstruí-las para inferência convencional.

**Bullets: EN**
- Proposed a quantum-training / classical-inference architecture (MPU 2026): classical NN → quantum representation → optimization → optimized classical NN.
- Work on reversible classical↔quantum parameter transforms, and compare quantum/hybrid optimizers against classical baselines (Adam, SGD) under controlled conditions.
- Study whether temporary use of the quantum domain improves convergence or final model quality, with no quantum hardware needed at inference.

**Bullets: PT**
- Propus uma arquitetura de treinamento quântico com inferência clássica (MPU 2026): NN clássica → representação quântica → otimização → NN clássica otimizada.
- Trabalho com transformações reversíveis de parâmetros clássico↔quântico e comparo otimizadores quânticos/híbridos com baselines clássicas (Adam, SGD) sob condições controladas.
- Investigo se o uso temporário do domínio quântico melhora a convergência ou a qualidade final do modelo, sem exigir hardware quântico na inferência.

**Tags:** Quantum Machine Learning · Neural Networks · Optimization
(`TODO(matheus): framework`, e.g. Qiskit or PennyLane, only if actually used.)

---

### 4.4 SafEye: iTec FURG

- **Role:** EN `Research Assistant — SafEye` · PT `Bolsista de Iniciação Científica — SafEye`
- **Org:** iTec FURG
- **Period:** EN `Feb 2024 – Oct 2025` · PT `fev. 2024 – out. 2025`. This is the **fixed** date; `content.js` currently says January.
- **Type tag:** EN `Mobile · Hardware · ML` · PT `Mobile · Hardware · ML`
- **Media:** `assets/images/safeye.gif`

**Summary**
- EN: Software team on SafEye, a mobile app that detects anomalies in truck drivers' work-related condition through eye analysis (pupillary light reflex).
- PT: Equipe de Software do SafEye, app mobile que detecta anomalias na condição laboral de motoristas de caminhão por análise ocular (reflexo pupilar à luz).

**Bullets: EN**
- Developed the app in Flutter/Dart with hardware access through Platform Channels and Kotlin, including infrared camera control at the native Android API level.
- Built and integrated the REST API that received field data during the collection phase and ran work-condition inference in the project's final stage.
- Supported research on detection methods using traditional techniques and deep learning.

**Bullets: PT**
- Desenvolvi o app em Flutter/Dart com acesso a hardware via Platform Channels e Kotlin, incluindo controle da câmera infravermelha na API nativa do Android.
- Construí e integrei a REST API que recebia os dados na fase de coleta e fazia a inferência da condição laboral na etapa final do projeto.
- Apoiei a pesquisa de métodos de detecção com técnicas tradicionais e Deep Learning.

**Tags:** Flutter · Dart · Kotlin · Platform Channels · Android · REST API · Deep Learning

> `content.js` calls SafEye a "TLR7 project". This is probably **TRL 7** (Technology Readiness Level 7), which is a strong signal. `TODO(matheus): confirm`. If confirmed, add it to the summary: EN "…SafEye, a TRL 7 project…" / PT "…SafEye, projeto TRL 7…". Until then, leave it out.

---

## 5. Projects

### What to emphasize

- **Granosi** is the **featured** card: large, first, with a store link.
  - It is the only shipped, public product, and it carries GenAI. That bridges both halves of the positioning.
  - Lead with "live on Google Play" and what the AI *does*. Put the stack second.
- **Market Invoices** is the secondary card. It shows **delivery for a real client** plus a public repo a hiring manager can open.
- The research work stays in Experience and is not duplicated here.

### Images

- **Granosi:** `assets/images/widget.png` is only the app **icon** (glowing "G" on a dark background). Use it as a small logo badge, not as the card's cover image. `TODO(matheus): 2–3 real phone screenshots` (practice correction, assisted conversation). Until they exist, use a cover with the icon centered on a brand-color panel.
- **Market Invoices:** `assets/images/market.png`, a portrait phone screenshot of an invoice list with a total. Show it in a phone frame or crop it with focus `{ x: 50, y: 12 }` (top), as now. The screenshot UI is in Portuguese; that is fine for both languages.
- **SafEye:** `assets/images/safeye.gif` (Experience card) is **5.6 MB**. Convert it to MP4/WebM (autoplay, muted, loop, `playsinline`) with a poster frame so the page stays fast. Respect `prefers-reduced-motion` by showing the poster only.

---

### 5.1 Granosi: Languages with AI (featured)

- **Name:** EN `Granosi — Languages with AI` · PT `Granosi — Idiomas com IA`
- **Label:** EN `Live on Google Play` · PT `Disponível na Google Play`

**Tagline**
- EN: AI language-practice app, live on Google Play.
- PT: App de prática de idiomas com IA, disponível na Google Play.

**Body**
- EN: Generative AI corrects practice exercises and holds assisted conversations. The Flutter client uses Riverpod for state management and supports multiple languages, and the backend runs on Google Cloud Platform and Firebase Cloud Functions.
- PT: IA generativa corrige exercícios de prática e conduz conversas assistidas. O cliente Flutter usa Riverpod para gerenciamento de estado e tem suporte multilíngue, e o back-end roda no Google Cloud Platform e no Firebase Cloud Functions.

**Stack:** Flutter · Riverpod · Google Cloud Platform · Firebase Cloud Functions · Prompt Engineering · RAG & Embeddings · l10n

**Metrics row (hide until filled)**
- `TODO(matheus): Play Store installs`
- `TODO(matheus): rating`
- `TODO(matheus): number of supported languages`
- `TODO(matheus): launch date`

**Role line (hide until filled):** `TODO(matheus): your role, e.g. solo developer / co-founder`

**CTA:** EN `Get it on Google Play` · PT `Baixar na Google Play` → `https://play.google.com/store/apps/details?id=com.mssoftware.translation_daybook`

---

### 5.2 Market Invoices

- **Name:** `Market Invoices`
- **Label:** EN `Client project` · PT `Projeto para cliente`

**Tagline**
- EN: Mobile invoicing for produce and poultry retail.
- PT: Emissão de notas no celular para o varejo hortifrutigranjeiro.

**Body**
- EN: Built in Flutter for a specific client need: issuing simplified non-fiscal invoices straight from a phone. Data is stored locally with SQLite.
- PT: Desenvolvido em Flutter para uma necessidade específica do cliente: emitir notas não fiscais de forma simplificada, direto do celular. Os dados ficam armazenados localmente com SQLite.

**Stack:** Flutter · SQLite

**Metrics row (hide until filled):** `TODO(matheus): in use since / number of invoices issued / still in use?`

**CTA:** EN `View repository` · PT `Ver repositório` → `https://github.com/mathyc0de/market-invoices-app`

---

## 6. Skills

There are five groups. The current list had seven groups and some duplicates. **Bold = core chip**: give it visual emphasis, because these are the recruiter keywords for the positioning.

| Group EN | Group PT | Items |
|----------|----------|-------|
| **Machine Learning & Computer Vision** | **Machine Learning e Visão Computacional** | **Python** · **PyTorch** · TensorFlow · Deep Learning · **Computer Vision** / Visão Computacional · Object Detection & Tracking (YOLO, ByteTrack) · Image Classification (CNN, ViT) / Classificação de Imagens (CNN, ViT) · Quantum Machine Learning · Classical ML / ML Clássico |
| **LLMs & Generative AI** | **LLMs e IA Generativa** | **LLM Agents** / Agentes de LLM · LLM Gateway · OpenRouter · **RAG & Embeddings** · Prompt Engineering · Vertex AI |
| **Mobile** | **Mobile** | **Flutter** · **Dart** · Riverpod · Kotlin · Platform Channels (native Android) / Platform Channels (Android nativo) · Internationalization (l10n) / Internacionalização (l10n) |
| **Backend & Cloud** | **Back-end e Cloud** | TypeScript · **NestJS** · Node.js · REST APIs · **Google Cloud Platform** · Firebase (Cloud Functions, Firestore) · OAuth · MongoDB · SQLite · MySQL |
| **Engineering Practices** | **Práticas de Engenharia** | Git · CI/CD · Clean Code · Design Patterns · Scrum. Also: C++ · C# · Figma |

**Spoken languages** move to the About facts row, not a skills group:
- EN: Portuguese (native) · English (full professional)
- PT: Português (nativo) · Inglês (profissional completo)

This applies the fix: the old wording "advanced — course in progress" is gone.

**Changes from `content.js`, and why:**

| Change | Why |
|--------|-----|
| Dropped "Agile Teams" | Redundant with Scrum, and a filler keyword. |
| Dropped "State Management" | Implied by Riverpod. |
| Dropped "REST API Integration" | Duplicate of REST APIs. |
| Dropped "AI-Assisted Development" | Weak signal, and some recruiters read it as a negative. |
| Merged Firestore | It was listed twice (Cloud and Databases). |
| Split "AI / ML" into ML/CV and LLMs/GenAI | These are the two AI tracks recruiters search for separately. The split also shows depth. |
| Merged "Programming Languages" and "Databases" into their domain groups | Fewer, sharper groups. Each language sits next to the work it is used for. |
| Moved Python to the front of the ML group | Python is the first keyword ML recruiters filter on. |
| Added NestJS, OpenRouter, LLM Agents, LLM Gateway, YOLO, ByteTrack, CNN/ViT | They come from the Experience entries in `content.js` and were missing from the skills list. |
| Put C++, C# and Figma in a low-key "Also:" line | No experience entry backs them. They stay as keywords without diluting the core. |

---

## 7. Contact and CTAs

### Contact section

- **Heading:** EN `Let's talk` · PT `Vamos conversar`
- **Body:**
  - EN: I'm open to new opportunities and collaborations in software engineering and AI/ML. The fastest way to reach me is by email, and I'm also on LinkedIn.
  - PT: Estou aberto a novas oportunidades e colaborações em engenharia de software e IA/ML. A forma mais rápida de falar comigo é por e-mail, e também estou no LinkedIn.
  - Fallback until an email exists. EN: "…The fastest way to reach me is on LinkedIn." PT: "…A forma mais rápida de falar comigo é pelo LinkedIn."
- **Buttons, in order:**

| # | EN | PT | Target |
|---|----|----|--------|
| 1 | Email me | Enviar e-mail | `mailto:TODO(matheus): email`. Hidden until set. |
| 2 | Download CV (PDF) | Baixar currículo (PDF) | `TODO(matheus): CV PDF`. Hidden until set. |
| 3 | LinkedIn | LinkedIn | `https://linkedin.com/in/matheuspsilveira/` (label `linkedin.com/in/matheuspsilveira`) |
| 4 | GitHub | GitHub | `https://github.com/mathyc0de` (label `github.com/mathyc0de`) |
| 5 | Kaggle | Kaggle | `https://www.kaggle.com/matheuspsilveira` (label `kaggle.com/matheuspsilveira`) |

- Optional on the email button: a "Copy email" / "Copiar e-mail" button with a "Copied!" / "Copiado!" toast.

### Hero and nav CTAs

| Placement | EN | PT |
|-----------|----|----|
| Hero primary | See my work → `#experience` | Ver meu trabalho |
| Hero secondary | Download CV | Baixar currículo |
| Nav button | CV | Currículo |
| End of Experience (small link) | See projects ↓ | Ver projetos ↓ |
| End of Projects (small link) | Get in touch ↓ | Entrar em contato ↓ |

### Footer

- EN: `© 2026 Matheus Pimenta Silveira`
- PT: `© 2026 Matheus Pimenta Silveira`

The name must be in the **raw HTML**, not injected by JS (fix #4).

### Accessibility / UI strings (keep from `content.js`)

The skip link, language label, theme toggles, and image dialog strings stay. Two changes:
- Remove the `noscript` message. The redesign is static and must not depend on JS for content.
- If a noscript message is still needed, use EN "Some interactive features need JavaScript." / PT "Alguns recursos interativos precisam de JavaScript."

---

## 8. SEO and link previews

- **Canonical URL:** `https://mathyc0de.github.io/portfolio/` (lowercase). Use a separate path for PT if the build has locale routes, e.g. `/portfolio/pt/`. Add `hreflang="en"`, `hreflang="pt-BR"` and `x-default` (EN).

| Field | EN | PT |
|-------|----|----|
| `<title>` | Matheus Pimenta Silveira — Software Engineer (AI/ML) | Matheus Pimenta Silveira — Engenheiro de Software (IA/ML) |
| `meta description` | Software Engineer focused on AI/ML: Flutter apps in production, LLM-powered backends and computer vision research. Experience, projects and CV. | Engenheiro de Software com foco em IA/ML: apps Flutter em produção, back-ends com LLMs e pesquisa em visão computacional. Experiência, projetos e currículo. |
| `og:title` | Matheus Pimenta Silveira · Software Engineer, AI/ML | Matheus Pimenta Silveira · Engenheiro de Software, IA/ML |
| `og:description` | Flutter apps, LLM backends and computer vision research. See my experience and projects. | Apps Flutter, back-ends com LLMs e pesquisa em visão computacional. Veja minha experiência e projetos. |
| `og:locale` | `en_US` (alternate `pt_BR`) | `pt_BR` (alternate `en_US`) |
| `og:image` / `twitter:image` | `TODO(matheus)`: 1200×630 card with name, "Software Engineer · AI/ML" and photo. It can be generated at build time. | same, PT text |
| `twitter:card` | `summary_large_image` | `summary_large_image` |

- The description is about 145 characters in EN and about 155 in PT. Both are under the roughly 160-character limit where search results cut the text off.
- Drop the current generic description, "Personal portfolio showcasing projects, skills, and contact details."

**JSON-LD (`Person`)**, using facts only:
- `name`: "Matheus Pimenta Silveira"
- `jobTitle`: "Software Engineer"
- `url`: `https://mathyc0de.github.io/portfolio/`
- `image`: the profile photo URL
- `sameAs`: the LinkedIn, GitHub and Kaggle URLs
- `knowsAbout`: ["Machine Learning", "Computer Vision", "Large Language Models", "Flutter"]
- `alumniOf` / `affiliation`: only after the Education `TODO` is filled

**Image alt text:**

| Image | EN | PT |
|-------|----|----|
| Profile | Matheus Pimenta Silveira | Matheus Pimenta Silveira |
| Granosi | Granosi app icon | Ícone do app Granosi |
| Market Invoices | Market Invoices screen showing an invoice with products, prices and total | Tela do Market Invoices com uma nota de produtos, preços e total |
| SafEye | SafEye app demo | Demonstração do app SafEye |

---

## 9. Gaps / TODO list for Matheus

Ranked by recruiter impact. Each item lists what it unlocks.

### Must-have (blocks a CTA or a core recruiter question)
1. **Contact email.** Unlocks the "Email me" button, `mailto:` and the contact body copy. Recruiters often won't DM on LinkedIn.
2. **CV PDF**, ideally an EN and a PT version. Which variant should be the default? The data-science/AI CV fits the positioning best. Unlocks the nav "CV" button and the hero "Download CV". **Also fix the portfolio link inside the CVs** to the lowercase `/portfolio/` (RECOMMENDED_CHANGES #1).
3. **Education:** degree, university, expected graduation (month/year). This is the biggest missing fact. "Bolsista de Iniciação Científica" implies an undergraduate, and recruiters will look for the degree. It goes in the About facts row and JSON-LD.
4. **Location and work model:** city and country, remote / hybrid / on-site, open to relocation? Work authorization if targeting abroad. It goes in the hero availability line and the About facts row.
5. **Headline consistency.** Update the LinkedIn and CV headlines to "Software Engineer · AI/ML" (or similar). Otherwise the site disagrees with them, the same problem RECOMMENDED_CHANGES #5 flagged.

### Numbers that would strengthen claims
6. **Granosi:**
   - Play Store installs
   - rating (and number of reviews)
   - number of supported languages
   - launch date
   - your role (solo? co-founder? the package is `com.mssoftware…`)
   - any active-user or retention figure
7. **Fishery Video Monitoring:**
   - dataset size (videos/frames)
   - detection mAP
   - tracking metric (IDF1/MOTA)
   - species classification accuracy
   - number of species
   - confirm Python/PyTorch
8. **SophIA:**
   - number of microservices and agents
   - pilot users, or a planned launch
   - confirm TypeScript
9. **SafEye:**
   - confirm **"TLR7" = TRL 7**
   - team size
   - number of drivers or samples collected
   - any model performance figure
   - whether the app was used in the field
10. **Quantum C3:**
    - start month
    - framework used (Qiskit, PennyLane, …)
    - any preliminary result
11. **MPU 2026:**
    - full event name and a link to the abstract or proceedings
    - was the quantum architecture also *presented*? `content.js` says "presented" only for Fishery.
12. **"3+ years with Flutter":** is it still accurate in Dec 2026, or is it now 4+?
13. **Market Invoices:**
    - is the client still using it?
    - since when?
    - roughly how many invoices issued?

### Visual assets
14. **Granosi screenshots** (2–3 phone screens). `widget.png` is only the app icon.
15. **SafEye media:** OK to keep. It will be converted from a 5.6 MB GIF to MP4/WebM with a poster frame. Is there a better still for the poster?
16. **Profile photo:** confirm `profile.jpeg` is current and high-resolution enough for retina (at least 800 px square is ideal).
17. **OG image:** approve the generated 1200×630 card (name, role, photo).

### Optional, nice to have
18. Any **publications, awards, hackathons or certifications** (e.g. an English certificate). Only if they exist.
19. **Public code for research work** (fishery pipeline, quantum experiments). Linking a repo from those cards is strong proof for AI/ML roles.
20. **Kaggle profile:** does it have notebooks or competitions worth showing? If it's empty, move Kaggle to a footer icon instead of a contact button.
