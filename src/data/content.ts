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

/** Track IDs: one per practice area, reused across the whole page. */
export type TrackId = "T01" | "T02" | "T03";
export const tracks: { id: TrackId; label: L; short: L; href: string; desc: L }[] = [
  {
    id: "T01", label: l("Mobile", "Mobile"), short: l("Mobile"), href: "#projects",
    desc: l("Flutter apps in production; native Android via Platform Channels.", "Apps Flutter em produção; Android nativo via Platform Channels."),
  },
  {
    id: "T02", label: l("LLM backends", "Back-ends com LLM"), short: l("LLM"), href: "#exp-sophia",
    desc: l("NestJS microservices with LLM agents (SophIA).", "Microsserviços NestJS com agentes de LLM (SophIA)."),
  },
  {
    id: "T03", label: l("Computer vision", "Visão computacional"), short: l("Vision", "Visão"), href: "#exp-fishery",
    desc: l("YOLO + ByteTrack pipeline for fishery video; pupil analysis (SafEye).", "Pipeline YOLO + ByteTrack para vídeo de pesca; análise pupilar (SafEye)."),
  },
];

export const person = {
  name: "Matheus Pimenta Silveira",
  firstName: "Matheus",
  lastName: "Pimenta Silveira",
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
  builtWith: l("Built with Astro · Hosted on GitHub Pages", "Feito com Astro · Hospedado no GitHub Pages"),
  panelLabel: l(
    "Illustration: a photo of Matheus framed as a detection, next to three tracked point clusters, one for each focus area: mobile, LLM backends and computer vision.",
    "Ilustração: uma foto de Matheus enquadrada como uma detecção, ao lado de três agrupamentos de pontos rastreados, um para cada área de foco: mobile, back-ends com LLM e visão computacional."
  ),
  focusAreas: l("Focus areas", "Áreas de foco"),
  seeProjects: l("See projects", "Ver projetos"),
  getInTouch: l("Get in touch", "Entrar em contato"),
  also: l("Also", "Também"),
  tracksHere: l("What I work on", "No que eu trabalho"),
  completed: l("Completed", "Concluído"),
  glance: l("At a glance", "Em resumo"),
  seeDetails: l("See details", "Ver detalhes"),
  facts: l("Quick facts", "Fatos rápidos"),
  pipelineOf: l("Pipeline", "Pipeline"),
};

export const hero = {
  eyebrow: l("Software Engineer · AI/ML", "Engenheiro de Software · IA/ML"),
  headline: l(
    "Software engineer building AI into real products.",
    "Engenheiro de software que leva IA para produtos reais."
  ),
  sub: l(
    "I build Flutter apps and LLM-powered backends, and do applied computer vision research at FURG.",
    "Desenvolvo apps Flutter e back-ends com LLMs, e faço pesquisa aplicada em visão computacional na FURG."
  ),
  primary: l("See my work", "Ver meu trabalho"),
  secondary: l("Get in touch", "Entrar em contato"),
  cv: l("Download CV", "Baixar currículo (EN)"),
  availability: l("Open to new opportunities", "Aberto a novas oportunidades"),
  /** Part of `headline` that gets the pimenta underline. Must be a substring of it. */
  headlineEm: l("real products", "produtos reais"),
  highlights: [
    { text: l("3+ years building with Flutter", "Mais de 3 anos com Flutter"), href: "#experience", track: "T01" as TrackId },
    { text: l("AI app live on Google Play", "App com IA na Google Play"), href: "#project-granosi", track: "T02" as TrackId },
    {
      text: l("CV pipeline architecture presented at MPU 2026", "Arquitetura de pipeline de visão apresentada na MPU 2026"),
      href: "#exp-fishery",
      track: "T03" as TrackId,
    },
    {
      text: l("Mobile app for a TRL 7 research project", "App mobile de um projeto de pesquisa TRL 7"),
      href: "#exp-safeye",
      track: null,
    },
  ],
};

