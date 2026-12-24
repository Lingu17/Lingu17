<!-- Every image is a Three.js scene rendered by tools/profile-3d (npm run render). Every number is a documented, passing result in the linked repository. -->

<a href="https://lingrajportfolio.netlify.app">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/hero-mobile.webp">
  <img src="assets/profile/hero-desktop.webp" width="100%" alt="Lingraj Malipatil, software engineer working on AI agents and LLM evaluation, Bengaluru. A 3D field of 1,191 cubes, one for each automated test documented across Ledgerline (687), Intervexa (199), Code Forge AI (141), Weather-Aware Truck Routing (73), Vericore (63) and MergeProof (28), with an orange test run rolling across it.">
</picture>
</a>

<p>
<a href="https://lingrajportfolio.netlify.app"><img src="assets/profile/button-portfolio.png" height="46" alt="Portfolio"></a>&nbsp;
<a href="https://lingrajportfolio.netlify.app/Lingraj_Malipatil_Resume_2026.pdf"><img src="assets/profile/button-resume.png" height="46" alt="Résumé (PDF)"></a>&nbsp;
<a href="https://www.linkedin.com/in/lingraj-malipatil-a2735a241/"><img src="assets/profile/button-linkedin.png" height="46" alt="LinkedIn"></a>&nbsp;
<a href="https://lingrajportfolio.netlify.app/#contact"><img src="assets/profile/button-contact.png" height="46" alt="Contact"></a>
</p>

I'm a backend and AI engineer in Bengaluru building LLM agents and proving they work: an agent rule set that blocks weakened tests and redacts secrets before a request leaves the machine, a payments agent that verifies a signed answer before any money moves, document Q&A that declines when no passage qualifies, and repository answers that cite the commit they came from. Most recently I designed evaluation tasks and scoring rubrics for AI model outputs at Handshake AI.

## Now

