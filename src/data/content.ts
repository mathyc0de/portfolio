/**
 * Single source of truth for all site content (EN + PT).
 *
 * Every fact here comes from the previous site, the owner's CV, or the owner
 * directly. Nothing is invented. Optional fields set to `null` are hidden in
 * the UI (see plans/content-strategy.md §9 for the original gap list).
 */

export type Lang = "en" | "pt";
export type L = { en: string; pt: string };
export const l = (en: string, pt: string = en): L => ({ en, pt });

export const person = {
  name: "Matheus Pimenta Silveira",
  firstName: "Matheus",
  lastName: "Pimenta Silveira",
  monogram: "MPS",
  email: "matheuspsilveira0@gmail.com" as string | null,
  /** Path under public/; prefixed with the deploy base at render time. */
  cvUrl: l("cv/matheus-silveira-cv.pdf") as L | null,
  location: l("Rio Grande, RS · Brazil", "Rio Grande, RS · Brasil") as L | null,
  workModel: l("Remote or hybrid · Brazil and international", "Remoto ou híbrido · Brasil e internacional") as L | null,
  education: l(
    "B.Eng. in Computer Engineering · Federal University of Rio Grande (FURG) · expected 2027",
    "Engenharia de Computação · Universidade Federal do Rio Grande (FURG) · conclusão prevista em 2027/2"
  ) as L | null,
  links: {
    linkedin: { label: "linkedin.com/in/matheuspsilveira", href: "https://linkedin.com/in/matheuspsilveira/" },
    github: { label: "github.com/mathyc0de", href: "https://github.com/mathyc0de" },
    kaggle: { label: "kaggle.com/matheuspsilveira", href: "https://www.kaggle.com/matheuspsilveira" },
  },
};

export const seo = {
  title: l(
    "Matheus Pimenta Silveira — Software Engineer (AI/ML)",
    "Matheus Pimenta Silveira — Engenheiro de Software (IA/ML)"
  ),
  description: l(
    "Software Engineer focused on AI/ML: Flutter apps in production, LLM-powered backends and computer vision research. Experience, projects and contact.",
    "Engenheiro de Software com foco em IA/ML: apps Flutter em produção, back-ends com LLMs e pesquisa em visão computacional. Experiência, projetos e contato."
  ),
  ogTitle: l(
    "Matheus Pimenta Silveira · Software Engineer, AI/ML",
    "Matheus Pimenta Silveira · Engenheiro de Software, IA/ML"
  ),
  ogDescription: l(
    "Flutter apps, LLM backends and computer vision research. See my experience and projects.",
    "Apps Flutter, back-ends com LLMs e pesquisa em visão computacional. Veja minha experiência e projetos."
  ),
};

export const ui = {
  skip: l("Skip to main content", "Ir para o conteúdo principal"),
  nav: {
    experience: l("Experience", "Experiência"),
    projects: l("Projects", "Projetos"),
    skills: l("Skills", "Habilidades"),
    about: l("About", "Sobre"),
    contact: l("Contact", "Contato"),
    cv: l("CV", "Currículo"),
    menu: l("Menu"),
    close: l("Close", "Fechar"),
    primary: l("Primary", "Principal"),
  },
  language: l("Language", "Idioma"),
  readEn: l("Read in English", "Ler em inglês"),
  readPt: l("Read in Portuguese", "Ler em português"),
  pauseDemo: l("Pause demo", "Pausar demonstração"),
  playDemo: l("Play demo", "Reproduzir demonstração"),
  themeToDark: l("Switch to dark theme", "Alternar para tema escuro"),
  themeToLight: l("Switch to light theme", "Alternar para tema claro"),
  current: l("Current", "Atual"),
  newTab: l("(opens in a new tab)", "(abre em nova aba)"),
  pipeline: l("Pipeline"),
  backToTop: l("Back to top", "Voltar ao topo"),
  getInTouch: l("Get in touch", "Entrar em contato"),
  also: l("Also", "Também"),
  stack: l("Stack"),
  fig: l("Fig.", "Fig."),
  /** Figure captions. Facts only: they restate what the image shows. */
  portraitCaption: l("The author.", "O autor."),
  portraitAlt: l("Portrait of Matheus Pimenta Silveira", "Retrato de Matheus Pimenta Silveira"),
  colophonTitle: l("Colophon", "Colofão"),
  colophon: l(
    "Set in Newsreader, Geist and Geist Mono. The corner brackets come from the detection boxes in my computer vision work. Built with Astro, hosted on GitHub Pages.",
    "Composto em Newsreader, Geist e Geist Mono. Os cantos em colchete vêm das caixas de detecção do meu trabalho em visão computacional. Feito com Astro, hospedado no GitHub Pages."
  ),
};

