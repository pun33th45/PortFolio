// The single source of truth for all site content.
// Edit this file only; components just render it. The chat's knowledge base is built from it too.
// Search for "TODO(puneeth)" to find facts that still need confirming.

export const profile = {
  name: "Puneeth Raj",
  role: "AI Engineer",
  positioning: "I build production AI systems: NLP, retrieval (RAG) and computer vision.",
  // One value drives every availability mention on the site.
  // TODO(puneeth): confirm wording.
  availability: "Open to full-time AI/ML and full-stack roles, available immediately",
  education: "B.Tech Computer Science (AI & ML specialization), Sreyas Institute. Final year, graduating May 2027",
  location: "Hyderabad, India",
  email: "puneethraaaj@gmail.com",
  resume: "/resume.pdf", // TODO(puneeth): make sure the PDF is current
  // TODO(puneeth): confirm the production domain.
  siteUrl: "https://puneeth-dev.vercel.app",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/pun33th45" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/puneeth-raj-45682b434/" },
];

export type Category = "AI/ML" | "Web" | "Mobile" | "Systems";

export interface CaseStudy {
  problem: string;
  approach: string;
  /** A concrete outcome or metric. Leave undefined until you have a real one; never invent. */
  result?: string;
  /** Pipeline steps for the architecture diagram, in order. */
  architecture?: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  category: Category;
  links: { github?: string | string[]; demo?: string; video?: string };
  caseStudy?: CaseStudy; // present only for Selected Work
}

const gh = (repo: string) => `https://github.com/pun33th45/${repo}`;

/** Selected Work, in display order. The first one is featured. */
export const selectedWork: Project[] = [
  {
    id: "parkmate",
    title: "ParkMate",
    summary: "Peer-to-peer smart parking for Hyderabad, with AI-ranked spots, live booking and QR entry.",
    tags: ["Kotlin", "Jetpack Compose", "Supabase", "PostgreSQL", "Gemini 2.0 Flash", "Cashfree", "ZXing"],
    category: "Mobile",
    links: { github: gh("ParkMate-android") /* TODO(puneeth): demo video link */ },
    caseStudy: {
      problem: "Drivers in Hyderabad waste time hunting for parking while private spots sit empty.",
      approach:
        "An Android app where owners list spots and drivers book them. A weighted multi-criteria scoring algorithm ranks spots, Gemini 2.0 Flash adds AI assistance, ZXing QR codes verify entry and Cashfree handles payments. Final-year capstone.",
      result: undefined, // TODO(puneeth): outcome (capstone result, users or bookings, scoring accuracy)
      architecture: ["Android app (Compose)", "Supabase auth + Postgres", "Scoring algorithm", "Gemini 2.0 Flash", "QR check-in + Cashfree"],
    },
  },
  {
    id: "ml-translator",
    title: "ML Translator",
    summary: "Neural machine translation with a Seq2Seq encoder-decoder and Bahdanau attention.",
    tags: ["Python", "TensorFlow", "Keras", "NLP", "Flask"],
    category: "AI/ML",
    links: { github: gh("ML-based-translator") },
    caseStudy: {
      problem: "Learn how attention-based translation works by building one end to end instead of calling an API.",
      approach:
        "Custom tokenization and multilingual corpus preprocessing, a Seq2Seq encoder-decoder with Bahdanau attention, served through a Flask REST API.",
      result: undefined, // TODO(puneeth): BLEU score / language pair / dataset size
      architecture: ["Corpus + tokenizer", "Encoder", "Bahdanau attention", "Decoder", "Flask API"],
    },
  },
  {
    id: "rag-assistant",
    title: "RAG Developer Assistant",
    summary: "Upload a codebase or docs and ask questions about it in plain English.",
    tags: ["Python", "RAG", "LangChain", "Vector DB", "LLM"],
    category: "AI/ML",
    links: { github: gh("RAG-Based-Developer-Assistant") },
    caseStudy: {
      problem: "Finding answers in an unfamiliar codebase means hours of grepping and reading.",
      approach:
        "Documents and code are chunked, embedded into a vector store, and the most relevant chunks are retrieved as context for an LLM answer (LangChain).",
      result: undefined, // TODO(puneeth): repo sizes handled, answer latency, retrieval quality
      architecture: ["Upload code/docs", "Chunk + embed", "Vector DB", "Retrieve top-k", "LLM answer"],
    },
  },
  {
    id: "resume-analyzer",
    title: "AI Resume Analyzer",
    summary: "Parses resumes, scores them against a job description and gives actionable feedback.",
    tags: ["Python", "NLP", "spaCy", "Flask"],
    category: "AI/ML",
    links: { github: gh("ai-resume-analyzer") },
    caseStudy: {
      problem: "Candidates rarely know why a resume fails to match a role.",
      approach: "spaCy-based parsing extracts skills and experience, matches them against a job description, and returns a score with structured feedback.",
      result: undefined, // TODO(puneeth): accuracy on a test set, users, etc.
      architecture: ["Resume upload", "spaCy parsing", "Skill extraction", "JD matching + score", "Feedback"],
    },
  },
  {
    id: "yolo-obstacles",
    title: "Autonomous Vehicle Obstacle Detection",
    summary: "Real-time obstacle detection with YOLOv8 and a live Streamlit dashboard.",
    tags: ["Python", "YOLOv8", "PyTorch", "Computer Vision", "Streamlit", "FastAPI"],
    category: "AI/ML",
    links: {
      github: gh("autonomous-vehicle-obstacle-detection-yolo"),
      demo: undefined, // TODO(puneeth): HuggingFace Spaces URL
    },
    caseStudy: {
      problem: "Self-driving systems need to spot obstacles in real time from camera frames.",
      approach: "A YOLOv8 detector (PyTorch) behind a FastAPI service, with a Streamlit dashboard deployed on HuggingFace Spaces.",
      result: undefined, // TODO(puneeth): mAP, FPS, dataset
      architecture: ["Camera frame", "YOLOv8 detector", "FastAPI", "Streamlit dashboard"],
    },
  },
];

