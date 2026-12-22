// Fragments of real project facts for the intro. `at` is the character in `text` that becomes letter
// `letter` of the name; fragments without one are decoys (desktop only). x/y are % of the viewport.
export type Fragment = { text: string; at?: number; letter?: number; x: number; y: number };

export const FRAGMENTS: Fragment[] = [
  { text: "PostgreSQL", at: 0, letter: 0, x: 5, y: 12 },
  { text: "LegalBERT", at: 1, letter: 3, x: 38, y: 9 },
  { text: "n8n", at: 0, letter: 2, x: 72, y: 13 },
  { text: "RAG", at: 0, letter: 8, x: 14, y: 26 },
  { text: "voice agent", at: 6, letter: 9, x: 50, y: 24 },
  { text: "127 tests", at: 4, letter: 5, x: 6, y: 73 },
  { text: "ChromaDB", at: 1, letter: 6, x: 40, y: 71 },
  { text: "Rank Fusion", at: 6, letter: 1, x: 68, y: 77 },
  { text: "evidence gate", at: 0, letter: 4, x: 16, y: 86 },
  { text: "Java 17", at: 0, letter: 10, x: 56, y: 88 },
  { text: "Recall@10 0.643", x: 80, y: 31 },
  { text: "YOLOv8n", x: 85, y: 86 },
  { text: "BM25", x: 28, y: 16 },
  { text: "Groq", x: 30, y: 64 },
];
