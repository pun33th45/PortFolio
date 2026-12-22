// The single source of truth for all site content.
// Edit this file only; components just render it. The chat's knowledge base is built from it too.
// Search for "TODO(puneeth)" to find facts that still need confirming.

export const profile = {
  name: "Puneeth Raj",
  role: "AI Engineer",
  positioning: "I build AI systems that show their evidence: retrieval (RAG), voice agents and computer vision.",
  positioningAccent: "evidence", // this one word is set in the serif italic
  // One value drives every availability mention on the site.
  // TODO(puneeth): confirm this wording.
  availability: "Open to internships now and full-time AI/ML roles from June 2027",
  education: "B.Tech Computer Science (AI & ML specialization), Sreyas Institute. Final year, graduating May 2027",
  // Shown as one line under Education. TODO(puneeth): add "won" or "presented at the college expo", whichever is true.
  capstone: "Capstone: ParkMate, a peer-to-peer parking app",
  location: "Hyderabad, India",
  email: "puneethraaaj@gmail.com",
  resume: "/resume.pdf", // TODO(puneeth): make sure the PDF is current
  // TODO(puneeth): confirm the production domain.
  siteUrl: "https://puneeth-dev.vercel.app",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/pun33th45" },
  // TODO(puneeth): the handle you sent arrived blank. This is the earlier answer; your READMEs use puneeth-raj-774506211.
  { label: "LinkedIn", href: "https://www.linkedin.com/in/puneeth-raj-45682b434/" },
];

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  /** One line under the name in the project index. */
  tagline: string;
  /** The one key result or proof, shown in cyan in the index. Only facts from the repo; never invent. */
  proof: string;
  /** 3–4 stack tags for the index row; the full stack is in the case study. */
  tags: string[];
  /** 16:10 hover preview. Clean app screenshot only: no OS taskbar, browser chrome or watermark. */
  preview?: string;
  /** The problem (case studies) or a plain description of what it is. */
  problem: string;
  /** Pipeline steps, in order. Drawn as the architecture diagram. */
  pipeline: string[];
  /** Extra approach details that don't fit in a pipeline step. */
  notes?: string[];
  /** Concrete outcomes. Only facts from the repo; never invent. */
  results?: string[];
  metrics?: Metric[];
  caption?: string;
  stack: string[];
  links: { github: string; live?: string; video?: string; demo?: string };
  screenshots?: { src: string; alt: string }[];
  /** Self-hosted demo video for the expanded view. */
  media?: { src: string; poster: string; caption: string };
}

const gh = (repo: string) => `https://github.com/pun33th45/${repo}`;