export const hero = {
  eyebrow: l("Software Engineer · AI/ML", "Engenheiro de Software · IA/ML"),
  /** May contain <em> for the italic emphasis. */
  headline: l(
    "Software engineer building AI into <em>real products</em>.",
    "Engenheiro de software que leva IA para <em>produtos reais</em>."
  ),
  sub: l(
    "I build Flutter apps and LLM-powered backends, and do applied computer vision research at FURG.",
    "Desenvolvo apps Flutter e back-ends com LLMs, e faço pesquisa aplicada em visão computacional na FURG."
  ),
  primary: l("See my work", "Ver meu trabalho"),
  secondary: l("Get in touch", "Entrar em contato"),
  cv: l("Download CV", "Baixar currículo"),
  /** The CV PDF is in English for both locales. */
  cvMeta: l("PDF · EN"),
  availability: l("Open to new opportunities", "Aberto a novas oportunidades"),
  highlightsLabel: l("At a glance", "Em resumo"),
  highlights: [
    { label: l("Mobile"), text: l("3+ years building with Flutter", "Mais de 3 anos com Flutter"), href: "#experience" },
    { label: l("Product", "Produto"), text: l("AI app live on Google Play", "App com IA na Google Play"), href: "#project-granosi" },
    {
      label: l("Computer vision", "Visão computacional"),
      text: l("Computer vision pipeline architecture presented at MPU 2026", "Arquitetura de pipeline de visão computacional apresentada na MPU 2026"),
      href: "#exp-fishery",
    },
    {
      label: l("Research", "Pesquisa"),
      text: l("Mobile app for a TRL 7 research project", "App mobile de um projeto de pesquisa TRL 7"),
      href: "#exp-safeye",
    },
  ],
};

export type Experience = {
  id: string;
  role: L;
  project: L;
  org: L;
  period: L;
  current: boolean;
  volunteer?: boolean;
  type: L;
  summary: L;
  bullets: L[];
  tags: string[];
  pipeline?: L[];
  media?: { video: string; poster: "safeye"; alt: L; caption: L };
};

