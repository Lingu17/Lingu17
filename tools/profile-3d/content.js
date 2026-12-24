// Everything the images say. Sourced from the 2026 résumé and the portfolio
// (github.com/Lingu17/portfolio, lib/content.ts); test counts are the documented,
// passing results in each repository's README, read back from the repositories in
// December 2026.

export const PROFILE = {
  first: "Lingraj",
  last: "Malipatil",
  role: "Software engineer · AI agents & LLM evaluation",
  lede: "I build AI agents and LLM applications that <em>check their evidence before they act</em> — the signed answer, the page, the commit.",
  facts: [
    ["Now", "Devgraft · rules for AI coding agents"],
    ["Built", "Ledgerline · Code Forge AI · Intervexa · Vericore"],
    ["Studied", "B.E. Information Science · CMRIT, 2026"],
  ],
  place: "Bengaluru, India",
};

/** One cube per automated test, grouped by project (backend + frontend/browser suites). */
export const LEDGER = [
  { project: "Ledgerline", count: 687, color: "#c9c9ce" },
  { project: "Intervexa", count: 199, color: "#9a9aa1" },
  { project: "Code Forge AI", count: 141, color: "#75757c" },
  { project: "Truck routing", count: 73, color: "#55555c" },
  { project: "Vericore", count: 63, color: "#3c3c42" },
  { project: "MergeProof", count: 28, color: "#2a2a2f" },
];

export const PROJECTS = {
  devgraft: {
    no: "01",
    name: "Devgraft",
    category: "Rules for the AI coding agents you already use",
    headline: ["Six files read.", "One file needed."],
    caption: "Local RAG index · 39,930 bytes of context down to 5,104",
    metrics: [
      { value: "87.2%", label: "less context on the repo benchmark" },
      { value: "7,821", label: "assertions passing, 0 failing" },
      { value: "38", label: "always-on pillars · 19 commands" },
    ],
    stack: ["Python", "stdlib only", "MCP", "SQLite FTS5", "RAG", "Cloudflare Workers", "GitHub Actions"],
  },
  ledgerline: {
    no: "02",
    name: "Ledgerline",
    category: "Agent-to-agent payments · Airwallex hackathon 2026",
    headline: ["Ask the payer's agent.", "Verify before money moves."],
    caption: "Signed answer → three checks → a new plan",
    metrics: [
      { value: "651", label: "backend tests in CI · 36 browser" },
      { value: "2,127", label: "payments matched to a reference model" },
      { value: "25/25", label: "scripted attacks refused" },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "MCP", "Ed25519", "Claude API", "Google Cloud"],
  },
  codeforge: {
    no: "03",
    name: "Code Forge AI",
    category: "Repository intelligence",
    headline: ["Answers that cite", "the commit."],
    caption: "Tower height = file size · imports at commit 62d8979",
    metrics: [
      { value: "119", label: "backend tests" },
      { value: "22", label: "frontend tests" },
      { value: "RLS", label: "tenant isolation tested in CI" },
    ],
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "pgvector", "Gemini", "Groq"],
  },
  intervexa: {
    no: "04",
    name: "Intervexa",
    category: "Developer tooling",
    headline: ["Two PRs pass.", "Together they fail."],
    caption: "Each passes alone · merged: KeyError 'token'",
    metrics: [
      { value: "185", label: "backend tests" },
      { value: "14", label: "browser workflows" },
      { value: "100/100", label: "acceptance scenarios" },
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "React Three Fiber"],
  },
  vericore: {
    no: "05",
    name: "Vericore",
    category: "Document intelligence",
    headline: ["No passage,", "no answer."],
    caption: "Below the threshold, the model is never called",
    metrics: [
      { value: "56", label: "backend tests · 7 frontend" },
      { value: "0", label: "model calls when no passage qualifies" },
      { value: "3", label: "eval modes: answer · compare · refuse" },
    ],
    stack: ["Python", "FastAPI", "React", "ChromaDB", "Sentence Transformers", "Groq"],
  },
  truckrouting: {
    no: "06",
    name: "Weather-Aware Truck Routing",
    category: "Logistics · routing under forecast weather",
    headline: ["Three routes.", "The forecast at each ETA."],
    caption: "Checkpoint weather at the hour the truck is actually there",
    metrics: [
      { value: "73", label: "backend tests, strict TypeScript in CI" },
      { value: "99", label: "security checks · all 6 findings fixed" },
      { value: "49 h", label: "GPU forecast heatmap, one paint property" },
    ],
    stack: ["Python", "Django 6", "React 19", "TypeScript", "MapLibre", "Valhalla", "Open-Meteo"],
  },
  freight: {
    no: "07",
    name: "Freight Rate Prediction",
    category: "Machine learning · truckload pricing",
    headline: ["Priced within 5%,", "on months it never saw."],
    caption: "Walk-forward backtest · mean of four monthly folds",
    metrics: [
      { value: "94.0%", label: "of loads priced within 5%" },
      { value: "$96", label: "mean error, against $155 for a lane lookup" },
      { value: "4", label: "walk-forward folds, Jul–Oct" },
    ],
    stack: ["Python", "LightGBM", "XGBoost", "CatBoost", "pandas", "scikit-learn"],
  },
};

export const TOOLKIT = [
  { name: "AI engineering", items: ["AI agents", "MCP", "LLM apps", "RAG", "Embeddings", "Vector search", "Hybrid search", "Prompt engineering", "LLM evaluation", "Rubric design"] },
  { name: "Machine learning", items: ["scikit-learn", "LightGBM", "XGBoost", "CatBoost", "pandas", "Walk-forward validation"] },
  { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Kotlin"] },
  { name: "Frameworks", items: ["FastAPI", "Flask", "Django", "React", "Next.js", "Tailwind CSS", "Three.js / R3F", "Android · Room · WorkManager"] },
  { name: "Data & cloud", items: ["PostgreSQL", "pgvector", "SQLite", "SQLite FTS5", "ChromaDB", "Supabase", "Docker", "Google Cloud", "Cloudflare Workers"] },
  { name: "Quality & security", items: ["pytest", "Playwright", "GitHub Actions", "CI/CD", "OAuth", "JWT", "Row-level security"] },
  { name: "AI tools", items: ["Claude Code", "Cursor", "OpenAI Codex", "Claude API", "Gemini", "Groq"] },
];

export const BUTTONS = {
  portfolio: { label: "Portfolio", icon: "↗", primary: true },
  resume: { label: "Résumé", icon: "↓" },
  linkedin: { label: "LinkedIn", icon: "↗" },
  contact: { label: "Contact", icon: "→" },
};