/** The only projects on the site, in display order (numbered 01–06 in the index). */
// TODO(puneeth): send clean 16:10 app screenshots (no taskbar, browser bar or watermark) for Voice Check-In,
// Road Obstacle Detection, n8n Workflow Generator and Selenium. Until then their hover preview is a typographic card.
export const projects: Project[] = [
  {
    id: "chronolegal",
    title: "ChronoLegal",
    tagline: "AI legal research assistant",
    proof: "Recall@10 0.643 vs 0.562 BM25",
    tags: ["LegalBERT", "ChromaDB", "FastAPI", "Groq"],
    preview: "/projects/chronolegal/preview.jpg",
    problem:
      "Court judgments are long and hard to search. Finding the passage that answers a question means reading the whole document.",
    pipeline: [
      "Upload PDF/DOCX judgments",
      "Legal-structure-aware chunking",
      "LLM entity extraction: judges, courts, acts, sections, parties",
      "LegalBERT embeddings in ChromaDB + PostgreSQL",
      "Hybrid retrieval: dense + BM25, fused with Reciprocal Rank Fusion",
      "Cross-encoder reranking",
      "Evidence-sufficiency gate",
      "Streamed answer via Groq, with citations linked to the source passage",
    ],
    notes: [
      "Research extensions: a temporal knowledge graph of legal events (NetworkX), graph-based answers to before/after/time-gap questions, and claim-level verification with an NLI model that removes unsupported claims.",
    ],
    metrics: [
      { value: "0.643", label: "Recall@10 with hybrid retrieval + reranking, vs 0.562 for BM25 (+0.081, 95% CI +0.039 to +0.125)" },
      { value: "16 of 33", label: "answerable questions answered correctly; 6 partly correct, 1 incorrect, 10 refused" },
      { value: "11 of 12", label: "unanswerable questions correctly declined" },
    ],
    caption: "Held-out set of 6 judgments; labelled by AI annotators, not lawyer-validated.",
    stack: ["Python", "FastAPI", "React 19", "LegalBERT", "ChromaDB", "PostgreSQL", "Redis", "Groq", "Docker"],
    links: {
      github: gh("chronolegal"),
      video: `${gh("chronolegal")}#demo-video`,
      // TODO(puneeth): confirm the live site works end to end. On 2026-12-22 the homepage loaded (HTTP 200, title "ChronoLegal").
      live: "https://chronolegal.vercel.app",
    },
    // Re-encoded from the repo's video and cropped to the app (1280x552): the browser bar, Windows taskbar and
    // "Activate Windows" watermark are cut out, so no frame shows them. The Google account chooser (5.8–11.9 s) was cut out
    // because it showed a third party's email address. TODO(puneeth): add captions (demo.vtt) if you have a transcript.
    media: {
      src: "/projects/chronolegal/demo.mp4",
      poster: "/projects/chronolegal/demo-poster.jpg",
      caption: "Demo: uploading a judgment, then asking questions with cited answers (3 min).",
    },
  },
  {
    id: "voice-check-in",
    title: "Voice Check-In",
    tagline: "AI voice agent for healthcare",
    proof: "127 automated tests",
    tags: ["Next.js", "Claude", "Web Speech API", "Vitest"],
    problem:
      "Between visits, care teams can't see how older patients (55+) are doing, and many patients won't type into apps.",
    pipeline: [
      "Patient talks",
      "Browser speech-to-text",
      "Conversation LLM (Claude, or an offline mock) asks adaptive check-in questions",
      "Structured fields extracted and Zod-validated",
      "Deterministic rules engine (never the LLM) raises RED / YELLOW / POSITIVE flags",
      "Clinician report with evidence quotes, not a transcript dump",
    ],
    notes: ["Tracks whether each data point was patient-stated or system-inferred.", "Never diagnoses."],
    results: [
      "127 automated tests (unit, integration, API)",
      "Runs with zero API keys by default",
      "Per-turn latency tracking for STT, LLM and TTS",
    ],
    stack: ["Next.js 16", "TypeScript", "Prisma", "SQLite", "Zod", "Web Speech API", "Anthropic Claude", "Vitest"],
    links: { github: gh("voice-agent-healthcare") },
  },
  {
    id: "devinsight",
    title: "DevInsight AI",
    tagline: "RAG developer assistant",
    proof: "Ask questions about any codebase",
    tags: ["LangChain", "FAISS", "Gemini", "FastAPI"],
    preview: "/projects/devinsight/preview.jpg",
    problem: "Understanding an unfamiliar codebase takes hours.",
    pipeline: [
      "Upload a zip or source files",
      "LangChain chunking",
      "Gemini embeddings",
      "FAISS index",
      "Top-k retrieval",
      "Gemini answers, with an option to show the retrieved context",
    ],
    notes: ['Ask things like "explain this project", "find bugs" or "where are the API routes?"'],
    results: ["Dockerized backend", "GitHub Actions CI", "API-key-safe error handling"],
    stack: ["Python", "FastAPI", "LangChain", "FAISS", "Gemini", "React", "Vite", "Tailwind"],
    links: { github: gh("RAG-Based-Developer-Assistant") },
    screenshots: [
      { src: "/projects/devinsight/upload.png", alt: "DevInsight upload screen for a zip or source files" },
      { src: "/projects/devinsight/chat.png", alt: "DevInsight answering \"Explain this project\" from 7 indexed files" },
      { src: "/projects/devinsight/results.png", alt: "DevInsight answer with the retrieved context shown" },
    ],
  },
  {
    id: "road-obstacles",
    title: "Road Obstacle Detection",
    tagline: "YOLOv8 dashboard",
    proof: "Images, video and live webcam",
    tags: ["YOLOv8", "OpenCV", "Streamlit"],
    problem:
      "A Streamlit dashboard for real-time road obstacle detection on images, videos and a live webcam/RTSP feed, with per-class analytics charts.",
    pipeline: [
      "Image, video or webcam/RTSP feed",
      "Pretrained YOLOv8n detects 8 classes: person, bicycle, car, motorcycle, bus, truck, traffic light, stop sign",
      "Streamlit dashboard with per-class Plotly analytics",
    ],
    // Runs pretrained YOLOv8n: don't claim a custom-trained model or mAP numbers.
    notes: [
      "Also includes a fine-tuning pipeline (AdamW, cosine LR, mosaic augmentation), mAP/precision/recall evaluation, and ONNX/TensorRT export scripts.",
    ],
    stack: ["Python", "YOLOv8 (Ultralytics)", "OpenCV", "Streamlit", "Plotly", "Docker"],
    // TODO(puneeth): the repo only has a placeholder Hugging Face URL. Add `demo` once the real link exists.
    links: { github: gh("autonomous-vehicle-obstacle-detection-yolo") },
  },
  {
    id: "n8n-generator",
    title: "n8n Workflow Generator",
    tagline: "Plain English → importable workflows",
    proof: "Validated n8n workflow JSON, ready to import",
    tags: ["Next.js", "Gemini API", "TypeScript"],
    problem: "Describe an automation in plain English and get a valid n8n workflow, ready to import.",
    pipeline: [
      "Plain-English description",
      "Gemini Flash generates workflow JSON (system prompt covers 20 node types and connection rules)",
      "Workflow validated",
      "Node preview, copy or download",
      "Import into n8n",
    ],
    notes: ["6 presets, including HN digest, webhook to Slack + Sheets, lead capture to Notion and an uptime monitor."],
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Gemini API"],
    links: { github: gh("n8n-workflow-generator") },
  },
  {
    id: "selenium-framework",
    title: "Selenium E-Commerce Framework",
    tagline: "Page Object Model test suite",
    proof: "Login, search, cart and checkout covered",
    tags: ["Java 17", "Selenium", "TestNG", "Maven"],
    problem:
      "A Page Object Model framework that tests login, product search, add-to-cart and checkout on automationexercise.com, with Extent HTML reports, failure screenshots and Log4j2 logging.",
    pipeline: ["Page objects", "TestNG suites: login, search, cart, checkout", "Extent HTML report + failure screenshots + Log4j2 logs"],
    stack: ["Java 17", "Selenium WebDriver", "TestNG", "Maven", "Extent Reports"],
    links: { github: gh("selenium-ecommerce-framework") },
  },
];