export const experience: Experience[] = [
  {
    id: "exp-sophia",
    role: l("Research Assistant", "Bolsista de Iniciação Científica"),
    project: l("SophIA"),
    org: l("iTec FURG"),
    period: l("Oct 2026 – Present", "out. 2026 – atual"),
    current: true,
    type: l("LLMs · Backend", "LLMs · Back-end"),
    summary: l(
      "Backend microservices with LLM agents for an AI-assisted medical education platform. Professors generate simulated clinical cases, and students solve them with AI-assisted feedback.",
      "Microsserviços de back-end com agentes de LLM para uma plataforma de educação médica assistida por IA. Professores geram casos clínicos simulados, e estudantes os resolvem com feedback assistido por IA."
    ),
    bullets: [
      l(
        "Build NestJS microservices that integrate LLM agents through an LLM gateway, with distinct Student and Professor user types.",
        "Desenvolvo microsserviços em NestJS que integram agentes de LLM por meio de um LLM gateway, com perfis distintos de Estudante e Professor."
      ),
      l(
        "Route agent access through OpenRouter, so each user type calls the agents for case generation and resolution feedback.",
        "Conecto o acesso aos agentes via OpenRouter, para que cada perfil chame os agentes de geração de casos e de feedback de resolução."
      ),
      l("Persist platform data in MongoDB.", "Persisto os dados da plataforma em MongoDB."),
    ],
    tags: ["TypeScript", "NestJS", "LLM Agents", "LLM Gateway", "OpenRouter", "MongoDB", "Microservices"],
    pipeline: [
      l("Professor"),
      l("Case-generation agent", "Agente de geração de casos"),
      l("Student", "Estudante"),
      l("Feedback agent", "Agente de feedback"),
    ],
  },
  {
    id: "exp-fishery",
    role: l("Research Assistant", "Bolsista de Iniciação Científica"),
    project: l("Fishery Video Monitoring", "Videomonitoramento da Pesca"),
    org: l("FURG"),
    period: l("May 2026 – Present", "mai. 2026 – atual"),
    current: true,
    type: l("Computer Vision", "Visão Computacional"),
    summary: l(
      "A modular computer vision pipeline that turns fishery operation videos into structured, per-specimen data.",
      "Pipeline modular de visão computacional que transforma vídeos de operações pesqueiras em dados estruturados por indivíduo."
    ),
    bullets: [
      l(
        "Proposed and presented a modular architecture at MPU 2026. Detection, tracking, frame selection, species classification and temporal aggregation are separate stages, so each can be evaluated or swapped on its own.",
        "Propus e apresentei na MPU 2026 uma arquitetura modular. Detecção, rastreamento, seleção de quadros, classificação de espécies e agregação temporal são etapas separadas, que podem ser avaliadas ou substituídas de forma independente."
      ),
      l(
        "Detect fish with YOLO26 and track individuals across frames with ByteTrack, building on FishNet.",
        "Detecção de peixes com YOLO26 e rastreamento persistente de indivíduos entre quadros com ByteTrack, sobre o FishNet."
      ),
      l(
        "Design species classification around CNN/ViT candidates (EfficientNet, ConvNeXt, Vision Transformer), with temporal aggregation (majority vote or weighted probabilities) for more stable per-specimen decisions.",
        "Classificação de espécies com candidatos CNN/ViT (EfficientNet, ConvNeXt, Vision Transformer) e agregação temporal (votação majoritária ou probabilidades ponderadas) para decisões mais estáveis por espécime."
      ),
    ],
    tags: ["Python", "PyTorch", "YOLO26", "ByteTrack", "Object Tracking", "EfficientNet", "ConvNeXt", "Vision Transformer"],
    pipeline: [
      l("Video", "Vídeo"),
      l("YOLO26 · detect", "YOLO26 · detecção"),
      l("ByteTrack · track", "ByteTrack · rastreio"),
      l("Frame selection", "Seleção de quadros"),
      l("CNN / ViT · classify", "CNN / ViT · classificação"),
      l("Temporal vote", "Voto temporal"),
    ],
  },
  {
    id: "exp-safeye",
    role: l("Research Assistant", "Bolsista de Iniciação Científica"),
    project: l("SafEye"),
    org: l("iTec FURG"),
    period: l("Feb 2024 – Oct 2025", "fev. 2024 – out. 2025"),
    current: false,
    type: l("Mobile · Hardware · ML"),
    summary: l(
      "Software team on SafEye, a TRL 7 project: a mobile app that detects anomalies in truck drivers' work-related condition through eye analysis (pupillary light reflex).",
      "Equipe de Software do SafEye, projeto TRL 7: um app mobile que detecta anomalias na condição laboral de motoristas de caminhão por análise ocular (reflexo pupilar à luz)."
    ),
    bullets: [
      l(
        "Developed the app in Flutter/Dart with hardware access through Platform Channels and Kotlin, including infrared camera control at the native Android API level.",
        "Desenvolvi o app em Flutter/Dart com acesso a hardware via Platform Channels e Kotlin, incluindo controle da câmera infravermelha na API nativa do Android."
      ),
      l(
        "Built and integrated the REST API that received field data during the collection phase and ran work-condition inference in the project's final stage.",
        "Construí e integrei a REST API que recebia os dados na fase de coleta e fazia a inferência da condição laboral na etapa final do projeto."
      ),
      l(
        "Supported research on detection methods using traditional techniques and deep learning.",
        "Apoiei a pesquisa de métodos de detecção com técnicas tradicionais e Deep Learning."
      ),
    ],
    tags: ["Flutter", "Dart", "Kotlin", "Platform Channels", "Android", "REST API", "Flask", "OpenCV", "Deep Learning"],
    media: {
      video: "media/safeye.mp4",
      poster: "safeye",
      alt: l(
        "SafEye demo: an eye under infrared light with the pupil detected and outlined",
        "Demonstração do SafEye: um olho sob luz infravermelha com a pupila detectada e contornada"
      ),
      caption: l("SafEye: pupil detected under infrared light.", "SafEye: pupila detectada sob luz infravermelha."),
    },
  },
];