/** Everything else. Shown as a filterable list. */
export const archive: Project[] = [
  { id: "segmentation", title: "U-Net Image Segmentation", summary: "Pixel-level semantic segmentation with a U-Net architecture.", tags: ["Python", "TensorFlow", "OpenCV", "U-Net"], category: "AI/ML", links: { github: gh("Segmentation_Using_ML") } },
  // TODO(puneeth): confirm these two repos are the same project before keeping them merged.
  { id: "codepilot", title: "CodePilotAI", summary: "AI coding assistant: context-aware completion, refactoring hints and natural language to code.", tags: ["Python", "LLM", "React", "TypeScript", "Monaco"], category: "AI/ML", links: { github: [gh("CodePilotAI"), gh("Ai-based-code-editor")] } },
  { id: "insight-ai", title: "Insight AI", summary: "Analyzes data patterns and writes summaries with an LLM.", tags: ["Python", "LLM", "React", "FastAPI"], category: "AI/ML", links: { github: gh("Insight-ai") } },
  { id: "promptforge", title: "PromptForge AI", summary: "Prompt engineering workbench with A/B tests, versioning and analytics.", tags: ["Python", "LLM", "React"], category: "AI/ML", links: { github: gh("promptforge-ai") } },
  { id: "n8n-generator", title: "n8n Workflow Generator", summary: "Turns a plain-English description into an n8n automation workflow using Gemini.", tags: ["TypeScript", "Gemini", "n8n"], category: "AI/ML", links: { github: gh("n8n-workflow-generator") } },
  { id: "football-value", title: "Football Value Predictor", summary: "Predicts player transfer values from performance stats.", tags: ["Python", "scikit-learn", "Pandas", "NumPy"], category: "AI/ML", links: { github: gh("football-transfer-market-value-predictor") } },
  { id: "finsight", title: "FinSight AI", summary: "Expense tracker with budgets and AI-generated spending insights.", tags: ["TypeScript", "Next.js", "React", "AI"], category: "Web", links: { github: gh("finsight-ai") } },
  { id: "spotmate", title: "SpotMate", summary: "Full-stack spot booking with live availability and auth.", tags: ["React", "Node.js", "Express", "MongoDB"], category: "Web", links: { github: gh("SpotMate") } },
  { id: "compilex", title: "CompileX Beta", summary: "Online multi-language compiler with shareable sessions.", tags: ["React", "Node.js", "Docker", "TypeScript"], category: "Web", links: { github: gh("CompileX-BETA") } },
  { id: "secret-coder", title: "Secret Coder", summary: "Gamified coding challenges with leaderboards.", tags: ["JavaScript", "Node.js", "MongoDB", "Socket.io"], category: "Web", links: { github: gh("Secret-coder") } },
  { id: "iperf-web", title: "iPerf Web Performance Tool", summary: "Browser UI for iPerf with live bandwidth, jitter and latency charts.", tags: ["Python", "Flask", "JavaScript", "WebSockets"], category: "Systems", links: { github: gh("iperf-web-performance-tool") } },
  { id: "network-tester", title: "Network Performance Tester", summary: "Measures throughput, latency and packet loss with diagnostic reports.", tags: ["Python", "Sockets", "Matplotlib"], category: "Systems", links: { github: gh("network-performance-tester-application") } },
  { id: "channel-tester", title: "Channel Connectivity Tester", summary: "Automated channel testing that finds bottlenecks and reports them.", tags: ["Python", "CLI", "Networking"], category: "Systems", links: { github: gh("Channel-connectivity-tester") } },
  { id: "selenium-framework", title: "Selenium E-Commerce Framework", summary: "Test automation framework: Page Object Model, TestNG, Maven, Extent Reports.", tags: ["Java", "Selenium", "TestNG", "Maven"], category: "Systems", links: { github: gh("selenium-ecommerce-framework") } },
  { id: "park-matrix", title: "Park Matrix", summary: "Parking occupancy analytics and availability prediction.", tags: ["Python", "Pandas", "NumPy"], category: "Systems", links: { github: gh("Park-Matrix") } },
  { id: "web-dev", title: "Web Dev Projects", summary: "Small responsive UI and CSS animation experiments.", tags: ["HTML", "CSS", "JavaScript"], category: "Web", links: { github: gh("Web-dev-projects") } },
];