- **Devgraft** — open-source engineering rules for the AI coding agents you already use · Dec 2026 – present<br>
  38 always-on pillars and 19 slash commands, delivered over an MCP server and a local gateway; Python standard library only, [installable in one line](https://lingu17.github.io/Devgraft-/).
- **AI Model Evaluation Fellow · Handshake AI** — Project Octahedron · Oct – Nov 2026 · Remote<br>
  Wrote evaluation tasks and scoring rubrics that compare AI model responses against defined quality criteria; scored outputs for accuracy, instruction following and usefulness, with written reasoning behind every score.
- **Android AI Developer Intern · MindMatrix.io** — Feb – May 2026 · Bengaluru<br>
  Built [Shishu-Sneh](https://github.com/Lingu17/Shishu-Sneh), a Kotlin Android app for a baby's growth, vaccinations, feeding and milestones in English, Hindi and Kannada: offline records in Room, WorkManager reminders that survive a reboot, growth charts, PDF reports and Firebase login.
- **B.E. Information Science & Engineering · CMR Institute of Technology** — 2022 – 2026 · CGPA 8.01

## Selected work

<a href="https://github.com/Lingu17/Devgraft-">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/devgraft-mobile.webp">
  <img src="assets/profile/devgraft-desktop.webp" width="100%" alt="Devgraft: six files read, one file needed. A stack of six file slabs on the left, a glowing rule core in the middle and a single slab on the right, with the 38 always-on pillars standing behind; a request passes through the core and comes out smaller. 87.2% less context, 7,821 assertions passing, 38 pillars and 19 commands.">
</picture>
</a>

**[Install site](https://lingu17.github.io/Devgraft-/) · [Source](https://github.com/Lingu17/Devgraft-)** · MIT · zero runtime dependencies

A coding agent with no rules quietly weakens a test to make CI pass, re-reads whole files to answer one question, and retries the same failing command four times. Devgraft writes the senior-engineer instincts down as 38 always-on pillars and 19 slash commands, and serves them to the agent over an MCP server (13 tools), a local gateway on `localhost:20129`, or a six-line GitHub Action that starts in observe-only mode. The gateway injects the rules once, compresses repeated tool logs, redacts AWS, provider, GitHub and Slack keys, JWTs and connection strings before the request leaves the machine, and falls through to another provider on a rate limit. On the repository benchmark its local RAG index answered from 1 file instead of 6 — **87.2% fewer bytes into context**. The verification suite runs **7,821 assertions, all passing**, installs into 51 generated sandbox projects and reruns the installer ten times each to prove idempotency, on Ubuntu, macOS and Windows.

<sub>Python (standard library only) · MCP · SQLite FTS5 RAG · Cloudflare Workers · GitHub Actions · npm · Homebrew</sub>

<br>

<a href="https://github.com/Lingu17/ledgerline">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/ledgerline-mobile.webp">
  <img src="assets/profile/ledgerline-desktop.webp" width="100%" alt="Ledgerline: ask the payer's agent, verify before money moves. A signed answer travels from the payer's agent to Ledgerline's agent through three check rings; once all three pass, the plan changes from a refund to a credit. 651 backend tests and 36 browser tests in CI, 2,127 payments matched to a reference model, 25 of 25 scripted attacks refused with $0 moved.">
</picture>
</a>

**[Live demo](https://35-207-220-110.sslip.io) · [Video](https://youtu.be/FB-SYvdewfA) · [Source](https://github.com/Lingu17/ledgerline)** · Airwallex Agentic Banking Hackathon 2026

When a payment arrives that matches no invoice, Ledgerline's agent asks the payer's own agent, over MCP, what it was for. The Ed25519-signed answer is treated as a claim: it has to pass three checks — who signed it, that it is about this payment and still fresh, and that Ledgerline's own records agree — before the plan changes. Claude reads remittance emails and PDFs as advice only; every money decision comes from rules that a replay reproduces exactly, approvals need two people, and it runs on the Airwallex sandbox with test money only. Across 50 randomized companies and **2,127 payments, zero allocations disagreed** with an independent reference model, and **25 of 25 hostile attempts were refused with $0 moved**. **651 backend and 36 browser tests**, counted by the runners themselves, run on every push — including the whole backend on PostgreSQL 17.

<sub>Python · FastAPI · React · TypeScript · SQLite · PostgreSQL · MCP · Ed25519 · Claude API · Google Cloud</sub>

<br>

<a href="https://github.com/Lingu17/codeforage-ai">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/codeforge-mobile.webp">
  <img src="assets/profile/codeforge-desktop.webp" width="100%" alt="Code Forge AI: answers that cite the commit. The repository's 21 backend modules as towers whose heights follow their file sizes, with import arcs between them at commit 62d8979; main.py, scanner.py, rag.py and embedding.py are marked. 119 backend tests, 22 frontend tests, tenant isolation tested in CI.">
</picture>
</a>

**[Live demo](https://codeforage-ai.vercel.app) · [Source](https://github.com/Lingu17/codeforage-ai)**

Ask a question about a GitHub repository and follow the answer back to the exact file and line, at the commit that was scanned. Retrieval combines pgvector similarity and lexical search, fused by reciprocal rank and scoped to one repository; answers stream with citations; a persisted six-stage scan pipeline recovers interrupted scans, behind Supabase auth and row-level security. Reports without measurement evidence show an unavailable score rather than a reassuring one. **119 backend and 22 frontend tests passed** at the last documented verification.

<sub>Python · FastAPI · Next.js · PostgreSQL · pgvector · Gemini · Groq</sub>

<br>

<a href="https://github.com/Lingu17/intervexa">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/intervexa-mobile.webp">
  <img src="assets/profile/intervexa-desktop.webp" width="100%" alt="Intervexa: two PRs pass, together they fail. Two branches leave main, each passes its own tests, and where they merge a cube lights up with KeyError: 'token'. A faint codebase map sits behind. 185 backend tests, 14 browser workflows, 100 of 100 acceptance scenarios.">
</picture>
</a>

**[Live demo](https://intervexa-three.vercel.app) · [Source](https://github.com/Lingu17/intervexa)**

Two pull requests can each pass their own tests and still break each other. A read-only GitHub App indexes a branch at an exact commit, maps it in 3D (with a 2D view for reduced motion), and compares API contract changes across 2–10 open pull requests. Repository code never runs on the API host: verification goes to a separate Linux runner that needs a reviewed test and reports execution evidence back. **185 backend tests, 14 browser workflows and 100 of 100 named acceptance scenarios passed** — those scenarios exposed 11 real failures, since fixed. Static findings are advisory by design.

<sub>Python · FastAPI · Next.js · TypeScript · PostgreSQL · React Three Fiber · Argon2 · OAuth</sub>

<br>

<a href="https://github.com/Lingu17/Vericore---Evidence-First-Document-Intelligence">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/vericore-mobile.webp">
  <img src="assets/profile/vericore-desktop.webp" width="100%" alt="Vericore: no passage, no answer. Passages rise from a stack of PDF pages toward a relevance gate; those that qualify light up and attach to the lines of the answer they support, one below the threshold drops before any model call. 56 backend tests and 7 frontend tests, 0 model calls when no passage qualifies.">
</picture>
</a>

**[Live demo](https://vericore-evidence.onrender.com) · [Source](https://github.com/Lingu17/Vericore---Evidence-First-Document-Intelligence)**

Document Q&A where every claim links back to the page behind it. Hybrid retrieval over PDFs and text files scores candidates on cosine similarity plus lexical coverage, then feeds a relevance gate: when no passage qualifies, the API says the information isn't in the documents **without calling the model**. An evaluation lab tracks retrieval precision, citation coverage, unsupported rate, refusal correctness and latency across a fixed suite. **56 backend and 7 frontend tests passed** at the last run, including cross-account document and key isolation.

<sub>Python · FastAPI · React · ChromaDB · Sentence Transformers · ONNX · Groq</sub>

<br>

<a href="https://github.com/Lingu17/weather-aware-truck-routing">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/truckrouting-mobile.webp">
  <img src="assets/profile/truckrouting-desktop.webp" width="100%" alt="Weather-Aware Truck Routing: three routes, the forecast at each ETA. Three truck routes run between the same two points, checkpoint posts along them turning orange where the forecast is severe, a truck advancing on the recommended route, and a 49-hour forecast heatmap behind with one hour lit at a time. 73 backend tests, 99 security checks, all 6 findings fixed.">
</picture>
</a>

**[Source](https://github.com/Lingu17/weather-aware-truck-routing)**

A route planner that picks the safest way for a loaded truck. It compares three truck routes from Valhalla's truck costing, then checks the forecast at every checkpoint **for the hour the truck will actually be there** — ETAs come from per-maneuver speeds plus hours-of-service breaks. Routes are scored on rain, snow, wind, gusts and load rules, and one is recommended by fewest severe miles, then high miles, then average risk, then time. A 49-hour GPU heatmap scrubs by changing one paint property, so nothing is re-uploaded. **73 backend tests**, strict TypeScript, linting and dependency audits in CI; attack-tested with **99 checks, and the 6 issues found were fixed and covered by tests**. No API keys needed.

<sub>Python · Django 6 · React 19 · TypeScript · Vite · MapLibre · Valhalla · Open-Meteo</sub>

<br>

<a href="https://github.com/Lingu17/freight-rate-prediction">
<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/freight-mobile.webp">
  <img src="assets/profile/freight-desktop.webp" width="100%" alt="Freight Rate Prediction: priced within 5% on months it never saw. One cube per priced load between the two lines of the ±5% band, six of a hundred falling outside it, over four walk-forward fold blocks labelled July to October. 94.0% of loads within 5%, $96 mean error against $155 for a lane lookup.">
</picture>
</a>

**[Source](https://github.com/Lingu17/freight-rate-prediction) · [Walkthrough](https://www.loom.com/share/810daede448543f8bad8c7b415a8b2c9)**

Predicts the posted rate for a truckload from lane, distance, equipment, weight, date and market index — and is validated the way it will be used: trained on earlier months, tested on later ones. Over a walk-forward backtest (Jul–Oct 2025, mean of four monthly folds) the final decomposed LightGBM + XGBoost + CatBoost ensemble prices **94.0% of loads within 5%** at a **$96 mean absolute error, against $155 for a lane $/mile lookup**. The analysis also shows why one tempting feature was left out: it is reliable in some months and noise in the ones being predicted. An 11-command pricing toolkit gives instant quotes, batch quoting, offer checks, lane history, margin maths and a PSI drift check.

<sub>Python · LightGBM · XGBoost · CatBoost · pandas · scikit-learn</sub>

## Competitions

| Event | Entry | Result |
| --- | --- | --- |
| Airwallex Agentic Banking Hackathon 2026 · HackerEarth | [Ledgerline](https://github.com/Lingu17/ledgerline) | All 2,127 synthetic payments matched an independent reference model; 25/25 scripted attacks refused, $0 moved |
| OmniRush Agentic Buildathon 2026 · Unstop | [MergeProof](https://github.com/Lingu17/MergeProof) | Confirms a bug only when two changes pass alone and fail together, with a reproducible evidence bundle |
| RSNA Knee MRI 2026 · Kaggle | Team of three | Final team score 0.939 macro ROC-AUC (winner 0.960) |
| Financial Stress Prediction 2026 · Zindi | Calibrated ensemble | Public score 0.7423 (top 0.7445) |

## More on GitHub

- **[MergeProof](https://github.com/Lingu17/MergeProof)** — runs your test command on branch A, branch B and the merge, each in its own temporary clone at an exact commit, and only calls a bug confirmed when A and B pass and the combination fails with a real assertion. 28 tests; rebuilt on Ubuntu with `--network none`. Python standard library only.
- **[Opptra Discount Engine](https://github.com/Lingu17/discount-engine-assignment)** — checkout pricing engine for an FDE intern assignment: best offer per item, a cart-level offer on top, and every price explained in plain language. 27 tests. React · Vite · Claude API · pdf.js · [Live](https://discount-engine-assignment-wine.vercel.app)
- **[Standards research QA pilot](https://github.com/Lingu17/standards-research-eval-pilot)** — a complete small evaluation workflow: three research questions each paired with a prompt-injection variant, answer keys checked against primary RFC sources, frozen inputs, deterministic scoring and a CI gate. All three services answered 6/6, so the tasks were rejected as calibration-only. Python
- **[Base360 dashboard fixes](https://github.com/Lingu17/New_devs_App/commit/edbe40d)** — multi-tenant revenue bugs: a cache leak, a timezone error and rounding. Python · SQLAlchemy · PostgreSQL
- **[Nexvio](https://github.com/Lingu17/nexvio)** — interview practice that measures delivery, not just words: speech, expression and posture analysis in separate Flask services, behind Supabase auth, with PDF reports. React Router 7 · TypeScript · MediaPipe · [Live](https://nexvio-snowy.vercel.app)
- **[Sales Analytics](https://github.com/Lingu17/Sales-Analytics)** — three years of sales in one dashboard with trends, forecasts and plain-language insights; runs live on Convex or instantly in demo mode. React 19 · TypeScript · Recharts · [Live](https://admired-meadowlark-784.convex.app)
- **[Smart Trip Planner](https://github.com/Lingu17/tourist-system)** — multi-agent travel planning from a plain-language request: map, 7-day forecast, tips and places, on open data with no API keys. Flask · OpenStreetMap · Open-Meteo · [Live](https://tourist-system.onrender.com)
- **[Smart Resume AI](https://github.com/Lingu17/Smart-Resume-AI)** — résumé analysis with skill-gap detection and improvement suggestions. Flask · Groq · [Live](https://smart-resume-ai-1-vr5g.onrender.com/)
- **[EchoVault AI](https://github.com/Lingu17/ai-chat-app-saved-history)** — chat with saved history. React · Vite · serverless · [Live](https://ai-chat-app-saved-history.vercel.app/)
- **[Revanasiddeshwar Toor Dal Industries](https://msrdi.netlify.app)** — client website with a bulk-quote form. Next.js · Tailwind CSS · Framer Motion
- **[Crop recommendation](https://github.com/Lingu17/Crop-recommendation-using-machine-learing)** and **[emotion detection](https://github.com/Lingu17/Emotion-detiction-using-Text)** — classical ML and NLP. scikit-learn · pandas
- **[Budget Tracker](https://github.com/Lingu17/Buget-tracker-app)** — income and expense tracker in vanilla JavaScript.

## Toolkit

<picture>
  <source media="(max-width: 700px)" srcset="assets/profile/toolkit-mobile.png">
  <img src="assets/profile/toolkit-desktop.png" width="100%" alt="Toolkit. AI engineering: AI agents, MCP, LLM apps, RAG, embeddings, vector search, hybrid search, prompt engineering, LLM evaluation, rubric design. Machine learning: scikit-learn, LightGBM, XGBoost, CatBoost, pandas, walk-forward validation. Languages: Python, TypeScript, JavaScript, SQL, Kotlin. Frameworks: FastAPI, Flask, Django, React, Next.js, Tailwind CSS, Three.js / React Three Fiber, Android with Room and WorkManager. Data and cloud: PostgreSQL, pgvector, SQLite, SQLite FTS5, ChromaDB, Supabase, Docker, Google Cloud, Cloudflare Workers. Quality and security: pytest, Playwright, GitHub Actions, CI/CD, OAuth, JWT, row-level security. AI tools: Claude Code, Cursor, OpenAI Codex, Claude API, Gemini, Groq.">
</picture>

## How I work

- **An answer is a claim.** An agent's reply, a retrieved passage or a model's output gets checked before anything acts on it.
- **Cite or decline.** Answers point to the file and line, the page, or the signed message they came from — or say plainly that nothing qualified.
- **Pin the revision.** Results record the commit they were computed against, so they can be checked later.
- **Say what wasn't measured.** Every README lists the limits beside the results: what is tested on a simulator, what no outside party has run yet, what has no coverage number.
- **Count the tests.** 1,191 automated tests are documented across Ledgerline (687), Intervexa (199), Code Forge AI (141), Weather-Aware Truck Routing (73), Vericore (63) and MergeProof (28), plus 7,821 passing assertions in Devgraft's verification suite.

## Contact

Building with LLM agents, retrieval or evaluation? The [contact form on my portfolio](https://lingrajportfolio.netlify.app/#contact) or [LinkedIn](https://www.linkedin.com/in/lingraj-malipatil-a2735a241/) reaches me.

<sub>The images on this page are Three.js scenes rendered by [`tools/profile-3d`](tools/profile-3d). Test counts are the documented, passing results in each project's README.</sub>