export type Project = {
  id: string;
  name: L;
  label: L;
  tagline: L;
  body: L;
  stack: string[];
  image: "granosi" | "market";
  imageAlt: L;
  caption: L;
  cta: { label: L; href: string };
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "project-granosi",
    name: l("Granosi — Languages with AI", "Granosi — Idiomas com IA"),
    label: l("Live on Google Play", "Disponível na Google Play"),
    tagline: l("AI language-practice app, live on Google Play.", "App de prática de idiomas com IA, disponível na Google Play."),
    body: l(
      "Generative AI corrects practice exercises and holds assisted conversations. The Flutter client uses Riverpod for state management and is localized into 12 languages; the backend runs on Google Cloud Platform and Firebase Cloud Functions.",
      "IA generativa corrige exercícios de prática e conduz conversas assistidas. O cliente Flutter usa Riverpod para gerenciamento de estado e está traduzido para 12 idiomas; o back-end roda no Google Cloud Platform e no Firebase Cloud Functions."
    ),
    stack: ["Flutter", "Riverpod", "Google Cloud", "Cloud Functions", "Prompt Engineering", "RAG & Embeddings", "l10n"],
    image: "granosi",
    imageAlt: l(
      "Two Granosi screens: a guided writing exercise with AI grammar evaluation, and a gallery of AI conversation partners",
      "Duas telas do Granosi: um exercício de escrita guiada com avaliação gramatical por IA e uma galeria de parceiros de conversa com IA"
    ),
    caption: l(
      "Granosi on Android: a guided writing exercise and the gallery of AI conversation partners.",
      "Granosi no Android: um exercício de escrita guiada e a galeria de parceiros de conversa com IA."
    ),
    cta: {
      label: l("Get it on Google Play", "Baixar na Google Play"),
      href: "https://play.google.com/store/apps/details?id=com.mssoftware.translation_daybook",
    },
    featured: true,
  },
  {
    id: "project-market",
    name: l("Market Invoices"),
    label: l("Client project", "Projeto para cliente"),
    tagline: l("Mobile invoicing for produce and poultry retail.", "Emissão de notas no celular para o varejo hortifrutigranjeiro."),
    body: l(
      "Built in Flutter for a specific client need: issuing simplified non-fiscal invoices straight from a phone. Data is stored locally with SQLite.",
      "Desenvolvido em Flutter para uma necessidade específica do cliente: emitir notas não fiscais de forma simplificada, direto do celular. Os dados ficam armazenados localmente com SQLite."
    ),
    stack: ["Flutter", "SQLite"],
    image: "market",
    imageAlt: l(
      "Market Invoices screen showing an invoice with products, prices and total",
      "Tela do Market Invoices com uma nota de produtos, preços e total"
    ),
    caption: l("Market Invoices: an invoice with products, prices and total.", "Market Invoices: uma nota com produtos, preços e total."),
    cta: { label: l("View repository", "Ver repositório"), href: "https://github.com/mathyc0de/market-invoices-app" },
    featured: false,
  },
];

export type SkillGroup = { name: L; core: string[]; items: L[]; also?: string[] };

export const skills: SkillGroup[] = [
  {
    name: l("Machine Learning & Computer Vision", "Machine Learning e Visão Computacional"),
    core: ["Python", "PyTorch", "Computer Vision"],
    items: [
      l("Python"),
      l("PyTorch"),
      l("TensorFlow"),
      l("Deep Learning"),
      l("Computer Vision", "Visão Computacional"),
      l("Object Detection & Tracking (YOLO, ByteTrack)", "Detecção e Rastreamento de Objetos (YOLO, ByteTrack)"),
      l("Image Classification (CNN, ViT)", "Classificação de Imagens (CNN, ViT)"),
      l("OpenCV"),
      l("Classical ML", "ML Clássico"),
    ],
  },
  {
    name: l("LLMs & Generative AI", "LLMs e IA Generativa"),
    core: ["LLM Agents", "RAG & Embeddings"],
    items: [
      l("LLM Agents", "Agentes de LLM"),
      l("LLM Gateway"),
      l("OpenRouter"),
      l("RAG & Embeddings"),
      l("Prompt Engineering"),
      l("Vertex AI"),
    ],
  },
  {
    name: l("Mobile"),
    core: ["Flutter", "Dart"],
    items: [
      l("Flutter"),
      l("Dart"),
      l("Riverpod"),
      l("Kotlin"),
      l("Platform Channels (native Android)", "Platform Channels (Android nativo)"),
      l("Internationalization (l10n)", "Internacionalização (l10n)"),
    ],
  },
  {
    name: l("Backend & Cloud", "Back-end e Cloud"),
    core: ["NestJS", "Google Cloud Platform"],
    items: [
      l("TypeScript"),
      l("NestJS"),
      l("Node.js"),
      l("REST APIs"),
      l("Google Cloud Platform"),
      l("Firebase (Cloud Functions, Firestore)"),
      l("OAuth"),
      l("MongoDB"),
      l("SQLite"),
      l("MySQL"),
    ],
  },
  {
    name: l("Engineering Practices", "Práticas de Engenharia"),
    core: [],
    items: [l("Git"), l("CI/CD"), l("Clean Code"), l("Design Patterns"), l("Scrum")],
    also: ["C++", "C#", "Figma"],
  },
];