export type FlowStage = { name: L; tool?: L };

/** Converging architecture: two services side by side, both calling one gateway (a V). */
export type Arch = { services: [FlowStage, FlowStage]; gateway: FlowStage };

export type Experience = {
  id: string;
  role: L;
  project: L;
  org: L;
  period: L;
  current: boolean;
  volunteer?: boolean;
  type: L;
  tracks: TrackId[];
  summary: L;
  bullets: L[];
  tags: string[];
  pipeline?: L[];
  /** Structured stages for the flow strip: stage name plus the tool that runs it. */
  flow?: FlowStage[];
  /** Converging architecture diagram, used instead of `flow` when the system isn't linear. */
  arch?: Arch;
  media?: { video: string; poster: "safeye"; alt: L };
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
    tracks: ["T02"],
    summary: l(
      "Backend microservices with LLM agents for an AI-assisted medical education platform. Professors generate simulated clinical cases, and students solve them with AI-assisted feedback.",
      "Microsserviços de back-end com agentes de LLM para uma plataforma de educação médica assistida por IA. Professores geram casos clínicos simulados, e estudantes os resolvem com feedback assistido por IA."
    ),
    bullets: [
      l(
        "Build NestJS microservices with one service per user type (Professor and Student); both call a dedicated LLM gateway microservice that integrates the LLM agents.",
        "Desenvolvo microsserviços em NestJS, um para cada perfil de usuário (Professor e Estudante); os dois chamam um microsserviço de LLM gateway que integra os agentes de LLM."
      ),
      l(
        "The gateway routes model access through OpenRouter, serving case generation for professors and resolution feedback for students.",
        "O gateway faz o acesso aos modelos via OpenRouter, atendendo a geração de casos dos professores e o feedback de resolução dos estudantes."
      ),
      l("Persist platform data in MongoDB.", "Persisto os dados da plataforma em MongoDB."),
    ],
    tags: ["TypeScript", "NestJS", "LLM Agents", "LLM Gateway", "OpenRouter", "MongoDB", "Microservices"],
    arch: {
      services: [{ name: l("Professor service", "Serviço do professor") }, { name: l("Student service", "Serviço do estudante") }],
      gateway: { name: l("LLM gateway") },
    },
  },
  {
    id: "exp-fishery",
    role: l("Research Assistant", "Bolsista de Iniciação Científica"),
    project: l("Fishery Video Monitoring", "Videomonitoramento da Pesca"),
    org: l("FURG"),
    period: l("May 2026 – Present", "mai. 2026 – atual"),
    current: true,
    type: l("Computer Vision", "Visão Computacional"),
    tracks: ["T03"],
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
    flow: [
      { name: l("Video", "Vídeo") },
      { name: l("Detect", "Detecção"), tool: l("YOLO26") },
      { name: l("Track", "Rastreio"), tool: l("ByteTrack") },
      { name: l("Select frames", "Seleção de quadros") },
      { name: l("Classify", "Classificação"), tool: l("CNN / ViT") },
      { name: l("Aggregate", "Agregação"), tool: l("Temporal vote", "Voto temporal") },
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
    tracks: ["T01", "T03"],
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
  cta: { label: L; href: string };
  featured: boolean;
  tracks: TrackId[];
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
      "Two Granosi screens: a chat with the AI assistant Sophia that fixes grammar as you write, and a practice text graded 5/10 by AI with the corrected version and notes",
      "Duas telas do Granosi: uma conversa com a assistente de IA Sophia, que corrige a gramática enquanto você escreve, e um texto de prática avaliado com nota 5/10 pela IA, com a versão corrigida e observações"
    ),
    cta: {
      label: l("Get it on Google Play", "Baixar na Google Play"),
      href: "https://play.google.com/store/apps/details?id=com.mssoftware.translation_daybook",
    },
    featured: true,
    tracks: ["T01", "T02"],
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
    cta: { label: l("View repository", "Ver repositório"), href: "https://github.com/mathyc0de/market-invoices-app" },
    featured: false,
    tracks: ["T01"],
  },
];