export interface TimelineItem {
  when: string;
  title: string;
  org: string;
  line: string; // one line of impact
}

/** Newest first. */
export const experience: TimelineItem[] = [
  {
    when: "Mar 2026 – now",
    title: "QA Automation Intern",
    org: "Terabeam Proxim Wireless, Hyderabad",
    line: "Building Selenium + Java test suites and tooling that widen coverage and cut manual QA effort.", // TODO(puneeth): add a number (tests automated, hours saved)
  },
  {
    when: "Oct 2025 – Mar 2026",
    title: "Web Development Intern",
    org: "Terabeam Proxim Wireless, Hyderabad",
    line: "Shipped React features with REST integrations in a product used by real customers.",
  },
  {
    when: "2026", // TODO(puneeth): exact date
    title: "Final-year capstone: ParkMate",
    org: "Sreyas Institute",
    // TODO(puneeth): did ParkMate win? The old site said both "won" and "presented". Only claim a win if true.
    line: "Presented a working peer-to-peer parking platform with live booking, AI scoring and QR entry at the college project expo.",
  },
];

export const certifications = [
  { title: "Understanding Agentic AI", issuer: "AgentAcademy.ai" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic Skilljar" },
];

export const toolbox: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "Kotlin", "C"] },
  { group: "ML", items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "OpenCV", "spaCy", "LangChain", "YOLOv8"] },
  { group: "Web & infra", items: ["React", "Next.js", "Node.js", "Flask", "FastAPI", "Supabase", "Docker", "Linux"] },
];

export const nav = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "archive", label: "Archive" },
  { id: "contact", label: "Contact" },
];