export const about = {
  heading: l("About", "Sobre"),
  paragraphs: [
    l(
      "I'm a software engineer focused on AI/ML, working where production apps meet applied research. I have 3+ years of experience with Flutter, including <strong>Granosi</strong>, an AI language-practice app live on Google Play that uses generative AI to correct exercises and hold assisted conversations.",
      "Sou engenheiro de software com foco em IA/ML e trabalho onde apps em produção encontram pesquisa aplicada. Tenho mais de 3 anos de experiência com Flutter, incluindo o <strong>Granosi</strong>, app de prática de idiomas com IA disponível na Google Play, que usa IA generativa para corrigir exercícios e conduzir conversas assistidas."
    ),
    l(
      "At FURG I work on research projects that need solid software: NestJS microservices with LLM agents for an AI-assisted medical education platform and a computer vision pipeline that turns fishery videos into per-specimen data. Before that, I spent nearly two years on <strong>SafEye</strong>, building its Flutter app (including native infrared camera control on Android) and the REST API behind its data collection and inference.",
      "Na FURG, atuo em projetos de pesquisa que exigem software sólido: microsserviços NestJS com agentes de LLM para uma plataforma de educação médica assistida por IA e uma pipeline de visão computacional que transforma vídeos de pesca em dados por espécime. Antes disso, passei quase dois anos no <strong>SafEye</strong>, desenvolvendo o app Flutter (com controle nativo da câmera infravermelha no Android) e a REST API de coleta de dados e inferência."
    ),
    l(
      "I care about maintainable architecture: Clean Code, design patterns, and modular systems in which each stage can be evaluated or replaced on its own.",
      "Valorizo arquitetura sustentável: Clean Code, design patterns e sistemas modulares, em que cada etapa pode ser avaliada ou substituída de forma independente."
    ),
  ],
  /** Verbatim from paragraph 1; set as a pull quote. */
  pullQuote: l("Where production apps meet applied research.", "Onde apps em produção encontram pesquisa aplicada."),
  labels: {
    location: l("Based in", "Localização"),
    workModel: l("Work model", "Modelo de trabalho"),
    education: l("Education", "Formação"),
  },
  facts: [
    { label: l("Languages", "Idiomas"), value: l("Portuguese (native) · English (full professional)", "Português (nativo) · Inglês (profissional completo)") },
    { label: l("Research home", "Pesquisa"), value: l("FURG · iTec FURG") },
  ],
};

export const contact = {
  heading: l("Let's talk.", "Vamos conversar."),
  body: l(
    "I'm open to new opportunities and collaborations in software engineering and AI/ML. The fastest way to reach me is on LinkedIn.",
    "Estou aberto a novas oportunidades e colaborações em engenharia de software e IA/ML. A forma mais rápida de falar comigo é pelo LinkedIn."
  ),
  bodyWithEmail: l(
    "I'm open to new opportunities and collaborations in software engineering and AI/ML. The fastest way to reach me is by email, and I'm also on LinkedIn.",
    "Estou aberto a novas oportunidades e colaborações em engenharia de software e IA/ML. A forma mais rápida de falar comigo é por e-mail, e também estou no LinkedIn."
  ),
  email: l("Email me", "Enviar e-mail"),
};

export const sections = {
  experience: { index: "01", title: l("Experience", "Experiência"), lead: l(
    "Three research roles since 2024, from LLM agents to computer vision, each built as real software.",
    "Três funções de pesquisa desde 2024, de agentes de LLM a visão computacional, todas construídas como software de verdade."
  ) },
  projects: { index: "02", title: l("Projects", "Projetos"), lead: l(
    "Shipped apps: one live on Google Play, one built for a real client.",
    "Apps entregues: um disponível na Google Play e outro feito para um cliente real."
  ) },
  skills: { index: "03", title: l("Skills", "Habilidades"), lead: l(
    "Grouped by the kind of work they're used for. Entries in bold are the ones I use most.",
    "Agrupadas pelo tipo de trabalho em que são usadas. Os itens em negrito são os que mais uso."
  ) },
  about: { index: "04", title: l("About", "Sobre") },
  contact: { index: "05", title: l("Contact", "Contato") },
};

export const t = (v: L, lang: Lang) => v[lang];
