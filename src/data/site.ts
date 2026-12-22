// The single source of truth for all site content.
// Edit this file only; components just render it. The chat's knowledge base is built from it too.
// Search for "TODO(puneeth)" to find facts that still need confirming.

export const profile = {
  name: "Puneeth Raj",
  // From the LinkedIn headline: Development Intern @ Proxim Wireless | Aspiring AI Engineer | Python · Machine Learning · Automation
  role: "Aspiring AI Engineer",
  current: "Development Intern at Proxim Wireless",
  positioning: "Aspiring AI Engineer working with Python, machine learning and automation.",
  positioningAccent: "machine learning", // set in the serif italic
  // One value drives every availability mention on the site.
  availability: "Open to AI/ML roles",
  education: "B.Tech Computer Science (AI & ML specialization), Sreyas Institute. Final year, graduating May 2027",
  // Shown as one line under Education. TODO(puneeth): add "won" or "presented at the college expo", whichever is true.
  capstone: "Capstone: ParkMate, a peer-to-peer parking app",
  location: "Hyderabad, India",
  email: "puneethraaaj@gmail.com",
  // Formspree endpoint for the contact form (the form ID is public by design).
  contactForm: "https://formspree.io/f/mkoyzkgb",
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
}

const gh = (repo: string) => `https://github.com/pun33th45/${repo}`;

/** The only projects on the site, in display order (numbered 01–06 in the index). */
export const projects: Project[] = [
  {
    id: "chronolegal",
    title: "ChronoLegal",
    tagline: "AI legal research assistant",
    proof: "Recall@10 0.643 vs 0.562 BM25",
    tags: ["LegalBERT", "ChromaDB", "FastAPI", "Groq"],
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
    id: "dev-intern",
    when: "Apr 2026 – now",
    title: "Development Intern",
    org: "Proxim Wireless, Hyderabad",
    line: "Developed and integrated new features into the existing GUI, enhancing application functionality.",
  },
  {
    id: "qa-intern",
    when: "Oct 2025 – Mar 2026",
    title: "QA Automation Engineer Intern",
    org: "Proxim Wireless, Hyderabad",
    line: "Developed automated testing tools to reduce manual effort and improve testing efficiency.",
    projectId: "selenium-framework",
  },
];

// The Skills logo loop. Only tools from the 6 projects, Git and Linux, plus the GitHub README tools Puneeth chose to keep.
// Names are spelled as the project stacks spell them, so a chip can find the projects that use it.
export const languages = ["Python", "TypeScript", "JavaScript", "Java"];

export const skillRows: { label: string; skills: string[] }[] = [
  {
    label: "AI and ML",
    skills: ["Python", "LangChain", "LangGraph", "FAISS", "ChromaDB", "LegalBERT", "Hugging Face", "PyTorch", "YOLOv8", "OpenCV", "Claude", "OpenAI API", "Gemini", "Groq", "Streamlit"],
  },
  {
    label: "Build and ship",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind", "shadcn/ui", "Vite", "Web Speech API", "Node.js", "Express", "FastAPI", "Zod", "PostgreSQL", "MongoDB", "SQLite", "Redis", "Prisma", "Docker", "Selenium", "Pytest", "Vitest", "TestNG", "Maven", "Java", "Git", "Linux", "Vercel", "Render", "Railway", "Firebase"],
  },
];

export const nav = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