export interface TimelineItem {
  id: string;
  when: string;
  title: string;
  org: string;
  line: string; // one line of impact
  /** Links this entry to a project card (and the card back to it). */
  projectId?: string;
}

/** Newest first. */
export const experience: TimelineItem[] = [
  {
    id: "qa-intern",
    when: "Mar 2026 – now",
    title: "QA Automation Intern",
    org: "Terabeam Proxim Wireless, Hyderabad",
    line: "Building Selenium + Java test suites and tooling that widen coverage and cut manual QA effort.", // TODO(puneeth): add a number (tests automated, hours saved)
    projectId: "selenium-framework",
  },
  {
    id: "web-intern",
    when: "Oct 2025 – Mar 2026",
    title: "Web Development Intern",
    org: "Terabeam Proxim Wireless, Hyderabad",
    line: "Shipped React features with REST integrations in a product used by real customers.",
  },
];

export const certifications = [
  { title: "Understanding Agentic AI", issuer: "AgentAcademy.ai" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic Skilljar" },
];

// From the GitHub profile README (pun33th45/pun33th45) plus the project stacks above.
// Laid out as the path a request takes through a system. Tool names are spelled the way the project
// stacks spell them, so the Skills section can cite the projects that use each one.
export const languages = ["Python", "TypeScript", "JavaScript", "Java"];

export const stack: { layer: string; note: string; tools: string[] }[] = [
  { layer: "Interface", note: "Where people use it", tools: ["Next.js", "React", "TypeScript", "Tailwind", "Vite", "shadcn/ui", "Streamlit", "Web Speech API"] },
  { layer: "API", note: "Where requests land", tools: ["FastAPI", "Node.js", "Express", "Zod"] },
  { layer: "Models & retrieval", note: "Where the answers come from", tools: ["LangChain", "LangGraph", "LlamaIndex", "Hugging Face", "PyTorch", "LegalBERT", "YOLOv8", "OpenCV", "Claude", "OpenAI API", "Gemini", "Groq"] },
  { layer: "Data", note: "What it remembers", tools: ["PostgreSQL", "MongoDB", "Redis", "ChromaDB", "FAISS", "SQLite", "Prisma"] },
  { layer: "Ship & test", note: "How it goes live and stays working", tools: ["Docker", "GitHub Actions", "Vercel", "Render", "Railway", "Firebase", "Linux", "Git", "Pytest", "Vitest", "Selenium", "TestNG", "Maven"] },
];

export const nav = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
