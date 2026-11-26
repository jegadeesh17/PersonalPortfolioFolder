import React, { useState } from 'react';
import './Projects.css';

const projectsData = [
  // Ordered by fit for the target roles: AI agents and evals first, then ML and optimization, then analytics.
  {
    id: 'toolkit-research',
    title: "Toolkit Buildability Research — Evidence-Grounded Research Agent",
    featured: true,
    category: "AI & Agents",
    tagline: "Tool-Using Research Agent · Quote Grounding, Verification Loop & Reference-Labelled Eval",
    description: "Built a tool-using agent that assesses how buildable 100 SaaS apps are as AI-agent toolkits, recording how an agent would authenticate, what API exists and what blocks it, with a verbatim quote behind every answer. A verification pass (second model from a different family, a judge on disputed fields, capped re-research) was scored against blind reference labels for 20 apps.",
    bullets: [
      "Single chokepoints for LLM and tool calls (allow-listed Composio search/fetch), schema-bound extraction with up to 2 repair calls, deterministic verbatim-quote grounding, and a USD budget cap with a per-call JSONL run log",
      "Verification pass on a 20-app, 140-field reference set: field accuracy 0.743 to 0.779, verdict accuracy 14/20 to 17/20; quote grounding across all 100 apps 91.5% to 99.4%; the auth-method field regressed (0.55 to 0.40) and is reported as such",
      "All runs to date (pilot, both passes, judge, re-research): 567 LLM calls and 1,220 tool calls for $4.38; reference labels came from an independent agent and were hand spot-checked 10/10; 258 automated pytest tests"
    ],
    tags: ["Tool-Using Agent", "LLM Evaluation", "Quote Grounding", "Verification Loop", "Pydantic", "OpenRouter", "Composio"],
    metrics: [
      { label: "Verdict Accuracy (pass 1 to 2)", value: "14/20 → 17/20" },
      { label: "Quote Grounding", value: "91.5% → 99.4%" },
      { label: "Total Spend (all runs)", value: "$4.38" },
      { label: "Pytest Suite", value: "258 Collected" }
    ],
    image: "/projects/toolkit-research.png",
    fallbackIcon: "🔎",
    github: "https://github.com/jegadeesh17/ToolkitBuildabilityResearch",
    live: "https://jegadeesh17.github.io/ToolkitBuildabilityResearch/",
    status: "Live report on GitHub Pages",
    architecture: {
      overview: "Two-pass research agent: pass 1 searches, fetches and extracts per app with quote grounding; pass 2 re-checks answers with a second model, a judge on disputed fields and capped re-research, then scores agreement with blind reference labels.",
      pipeline: ["App List (100 apps, 10 categories)", "Search + Fetch (allow-listed tools)", "Schema-Bound Extraction + Repair", "Quote Grounding Check", "Pass 2: Second Model + Judge + Re-research", "Scoring vs Reference Labels", "Static Report Page"],
      dataset: "100 SaaS apps across 10 categories; 20-app sample (140 fields) labelled blind by an independent agent and spot-checked by a person."
    }
  },
  {
    id: 'proveitreachable',
    title: "ProveItReachable — CVE Reachability Agent",
    featured: true,
    category: "AI & Agents",
    tagline: "Nebius × NVIDIA Hackathon Entry · Sandboxed Call-Path Proofs, Abstention & Labelled Eval",
    description: "Decides whether a known vulnerability in a Python repository's pinned dependencies is actually reachable from that repository's code. It pulls advisories from OSV.dev, researches the vulnerable symbol, builds an AST call graph inside a network-disabled sandbox, lets NVIDIA Nemotron trace call paths with tool calls, and answers \"uncertain\" when the evidence is incomplete.",
    bullets: [
      "Deterministic verdict gate: \"likely reachable\" needs a call path whose every step is in the AST index and was actually seen by the agent's tools; otherwise the finding is \"no reachable path detected\" or \"uncertain\". A generated harness can prove reachability at runtime inside the sandbox",
      "Labelled eval of 30 cases (mostly synthetic fixtures plus 3 real pinned repos): precision 0.91 (10 of 11), recall 0.67 (10 of 15), 23% abstention; 4 cases errored and are reported",
      "On the three demo repos, 66 scanner alerts narrowed to 4 likely-reachable findings, 2 of them proven in the sandbox",
      "Cloud Run deployment with a billing kill switch, rate limits and a 6-hourly keepalive check; CI with ruff and pytest; 2,333 pytest tests collected"
    ],
    tags: ["Tool-Calling Agent", "LLM Evaluation", "Sandboxed Execution", "NVIDIA Nemotron", "FastAPI", "LangSmith", "Supply-Chain Security"],
    metrics: [
      { label: "Likely-Reachable Precision", value: "0.91" },
      { label: "Recall (10 of 15)", value: "0.67" },
      { label: "Abstention (uncertain)", value: "23%" },
      { label: "Pytest Suite", value: "2,333 Collected" }
    ],
    image: "/projects/proveitreachable.png",
    fallbackIcon: "🛡️",
    github: "https://github.com/jegadeesh17/ProveItReachable",
    live: "https://proveitreachable-ynjbf5demq-uc.a.run.app",
    status: "Live on GCP Cloud Run",
    architecture: {
      overview: "Given a public repository URL, the service resolves pinned dependencies, finds advisories, locates the vulnerable symbol, and lets a tool-calling model navigate a sandbox-built call graph; a deterministic gate decides the verdict and the report carries the call path and a trace link.",
      pipeline: ["Repo URL + Pinned Dependencies", "OSV.dev Advisories", "Vulnerable Symbol Research (Tavily)", "AST Call Graph in Network-Disabled Sandbox", "Nemotron Tool-Calling over the Graph", "Deterministic Verdict Gate", "Runtime Proof Harness in Sandbox", "Report + LangSmith Trace"],
      dataset: "30 labelled cases: 23 synthetic fixture repos and 3 real pinned GitHub repos; three pre-recorded demo replays."
    }
  },
  {
    id: 'financial-copilot',
    title: "Financial Intelligence Copilot",
    featured: true,
    category: "AI & Agents",
    tagline: "Hybrid RAG · Regulatory & Financial Filings Retrieval with Measured Answer Quality",
    description: "Architected a hybrid RAG system over 12 BFSI PDFs (RBI, SEBI and IRDAI documents, five annual reports, an exam workbook), fusing dense MiniLM embeddings (ChromaDB) with BM25 via Reciprocal Rank Fusion (RRF). Measured retrieval offline (MRR 0.678 dense, 0.703 hybrid on 10 labelled questions) and answer quality with RAGAS (faithfulness 0.744 to 0.788), including the trade-off that hybrid lowered context precision.",
    bullets: [
      "Chunked 12,075 segments with paragraph-aware splitting (800-char / 100-char overlap) and fused dense and BM25 rankings with RRF (k = 60)",
      "Built retrieval and RAGAS evaluation harnesses (10 labelled questions, separate judge model): MRR 0.678 to 0.703, faithfulness 0.744 to 0.788, response relevancy 0.509 to 0.541, context precision 0.470 to 0.287 (dense to hybrid)",
      "Exposed a FastAPI service with a model fallback chain, a low-confidence flag and page-level citations; 82 automated pytest tests (4 live-network integration tests excluded) with CI"
    ],
    tags: ["Hybrid RAG", "BM25", "ChromaDB", "RAGAS", "FastAPI", "Docker", "PyMuPDF"],
    metrics: [
      { label: "Retrieval MRR (hybrid)", value: "0.703" },
      { label: "RAGAS Faithfulness (n=10)", value: "0.788" },
      { label: "Pytest Suite", value: "82 Passed" }
    ],
    image: "/projects/financial-copilot.png",
    fallbackIcon: "📊",
    github: "https://github.com/jegadeesh17/FinancialIntelligenceCopilot",
    live: "https://financial-copilot-api-242711953247.asia-south1.run.app/app",
    docs: "https://financial-copilot-api-242711953247.asia-south1.run.app/docs",
    status: "Live on GCP Cloud Run",
    architecture: {
      overview: "Multi-document PDF ingestion pipeline extracting page-level metadata, generating dense vector embeddings via all-MiniLM-L6-v2 + BM25 sparse index, and providing auditable answers with exact page citations and confidence scoring.",
      pipeline: ["PDF Ingestion (PyMuPDF)", "Paragraph-aware Chunking", "Hybrid BM25 + Dense Retrieval", "ChromaDB Vector Store", "Model Fallback Chain (OpenRouter)", "Streamlit UI + FastAPI REST API"],
      dataset: "12 PDFs: five annual reports (HDFC Bank, ICICI Bank, Reliance, Tata Consumer, TCS), four RBI/SEBI regulatory documents, two IRDAI circulars and the NISM Series XV workbook."
    }
  },
  {
    id: 'customer-support-analytics',
    title: "Autonomous Customer Support Analytics & Agentic Triage Engine",
    featured: true,
    category: "ML & Optimization",
    tagline: "Multi-Task Classification & Agentic Escalation Triage Engine",
    description: "Built a two-tier triage system over ~200K support tickets: Tier 1 scikit-learn models (82.1% priority accuracy, R² = 0.7343 resolution-time regression) handled 69.7% of a 1,000-ticket benchmark without escalation. Tier 2 LLM escalation activates only for low confidence (< 0.67), predicted resolution above 185 h, or a high-risk Enterprise segment, using a Groq, OpenRouter, OpenAI provider chain with a deterministic heuristic fallback.",
    bullets: [
      "Multi-task ML pipelines predicting priority (82.1% accuracy) and resolution time (R² = 0.7343); local median inference about 18 ms for classification and 17 ms for regression",
      "Two-tier triage with Pydantic-validated JSON from the LLM tier, provider fallback chain and a heuristic fallback on any error; Tier 1 handled 69.7% of 1,000 benchmark tickets",
      "FastAPI service on Cloud Run with POST /predict_* and POST /triage_agent; 61 automated pytest tests with CI"
    ],
    tags: ["Agentic Triage", "FastAPI", "scikit-learn", "Pydantic", "Docker", "pytest", "Multi-Task ML"],
    metrics: [
      { label: "Priority Accuracy", value: "82.1%" },
      { label: "Resolution Reg.", value: "R² = 0.7343" },
      { label: "Tier 1 Handled (1,000 tickets)", value: "69.7%" },
      { label: "Pytest Suite", value: "61 Collected" }
    ],
    image: "/projects/support-analytics.png",
    fallbackIcon: "🎧",
    github: "https://github.com/jegadeesh17/customer-support-ticket-analytics",
    live: "https://support-ops-api-242711953247.asia-south1.run.app/app",
    docs: "https://support-ops-api-242711953247.asia-south1.run.app/docs",
    status: "Live on GCP Cloud Run",
    architecture: {
      overview: "Autonomous customer support platform combining multi-task machine learning inference with an agentic escalation tier and deterministic JSON contracts.",
      pipeline: ["Ticket Ingestion", "Text Preprocessing & TF-IDF", "Multi-Task ML Inference", "Agentic Escalation Router", "Pydantic Schema Validation", "FastAPI REST API"],
      dataset: "Customer support ticket interactions annotated with priority, sentiment, resolution time, and satisfaction."
    }
  },
  {
    id: 'sahidana',
    title: "SahiDana — Dairy Ration Optimizer for Field Paravets",
    featured: false,
    category: "ML & Optimization",
    tagline: "Top 10 Finalist, Hack4Pashudhan 2026 · Two-Stage Linear Programming, Offline PWA & Number-Verified LLM Explanations",
    description: "Top 10 finalist at Hack4Pashudhan (ImpactHackathon 2026). I led the build of this team entry through the in-person finale in Jaipur. An offline-first PWA for field paravets and dairy extension workers in Jaipur district that computes a least-cost ration with an in-browser two-stage linear program over a curated library of 31 regional feeds.",
    bullets: [
      "LLM explanations pass a number verifier: a number that cannot be traced to the inputs, the cited feed and breed tables or the solver output triggers one regeneration, then a fixed template, so an unverified number is never shown as verified",
      "Benchmark of 18 animals in the browser solver: 14 optimal, 2 below maintenance and 2 infeasible flagged, constraints satisfied in all solved cases, 0 unverified numbers passed",
      "A Python test suite (32 checks) compares the browser solver with SciPy HiGHS on the benchmark animals; Vitest unit and Playwright end-to-end suites; English, Hindi and Hinglish UI"
    ],
    tags: ["Linear Programming", "Offline PWA", "LLM Number Verification", "TypeScript", "React", "SciPy HiGHS", "Vitest", "Playwright"],
    metrics: [
      { label: "Hack4Pashudhan 2026", value: "Top 10" },
      { label: "Benchmark Animals", value: "18" },
      { label: "Regional Feeds", value: "31" }
    ],
    image: null,
    fallbackIcon: "🐄",
    github: "https://github.com/jegadeesh17/ProjectSahiDana",
    live: "https://sahidana.vercel.app",
    status: "Top 10 Finalist",
    architecture: {
      overview: "The paravet enters an animal and the feeds on hand; a two-stage linear program in the browser finds the least-cost ration that meets the animal's requirements, and an optional LLM explanation is shown only after every number in it is traced to a source.",
      pipeline: ["Animal + Feed Input (en / hi / Hinglish)", "Cited Feed Library + Breed Table", "Two-Stage LP Solver (in browser)", "Result Card with Cost and Nutrient Coverage", "LLM Explanation via Serverless Proxy", "Number Verifier → Regenerate or Fixed Template"],
      dataset: "31 regional feeds and 16 breeds with cited sources; 18 benchmark animals for solver checks."
    }
  },
  {
    id: 'goalos',
    title: "GoalOS — Personal AI Executive Life Operating System",
    featured: false,
    category: "AI & Agents",
    tagline: "Local-First Coaching App · Rule-Based Coordinator, Hybrid Memory & Fallbacks",
    description: "Built a local-first AI coaching app (React 18, FastAPI, SQLite FTS5, ChromaDB) with rule-based intent classification that pre-fetches matching data, plus a registry of 8 tools across 4 domain namespaces exercised by a direct-invocation benchmark, prompts grounded in retrieved user data, a persisted session blackboard and a 5-factor memory retrieval engine. Falls back to a deterministic rule engine, with a recorded reason, when offline, rate-limited or without user consent.",
    bullets: [
      "5-factor memory retrieval: SQLite FTS5 lexical search, ChromaDB cosine similarity, recency half-life decay, importance weighting and access frequency",
      "Coordinator classifies intent by keyword rules and pre-fetches matching data for one model call; a 9/9 direct-invocation benchmark covers the 8 registered tools plus a rejected unregistered-tool case (it does not measure LLM tool selection)",
      "Per-call telemetry, consent gating and CI (ruff, mypy, pytest, Docker build); 280 automated pytest tests"
    ],
    tags: ["Agent Runtime", "Tool Registry", "SQLite FTS5", "FastAPI", "React 18", "ChromaDB", "Docker"],
    metrics: [
      { label: "Tool Benchmark (direct invocation)", value: "9/9" },
      { label: "Memory Retrieval", value: "5-Factor Composite" },
      { label: "Pytest Suite", value: "280 Collected" }
    ],
    image: "/projects/goalos.png",
    fallbackIcon: "🧠",
    github: "https://github.com/jegadeesh17/GoalOS",
    live: "https://goalos-api-242711953247.asia-south1.run.app/app",
    docs: "https://goalos-api-242711953247.asia-south1.run.app/docs",
    status: "Live on GCP Cloud Run",
    architecture: {
      overview: "Local-first agent runtime integrating cognitive long-term memory, SQLite FTS5 lexical indexing, and single-call LLM coaching over pre-fetched context.",
      pipeline: ["React 18 + Vite UI", "FastAPI Service Gateway", "5-Factor Cognitive Memory Engine", "SQLite FTS5 + ChromaDB", "Rule-Based Coordinator + Tool Registry", "Telemetry & Analytics"],
      dataset: "Structured multi-horizon personal goal hierarchy and journal vector database."
    }
  },
  {
    id: 'software-engineering-agents',
    title: "SEA — Software Engineering Agents (Claude Code Plugin)",
    featured: false,
    category: "AI & Agents",
    tagline: "Open-Source Multi-Agent Team · Claude Code Plugin v1.0.0 & Google Antigravity",
    description: "Open-source (MIT) AI software-engineering team built from native sub-agents: an orchestrator that interviews the user and waits for approval, then delegates to product, architecture, planning, development, QA, review, security and platform specialists. Each failure mode of coding agents has a specific guard, and it runs on the Claude Code or Antigravity subscription the user already has, with no API keys.",
    bullets: [
      "12 roles (an orchestrator and 11 specialists) with least-privilege tools (planners have no shell; reviewers have no Write or Edit tool, only Bash for running tests); read-only adversarial and security reviewers return APPROVED or REJECTED, the security reviewer checking both the architecture and each milestone",
      "Approval gate before any build, bounded retries (3), and a task counts as done only when the orchestrator re-runs the recorded test command and sees exit code 0; the user tests and accepts every milestone before it counts as done",
      "Specialists register by workflow slot (design review, task owner, milestone review), so a new role is one prompt and one registry entry with no change to the orchestrator's workflow",
      "Existing-project mode: a codebase analyst maps the stack, conventions and a baseline test run first, work happens on its own branch, and reviewers check for regressions against the starting commit",
      "Released as Claude Code plugin v1.0.0 (install with /plugin marketplace add, then /sea:orchestrate); the same roles install as Antigravity agents",
      "Built-in UI craft standard with a refuse list of AI-looking patterns, plus screenshot review at desktop and mobile widths; file-based hand-off through living documents in docs/ so any agent or person can resume; installer plus CI drift check on Linux and Windows"
    ],
    tags: ["Multi-Agent", "Claude Code", "Guardrails", "Security Review", "Python", "CI", "MIT License"],
    metrics: [
      { label: "Agent Roles", value: "12" },
      { label: "Retry Bound", value: "3 per task" },
      { label: "Release", value: "Plugin v1.0.0" }
    ],
    image: "/projects/software-engineering-agents.png",
    fallbackIcon: "🤖",
    github: "https://github.com/jegadeesh17/SoftwareEngineeringAgents",
    live: null,
    status: "Open Source · Claude Code Plugin",
    architecture: {
      overview: "Agent definitions generated from one role file into Claude Code and Antigravity formats; an orchestrator is the only agent that talks to the user and verifies every result itself.",
      pipeline: ["Interview + Scope Approval Gate", "Spec (product-analyst)", "Architecture + Decisions", "Security Design Review", "Task Plan (M1 to M3)", "Developer + QA per task", "Orchestrator re-runs tests", "Adversarial + Security Review per milestone"],
      dataset: "No dataset: the work product is the agent configuration, the installer and the generated agent files."
    }
  },
  {
    id: 'blissclub-ops',
    title: "Last-Mile Operations Analysis — E-commerce Logistics Case Study",
    featured: false,
    category: "Analytics & Product",
    tagline: "Take-Home Case Study · Rate-Card Cost Model, SLA Funnel & Executive Memo",
    description: "Analysed 92,707 January 2026 e-commerce shipments for an operations team: delivery health, cost-to-serve against the courier rate card, returns by payment mode and first-mile handover delays, with a what-if reallocation simulator, a live dashboard and an executive memo.",
    bullets: [
      "94.94% gross delivery (88,013 delivered, 4,631 returned to origin, 21 lost), with one courier carrying 62.4% of volume, a single point of failure",
      "Rate-card cost model: a modelled ₹5,95,193 a month overpayment on one aggregator; moving that volume to cheaper aggregators models ₹71.4 lakh a year in savings",
      "Cash-on-delivery delivers at 87.65% against 99.16% for prepaid and makes up 89.9% of returns; 55.1% of parcels wait past the 12-hour handover SLA",
      "Python cost and metrics engines with pytest checks; static Chart.js dashboard on GitHub Pages"
    ],
    tags: ["Operations Analytics", "Cost Modelling", "SLA Funnel", "pandas", "pytest", "Chart.js", "Executive Memo"],
    metrics: [
      { label: "Shipments Analysed", value: "92,707" },
      { label: "Gross Delivery", value: "94.94%" },
      { label: "Modelled Savings / Year", value: "₹71.4 L" }
    ],
    image: null,
    fallbackIcon: "🚚",
    github: "https://github.com/jegadeesh17/BlissClubTask",
    live: "https://jegadeesh17.github.io/BlissClubTask/",
    status: "Live dashboard on GitHub Pages",
    architecture: {
      overview: "A pandas pipeline cleans the shipment export, prices every shipment against the rate card, computes delivery, return and SLA metrics, and feeds a static dashboard and a one-page executive memo.",
      pipeline: ["Shipment Export (Excel)", "Cleaning + Parquet Cache", "Rate-Card Cost Engine", "Delivery, RTO and SLA Metrics", "Reallocation What-If Simulator", "Static Dashboard + Executive Memo"],
      dataset: "92,707 January 2026 shipments from the assignment workbook, with courier, aggregator, zone, payment mode and handover timestamps."
    }
  },
  {
    id: 'vahan-funnel',
    title: "Lead Conversion Funnel Analysis — Tele-Calling Product Case Study",
    featured: false,
    category: "Analytics & Product",
    tagline: "Case Study · Funnel Ranking by First Trip, SQL Rollups & Leak-Free Lead Scoring",
    description: "Product analytics case study for a recruitment platform that tele-calls driver and delivery-rider leads: mapped the funnel for 18,198 leads across 16 sources, ranked cohorts by first-trip conversion instead of intermediate rates, and built a lead-scoring model on call-stage signals.",
    bullets: [
      "Funnel: 65.8% attempted, 30.5% connected, 1.9% interested, 0.30% reached first trip; the sharpest drop is from connected to interested, so that is where product effort should go",
      "Ranked cohorts by first-trip conversion with SQL rollups, excluding cohorts under 50 leads; one cohort had a 15.9% interest rate but only 0.47% first-trip conversion",
      "Lead-scoring model (ROC-AUC 0.743 on a test set with 11 conversions) with outcome-leaking onboarding columns excluded; Streamlit dashboard and 17 automated tests"
    ],
    tags: ["Funnel Analysis", "PostgreSQL", "SQL", "scikit-learn", "Streamlit", "pytest", "Class Imbalance"],
    metrics: [
      { label: "Leads Analysed", value: "18,198" },
      { label: "First-Trip Conversion", value: "0.30%" },
      { label: "Lead Score ROC-AUC", value: "0.743" },
      { label: "Pytest Suite", value: "17 Tests" }
    ],
    image: null,
    fallbackIcon: "📞",
    github: "https://github.com/jegadeesh17/VahanCaseStudy",
    live: null,
    status: "Source on GitHub",
    architecture: {
      overview: "Cohort ranking by the business outcome (first trip), a PostgreSQL rollup at the upload-date and lead-source grain, and a lead-scoring model limited to signals available early in the funnel.",
      pipeline: ["Lead Export (18,198 rows)", "PostgreSQL Aggregation", "Cohort Ranking by First-Trip Rate", "Leakage Control (drop late-funnel columns)", "Model Comparison + GridSearchCV", "Streamlit Dashboard"],
      dataset: "18,198 candidate leads across 16 lead sources and 11 upload dates; 54 first-trip conversions (about 0.30%)."
    }
  }
];