export type SkillGroup = { name: L; track: TrackId | null; core: string[]; items: L[]; also?: string[] };

export const skills: SkillGroup[] = [
  {
    name: l("Machine Learning & Computer Vision", "Machine Learning e Visão Computacional"),
    track: "T03",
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
    track: "T02",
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
    track: "T01",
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
    track: null,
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
    track: null,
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
  facts: [
    { label: l("Languages", "Idiomas"), value: l("Portuguese (native) · English (full professional)", "Português (nativo) · Inglês (profissional completo)") },
    { label: l("Focus", "Foco"), value: l("Software engineering · AI/ML", "Engenharia de software · IA/ML") },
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
  experience: { index: "01", kicker: l("Changelog", "Histórico"), title: l("Experience", "Experiência"), lead: l(
    "Three research roles since 2024, from LLM agents to computer vision, each built as real software.",
    "Três funções de pesquisa desde 2024, de agentes de LLM a visão computacional, todas construídas como software de verdade."
  ) },
  projects: { index: "02", kicker: l("Shipped", "Entregues"), title: l("Projects", "Projetos"), lead: l(
    "Shipped apps: one live on Google Play, one built for a real client.",
    "Apps entregues: um disponível na Google Play e outro feito para um cliente real."
  ) },
  skills: { index: "03", kicker: l("Tech specs", "Especificações"), title: l("Skills", "Habilidades"), lead: l(
    "Grouped by the kind of work they're used for. Highlighted items are the ones I use most.",
    "Agrupadas pelo tipo de trabalho em que são usadas. Os itens em destaque são os que mais uso."
  ) },
  about: { index: "04", kicker: l("Profile", "Perfil"), title: l("About", "Sobre") },
  contact: { index: "05", kicker: l("Contact", "Contato"), title: l("Contact", "Contato") },
};

/** "At a glance" bento: short teasers that link to the evidence further down. */
export const glance = {
  fishery: {
    kicker: l("Computer vision · FURG", "Visão computacional · FURG"),
    title: l("Fishery Video Monitoring", "Videomonitoramento da Pesca"),
    caption: l(
      "Modular pipeline architecture, presented at MPU 2026. Each stage can be evaluated or swapped on its own.",
      "Arquitetura modular de pipeline, apresentada na MPU 2026. Cada etapa pode ser avaliada ou substituída de forma independente."
    ),
    href: "#exp-fishery",
  },
  sophia: {
    kicker: l("Now building · iTec FURG", "Em desenvolvimento · iTec FURG"),
    title: l("SophIA"),
    caption: l("LLM agents for AI-assisted medical education.", "Agentes de LLM para educação médica assistida por IA."),
    href: "#exp-sophia",
  },
  granosi: {
    title: l("Granosi"),
    href: "#project-granosi",
  },
  github: {
    title: l("On GitHub", "No GitHub"),
    user: "mathyc0de",
    total: l("contributions in the last year", "contribuições no último ano"),
    grid: (n: number, lang: Lang) =>
      lang === "en"
        ? `GitHub contribution calendar: ${n} contributions in the last year`
        : `Calendário de contribuições do GitHub: ${n} contribuições no último ano`,
  },
  /** Fallback when the GitHub calendar can't be fetched at build time. */
  stats: {
    title: l("In numbers", "Em números"),
    items: [
      { value: "3+", label: l("years building with Flutter", "anos desenvolvendo com Flutter") },
      { value: "12", label: l("languages Granosi is localized into", "idiomas em que o Granosi está traduzido") },
      { value: "TRL 7", label: l("technology readiness level of SafEye", "nível de maturidade tecnológica do SafEye") },
    ],
  },
};

export const t = (v: L, lang: Lang) => v[lang];