const categories = [
  "All Projects",
  "Featured (Resume)",
  "AI & Agents",
  "ML & Optimization",
  "Analytics & Product",
];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [activeModal, setActiveModal] = useState(null);

  const filteredProjects = projectsData.filter(project => {
    if (selectedCategory === "All Projects") return true;
    if (selectedCategory === "Featured (Resume)") return project.featured;
    return project.category === selectedCategory;
  });

  const openModal = (project) => {
    setActiveModal(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="projects container" id="projects">
      <div className="section-header">
        <div className="section-badge">Engineering Portfolio</div>
        <h2>Production AI & ML Deployments</h2>
        <p>End-to-end systems spanning agents, RAG, evaluation, machine learning, and product analytics.</p>
      </div>

      {/* Category Filter Tabs */}
      <div className="filter-tabs" role="tablist" aria-label="Project categories">
        {categories.map((cat) => {
          const count = projectsData.filter(p => {
            if (cat === "All Projects") return true;
            if (cat === "Featured (Resume)") return p.featured;
            return p.category === cat;
          }).length;

          return (
            <button
              key={cat}
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`filter-tab ${selectedCategory === cat ? 'filter-tab--active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
              <span className="tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div
            className={`project-card card ${project.featured ? 'project-card--featured' : ''}`}
            key={project.id}
          >
            {/* Visual Header / Preview */}
            <div className="project-image-wrapper">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title + ' preview'}
                  className="project-image"
                  loading="lazy"
                />
              ) : (
                <div className="project-placeholder-banner">
                  <div className="placeholder-pattern"></div>
                  <span className="placeholder-icon">{project.fallbackIcon}</span>
                  <span className="placeholder-category">{project.category}</span>
                </div>
              )}

              {/* Status Badge */}
              <span className={`project-status ${project.status.includes('Live') ? 'status--live' : ''}`}>
                {project.status.includes('Live') && <span className="status-dot"></span>}
                {project.status}
              </span>

              {project.featured && (
                <span className="featured-ribbon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  Resume Highlight
                </span>
              )}
            </div>

            {/* Card Body */}
            <div className="project-body">
              <div className="project-category-label">{project.category}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p className="project-desc">{project.description}</p>

              {/* Metrics Pill Grid */}
              {project.metrics && (
                <div className="project-metrics">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="metric-pill">
                      <span className="metric-val">{m.value}</span>
                      <span className="metric-lbl">{m.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tags */}
              <div className="project-tags">
                {project.tags.slice(0, 5).map((tag, i) => (
                  <span key={i} className="project-tag">{tag}</span>
                ))}
                {project.tags.length > 5 && (
                  <span className="project-tag tag-more">+{project.tags.length - 5}</span>
                )}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="project-footer">
              <div className="action-buttons">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link primary-link"
                    title="Open Live Deployed Application"
                  >
                    Live Demo
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link ghost-link"
                    title="View Source Code on GitHub"
                  >
                    GitHub
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </a>
                )}
                {project.docs && (
                  <a
                    href={project.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link ghost-link"
                    title="Interactive Swagger API Documentation"
                  >
                    API Docs
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </a>
                )}
                <button
                  type="button"
                  className="project-link info-link"
                  onClick={() => openModal(project)}
                  title="View Technical Details & Architecture"
                >
                  Architecture
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Technical Architecture Modal */}
      {activeModal && (
        <div className="modal-overlay" onClick={closeModal} role="dialog" aria-modal="true">
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-category">{activeModal.category}</span>
                <h2>{activeModal.title}</h2>
                <p className="modal-tagline">{activeModal.tagline}</p>
              </div>
              <button className="modal-close" onClick={closeModal} aria-label="Close dialog">✕</button>
            </div>

            <div className="modal-body">
              {/* Summary */}
              <div className="modal-section">
                <h4>System Architecture Overview</h4>
                <p>{activeModal.architecture?.overview || activeModal.description}</p>
              </div>

              {/* Key Resume Highlights */}
              <div className="modal-section">
                <h4>Key Technical Achievements</h4>
                <ul className="modal-bullets">
                  {activeModal.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              {/* Pipeline Flow */}
              {activeModal.architecture?.pipeline && (
                <div className="modal-section">
                  <h4>End-to-End Execution Pipeline</h4>
                  <div className="pipeline-flow">
                    {activeModal.architecture.pipeline.map((step, idx) => (
                      <div key={idx} className="pipeline-step">
                        <span className="step-num">{idx + 1}</span>
                        <span className="step-text">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dataset & Tools */}
              {activeModal.architecture?.dataset && (
                <div className="modal-section">
                  <h4>Data Engineering & Sources</h4>
                  <p className="dataset-text">{activeModal.architecture.dataset}</p>
                </div>
              )}

              {/* Tech Stack Chips */}
              <div className="modal-section">
                <h4>Technologies & Frameworks</h4>
                <div className="modal-tags">
                  {activeModal.tags.map((t, idx) => (
                    <span key={idx} className="project-tag modal-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              {activeModal.live && (
                <a href={activeModal.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Open Live Deployed Application →
                </a>
              )}
              {activeModal.docs && (
                <a href={activeModal.docs} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Interactive Swagger API Docs
                </a>
              )}
              {activeModal.github && (
                <a href={activeModal.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Explore GitHub Repository
                </a>
              )}
              <button className="btn btn-ghost" onClick={closeModal}>Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
