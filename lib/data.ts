export type ProjectCategory =
  | "AI & Agents"
  | "Products"
  | "Growth"
  | "Finance"
  | "Creative"
  | "Research";

export type ProjectStatus =
  | "Live"
  | "Private"
  | "Open source"
  | "Prototype"
  | "Research"
  | "Delivered";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "repo" | "live" | "docs" | "game";
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  status: ProjectStatus;
  tech: string[];
  links?: ProjectLink[];
  highlights?: string[];
  metric?: { value: string; label: string };
  glyph?:
    | "network"
    | "layers"
    | "wave"
    | "orbit"
    | "grid"
    | "relay"
    | "candles"
    | "book"
    | "bars"
    | "pulse"
    | "rings"
    | "chart"
    | "map"
    | "cosmos"
    | "nodes"
    | "target"
    | "doc"
    | "cards"
    | "radar";
};

export const projects: Project[] = [
  {
    slug: "openoutreach",
    name: "Outreach",
    tagline: "A multi-channel B2B outreach engine that finds its own leads.",
    description:
      "B2B lead generation. Describe the product and the market. Outreach discovers leads, learns your ideal customer profile with a Gaussian-process model, qualifies each one with an LLM, and runs multi-turn follow-ups across LinkedIn, WhatsApp and email. No contact list required. It runs in the cloud or from a desktop app on your own IP, with multi-tenant billing and channel-aware sequences.",
    category: "AI & Agents",
    year: "2025 to now",
    status: "Live",
    tech: ["FastAPI", "Next.js", "MongoDB", "Playwright", "scikit-learn", "WhatsApp", "SMTP/IMAP", "AWS"],
    links: [
      { label: "Repository", href: "https://github.com/Lengrowth/outbound", kind: "repo" },
      { label: "LenGrowth", href: "https://lengrowth.com", kind: "live" },
    ],
    highlights: [
      "One campaign across LinkedIn, WhatsApp and email, with channel-aware sequences and reply detection.",
      "Bayesian active learning (GPR + BALD) improves lead selection with every label.",
      "Cloud execution or a desktop app on a residential IP, with the same task queue and receipts.",
      "Full Stripe stack with plans, a 3-day trial, a lifetime deal and cloud seats.",
    ],
    metric: { value: "3", label: "channels, one engine" },
    glyph: "network",
  },
  {
    slug: "lenmanag",
    name: "LenManag / Website Fabric",
    tagline: "A lead URL in. A tailored website out. Minutes, not days.",
    description:
      "An AI-assisted revenue workflow that crawls a prospect's site, extracts positioning and brand signals, generates a conversion-focused website preview, and lets an operator refine it before sharing. Lead intake, research, generation, review, outreach and engagement analytics live in one system.",
    category: "Products",
    year: "2025 to now",
    status: "Private",
    tech: ["Next.js", "FastAPI", "Celery", "MongoDB", "Redis", "AWS Bedrock"],
    highlights: [
      "Compresses the path from lead to personalised digital experience from days to minutes.",
      "Human review layer preserves manual overrides across regeneration.",
      "Engagement tracking shows which generated pages actually hold attention.",
      "Built for agencies and growth teams as a repeatable, seat-based workflow.",
    ],
    metric: { value: "mins", label: "lead to preview" },
    glyph: "layers",
  },
  {
    slug: "xtrac",
    name: "Xtrac / CXEvals",
    tagline: "Quality assurance for 100% of calls, not the 2% you can sample.",
    description:
      "A call intelligence and next-best-action platform for sales, support and collections teams. Xtrac ingests recordings, transcribes them through multiple providers, scores every conversation against configurable campaign rules, and generates coaching tasks and compliance reviews automatically.",
    category: "AI & Agents",
    year: "2025 to now",
    status: "Private",
    tech: ["FastAPI", "Next.js", "MongoDB", "Redis", "Celery", "Gemini"],
    highlights: [
      "Six transcription providers, including Google Speech, Deepgram, AssemblyAI and Whisper.",
      "Domain-aware scoring for sales, support and collections workflows.",
      "Auto-generated coaching tasks, compliance reviews and follow-up actions.",
      "Multi-tenant architecture with LGPD-compliant audit and privacy controls.",
    ],
    metric: { value: "100%", label: "calls evaluated" },
    glyph: "wave",
  },
  {
    slug: "army",
    name: "Army / ArmLenQuant",
    tagline: "A self-evolving agent organisation with a split brain.",
    description:
      "Cloud decides, local executes. Army routes natural-language work to specialist agents: an orchestrator, crypto sentinel, job hunter, ideas machine and a meta-builder that spawns new capabilities. RAG memory, Telegram briefings and 475 passing tests make it the operating layer for everything else.",
    category: "AI & Agents",
    year: "2025 to now",
    status: "Open source",
    tech: ["Python", "FastAPI", "Next.js", "MongoDB", "RAG", "Docker"],
    links: [{ label: "Repository", href: "https://github.com/guerra2fernando/army", kind: "repo" }],
    highlights: [
      "Split-brain architecture: cloud persistence and decisions, local execution and file access.",
      "Five specialist agents, including a meta-builder that creates new agents on demand.",
      "RAG-powered memory and Telegram briefings for daily operations.",
      "475 passing tests across the API, dashboard, orchestrator and agents.",
    ],
    metric: { value: "475", label: "tests passing" },
    glyph: "orbit",
  },
  {
    slug: "lengrowth",
    name: "LenGrowth",
    tagline: "A growth operating system with forty specialist agents.",
    description:
      "A shared workspace where growth teams and AI agents do the work together. LenGrowth connects analytics, paid media, SEO, content and competitor intelligence, then gives every workspace a fleet of specialist agents that can pull data, draft assets, run tasks and report back inside LenOS.",
    category: "Growth",
    year: "2025 to now",
    status: "Live",
    tech: ["FastAPI", "React", "MongoDB", "Redis", "Celery", "Gemini"],
    links: [{ label: "Website", href: "https://lengrowth.com", kind: "live" }],
    highlights: [
      "40+ agents across SEO, social, content, market and financial analysis.",
      "Real-time Google Analytics and Search Console integrations.",
      "Agents are first-class workspace members through LenOS and MCP tools.",
      "Billing, SSO, SCIM and multi-tenant workspace administration built in.",
    ],
    metric: { value: "40+", label: "growth agents" },
    glyph: "grid",
  },
  {
    slug: "lenos",
    name: "LenOS",
    tagline: "A workspace where humans and agents build in the same room.",
    description:
      "A private workspace built on a Nostr relay. People and agents share channels, threads, workflows, git events and voice huddles. Every message, review and tool call is a signed event with the same identity model and audit trail. Rust underneath, a calm product on top.",
    category: "Products",
    year: "2026",
    status: "Private",
    tech: ["Rust", "Nostr", "Tauri", "React", "Flutter", "PostgreSQL"],
    highlights: [
      "Desktop, web and mobile clients over one signed event log.",
      "Agents get keypairs, channels, tools and a full transcript trail.",
      "Git, workflows, canvases, forums and voice huddles in the same workspace.",
      "Private relay with scoped, community-local state.",
    ],
    metric: { value: "3", label: "clients, one log" },
    glyph: "relay",
  },
  {
    slug: "lenquant",
    name: "LenQuant",
    tagline: "An autonomous trading desk with a risk manager that never sleeps.",
    description:
      "Multi-horizon forecasting with LightGBM and Random Forest, genetic strategy evolution and Bayesian optimization across 100+ exchanges. The Chrome extension adds market-regime detection, leverage guidance and behavioural guardrails directly inside Binance Futures.",
    category: "Finance",
    year: "2025 to now",
    status: "Private",
    tech: ["Python", "LightGBM", "ccxt", "Chrome Extension", "MongoDB"],
    highlights: [
      "Ensemble forecasts across 1-minute, 1-hour and 1-day horizons.",
      "Genetic algorithm strategy evolution with parallel backtesting.",
      "Paper, testnet and live modes with kill-switches and daily loss limits.",
      "Chrome extension detects regimes and prevents revenge trading in the browser.",
    ],
    metric: { value: "100+", label: "exchanges supported" },
    glyph: "candles",
  },
  {
    slug: "libriscribe",
    name: "LibriScribe",
    tagline: "A multi-agent studio that writes a book with you.",
    description:
      "Open-source book creation where specialist agents handle concept, outline, characters, worldbuilding, chapters, editing and formatting. Bring OpenAI, Claude, Gemini, DeepSeek, Mistral or any OpenRouter model; prompts are external YAML and every run tracks its own cost.",
    category: "Creative",
    year: "2024 to now",
    status: "Open source",
    tech: ["Python", "LLM APIs", "OpenRouter", "YAML", "CLI"],
    links: [
      { label: "Repository", href: "https://github.com/guerra2fernando/libriscribe", kind: "repo" },
      { label: "Documentation", href: "https://guerra2fernando.github.io/libriscribe/", kind: "docs" },
    ],
    highlights: [
      "Specialised agents for every stage from concept to manuscript.",
      "Provider-agnostic routing through OpenRouter and direct APIs.",
      "External YAML prompt templates and a self-healing JSON parser.",
      "Per-run LLM cost tracking and local knowledge retrieval.",
    ],
    metric: { value: "7", label: "specialist agents" },
    glyph: "book",
  },
  {
    slug: "financer",
    name: "Financer",
    tagline: "Personal finance that sees the whole picture.",
    description:
      "A personal finance workspace for income, expenses, budgets, investments, goals and debt, with multi-currency support and AI-generated budget recommendations. Built as a fast, responsive Next.js product with a dark and light theme.",
    category: "Finance",
    year: "2025",
    status: "Open source",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Google AI"],
    links: [
      { label: "Repository", href: "https://github.com/guerra2fernando/financer", kind: "repo" },
      { label: "Live app", href: "https://financer-bay.vercel.app", kind: "live" },
    ],
    highlights: [
      "Full financial dashboard with interactive charts and key metrics.",
      "Multi-currency accounts with live exchange-rate conversion.",
      "AI budget recommendations grounded in the user's own data.",
      "Investment, goal and debt tracking in one interface.",
    ],
    glyph: "bars",
  },
  {
    slug: "evvaa",
    name: "Evvaa",
    tagline: "A voice-first AI assistant that actually operates Windows.",
    description:
      "A personal desktop assistant with voice and text control. Evvaa listens through AWS Transcribe, speaks through Polly, thinks with Claude on Bedrock, and executes 13 built-in tools across files, apps and the clipboard, all from a floating overlay with memory and preferences.",
    category: "AI & Agents",
    year: "2026",
    status: "Private",
    tech: ["Python", "PyQt", "AWS Bedrock", "Transcribe", "Polly"],
    highlights: [
      "Voice input, voice output and a floating desktop overlay.",
      "13 built-in tools for files, applications and clipboard actions.",
      "Memory for aliases, preferences and conversation context.",
      "Eight-sprint roadmap with browser automation and a safety layer next.",
    ],
    glyph: "pulse",
  },
  {
    slug: "lenxys",
    name: "Lenxys",
    tagline: "An emotionally intelligent assistant wired into your digital life.",
    description:
      "An AI assistant that recognises emotional state, keeps conversational context and executes actions across GitHub, Gmail, Google Calendar, Spotify, Trello, Jira, Instagram, YouTube and Google Meet. Python backend, Node frontend, built as a multi-service product.",
    category: "AI & Agents",
    year: "2023 to 2025",
    status: "Private",
    tech: ["Python", "Node.js", "TensorFlow", "PyTorch", "Google Workspace"],
    highlights: [
      "Emotion recognition across text, voice and visual cues.",
      "Ten-plus service integrations with contextual actions.",
      "Personalised response style and proactive assistance.",
      "Multi-modal interaction across text, voice and visual cues.",
    ],
    glyph: "rings",
  },
  {
    slug: "forecast",
    name: "Forecast",
    tagline: "A CFO-grade forecasting desk for founders.",
    description:
      "A business intelligence dashboard covering revenue forecasting with confidence intervals, user growth, unit economics, investment projections, runway, sensitivity analysis and team costs. Configurable assumptions and an AI assistant turn the model into a conversation.",
    category: "Products",
    year: "2025",
    status: "Private",
    tech: ["Next.js", "TypeScript", "Recharts", "shadcn/ui", "OpenAI"],
    highlights: [
      "Revenue, growth, CAC, LTV and payback modelling in one place.",
      "Scenario and sensitivity analysis for fundraising conversations.",
      "Investor-ready charts with confidence intervals.",
      "AI assistant for business-intelligence questions over the model.",
    ],
    metric: { value: "1", label: "model, many scenarios" },
    glyph: "chart",
  },
  {
    slug: "crm",
    name: "LenERP CRM",
    tagline: "A CRM built for AI-assisted sales teams.",
    description:
      "A core CRM platform for contacts, companies, deals and pipeline stages, with Playwright MCP integration for browser automation. It is also the platform layer beneath LenERP: organisations, tenants, modules, onboarding, provisioning, billing and domains.",
    category: "Products",
    year: "2026",
    status: "Open source",
    tech: ["Next.js", "FastAPI", "MongoDB", "Playwright", "Stripe"],
    links: [{ label: "Repository", href: "https://github.com/Lengrowth/crm", kind: "repo" }],
    highlights: [
      "Contacts, companies, deals and pipeline management.",
      "Playwright MCP for browser-assisted sales workflows.",
      "Multi-tenant ERP provisioning, billing and domain management.",
      "The platform foundation for a private LenERP deployment.",
    ],
    glyph: "grid",
  },
  {
    slug: "adrankr",
    name: "AdRankr",
    tagline: "Test the ad before you spend the budget.",
    description:
      "A two-sided advertising feedback platform. Advertisers upload creative and receive community votes, structured feedback and AI analysis before launch. Reviewers earn credits, build reputation and get matched to relevant work; managers moderate and track the marketplace.",
    category: "Products",
    year: "2025",
    status: "Private",
    tech: ["Next.js", "FastAPI", "MongoDB", "Stripe", "WebSockets", "Firebase"],
    highlights: [
      "Three-role marketplace for advertisers, reviewers and managers.",
      "Credit economy with Stripe payments and real-time updates.",
      "AI ad analysis before a campaign goes live.",
      "Firebase auth and Cerbos policy-based authorization.",
    ],
    glyph: "bars",
  },
  {
    slug: "lencall",
    name: "LenCall",
    tagline: "The voice follow-up after the LinkedIn connection.",
    description:
      "An automated cold-outreach platform built around AI voice calls. LenCall combines Amazon Connect for telephony, Bedrock for voice generation, a FastAPI backend and a Next.js dashboard to run configurable outbound campaigns with call tracking and performance monitoring.",
    category: "AI & Agents",
    year: "2025 to now",
    status: "Private",
    tech: ["FastAPI", "Next.js", "Amazon Connect", "Bedrock", "MongoDB"],
    highlights: [
      "Configurable scripts and outbound calling campaigns.",
      "Amazon Connect telephony with Bedrock-generated voice.",
      "Call tracking and performance dashboards.",
      "Designed as the final step of the Outreach funnel.",
    ],
    glyph: "wave",
  },
  {
    slug: "habitsai",
    name: "HabitsAI",
    tagline: "Habit tracking that plans, coaches and catches you when you fall.",
    description:
      "A cross-platform habit and planning app with streaks, categories, flexible scheduling, progress rings, seven-day trends and weekly, monthly and yearly plans. A crisis-support layer with emergency contacts and helplines separates it from generic trackers.",
    category: "Products",
    year: "2025",
    status: "Private",
    tech: ["React Native", "Expo", "Supabase", "TypeScript", "iOS / Android"],
    highlights: [
      "Native iOS, Android and web from one Expo codebase.",
      "Planning across weekly, monthly and yearly horizons.",
      "Progress analytics with rings, charts and streak tracking.",
      "Crisis support with emergency contacts and helplines.",
    ],
    glyph: "rings",
  },
  {
    slug: "waitloop",
    name: "Waitloop",
    tagline: "A waitlist that grows itself while everyone waits.",
    description:
      "A private growth loop for early-access products. Waitloop turns a static waitlist into a compounding acquisition channel: referral queue jumps, invite waves by cohort, milestone drops and lifecycle nudges that keep demand warm until launch. Operators see which invites convert, which referrals compound and where the queue stalls.",
    category: "Growth",
    year: "2026",
    status: "Private",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "Celery"],
    highlights: [
      "Referral queue jumps: every successful invite moves the referrer up.",
      "Cohort-based invite waves with controlled scarcity.",
      "Lifecycle nudges that keep the waitlist warm without spam.",
      "Launch analytics from waitlist to activation and revenue.",
    ],
    metric: { value: "1", label: "loop, compounding" },
    glyph: "rings",
  },
  {
    slug: "signalboard",
    name: "Signalboard",
    tagline: "Every integration in one board. Only the signal in your inbox.",
    description:
      "A private analytics workspace that connects GA4, Meta Ads, Google Ads and the rest of the stack, builds live dashboards without a BI team, and uses an AI analyst to report what changed, what is anomalous and what deserves attention. Instead of another dashboard nobody opens, Signalboard sends a short, plain-language readout to the people who need it.",
    category: "Growth",
    year: "2026",
    status: "Private",
    tech: ["Next.js", "FastAPI", "GA4", "Meta Ads", "Google Ads", "LLM"],
    highlights: [
      "Connects GA4, Meta Ads, Google Ads and the rest of the stack in one workspace.",
      "Builds live dashboards without a BI team.",
      "An AI analyst reports what changed, what is anomalous and what deserves attention.",
      "Sends a short readout to Slack or email instead of another dashboard nobody opens.",
    ],
    metric: { value: "1", label: "readout that gets read" },
    glyph: "bars",
  },
  {
    slug: "vervexys",
    name: "Vervexys",
    tagline: "Describe a product. Get a production-ready codebase.",
    description:
      "An internal AI project generator that turns a plain-language brief into architecture decisions, data models, API endpoints, frontend components, tests and documentation. Specialised agents handle each layer, with framework and database choices grounded in the brief.",
    category: "AI & Agents",
    year: "2025",
    status: "Private",
    tech: ["Python", "FastAPI", "Multi-agent", "Codegen", "CI/CD"],
    highlights: [
      "Architecture decision records generated with every project.",
      "FastAPI, Django or Flask backends with PostgreSQL, MongoDB or SQLite.",
      "React/TypeScript frontends with tests and CI configuration.",
      "Used internally to scaffold other products in the portfolio.",
    ],
    glyph: "layers",
  },
  {
    slug: "shadow-determinism",
    name: "Shadow Determinism",
    tagline: "Quantum chaos, information flow and an AI experiment planner.",
    description:
      "A quantum chaos simulation suite: a 1D particle under time-dependent potentials driven by Lorenz, Rössler and logistic systems. Split-operator FFT solves the Schrödinger equation while Lyapunov exponents, recurrence quantification, transfer entropy and wavelets measure what emerges.",
    category: "Research",
    year: "2025",
    status: "Open source",
    tech: ["Python", "NumPy", "FFT", "SciPy", "LLM agents"],
    links: [
      { label: "Repository", href: "https://github.com/guerra2fernando/shadow-determinism", kind: "repo" },
    ],
    highlights: [
      "Split-operator FFT for the time-dependent Schrödinger equation.",
      "Classical chaos drivers: Lorenz, Rössler, logistic map and noise.",
      "Analysis stack for LLE, RQA, transfer entropy and wavelets.",
      "LLM orchestrator for automated experiment planning and reporting.",
    ],
    glyph: "cosmos",
  },
  {
    slug: "x402-crypto-intel",
    name: "x402 Crypto Intel",
    tagline: "Machine-paid crypto intelligence. No signup, no API key.",
    description:
      "A pay-per-call crypto and DeFi intelligence API built on x402. Agents pay in USDC on Base and receive structured JSON about tokens, liquidity and market context. No accounts, no subscriptions, no human in the loop.",
    category: "Finance",
    year: "2026",
    status: "Live",
    tech: ["Cloudflare Workers", "x402", "USDC", "TypeScript", "Base"],
    links: [
      { label: "Repository", href: "https://github.com/guerra2fernando/x402-crypto-intel", kind: "repo" },
      { label: "Live endpoint", href: "https://crypto-intel-defi.lengrowth.workers.dev", kind: "live" },
    ],
    highlights: [
      "Machine-to-machine payments through the x402 protocol.",
      "USDC on Base with no signup or API-key provisioning.",
      "Structured JSON designed for agent consumption.",
      "Runs on Cloudflare Workers at the edge.",
    ],
    metric: { value: "$0.00", label: "setup cost for agents" },
    glyph: "nodes",
  },
  {
    slug: "umbrella-mcp",
    name: "Umbrella MCP",
    tagline: "Base token intelligence for agents, paid per call.",
    description:
      "A zero-setup MCP tool that gives agents Base token price, liquidity and volume data through x402 micro-payments. One GET request, USDC on Base, no account. Designed for autonomous agents that need a fact, not a subscription.",
    category: "AI & Agents",
    year: "2026",
    status: "Live",
    tech: ["Python", "MCP", "x402", "Cloudflare Workers", "Base"],
    links: [
      { label: "Repository", href: "https://github.com/guerra2fernando/umbrella-mcp", kind: "repo" },
      { label: "Live endpoint", href: "https://umbrella-agent-pay.lengrowth.workers.dev/paid", kind: "live" },
    ],
    highlights: [
      "MCP-native interface for agent tool use.",
      "Pay-per-call pricing with USDC on Base.",
      "Token price, liquidity and volume in one response.",
      "No onboarding, no keys, no recurring plan.",
    ],
    glyph: "network",
  },
  {
    slug: "jobcrazy",
    name: "JobCrazy",
    tagline: "An autonomous job application agent.",
    description:
      "A job-search pipeline that discovers roles from boards, scores them against a verified profile, prepares grounded application material and queues browser submissions. The dashboard, workers and AWS infrastructure are in place; real submission is gated behind a phased rollout.",
    category: "AI & Agents",
    year: "2026",
    status: "Prototype",
    tech: ["Next.js", "FastAPI", "AWS SQS", "Bedrock", "MongoDB", "Playwright"],
    links: [{ label: "Repository", href: "https://github.com/guerra2fernando/JobCrazy", kind: "repo" }],
    highlights: [
      "Board connectors for Greenhouse and Lever with no auth required.",
      "Scoring, CV and application workers on SQS.",
      "Human review queue before submission.",
      "Browser automation staged behind explicit safety gates.",
    ],
    glyph: "target",
  },
  {
    slug: "leadforge",
    name: "LeadForge",
    tagline: "A company URL to a full outreach package in 60 seconds.",
    description:
      "Paste a company website and what you sell. LeadForge reads the site, extracts company intelligence and generates a LinkedIn note, follow-up, cold email, phone opener, WhatsApp opener, objection handlers and a tailored value hook. One credit per analysis.",
    category: "Growth",
    year: "2026",
    status: "Private",
    tech: ["FastAPI", "Claude", "Supabase", "Stripe", "Firecrawl"],
    highlights: [
      "Seven outreach assets generated from one URL.",
      "Company research grounded in the live website.",
      "Credit packs and subscriptions through Stripe.",
      "Built as the personalisation layer between research and outreach.",
    ],
    metric: { value: "~30s", label: "to a full package" },
    glyph: "layers",
  },
  {
    slug: "propkit",
    name: "PropKit",
    tagline: "A client brief to a winning proposal in 30 seconds.",
    description:
      "PropKit turns a brief, an optional client URL and your offer into a complete proposal: executive summary, problem statement, solution, deliverables, three-tier pricing, timeline and next steps. It publishes a shareable page and tells you when the client views or accepts it.",
    category: "Growth",
    year: "2026",
    status: "Private",
    tech: ["FastAPI", "Claude", "Supabase", "Stripe"],
    highlights: [
      "Full proposal structure generated from a short brief.",
      "Client research from their website and public signals.",
      "Shareable proposal page with view and accept tracking.",
      "Three-tier pricing and clear next steps included.",
    ],
    metric: { value: "~30s", label: "to a proposal" },
    glyph: "doc",
  },
  {
    slug: "tabletalk",
    name: "TableTalk",
    tagline: "A live interpreter for the dinner table.",
    description:
      "Put the phone in the middle, tap once and talk normally. TableTalk detects English, Russian, Turkish and Georgian, writes each sentence down, translates it into the other languages and speaks them out loud. The conversation survives a reload and can be replayed line by line.",
    category: "Creative",
    year: "2026",
    status: "Prototype",
    tech: ["OpenAI", "Web Speech API", "PWA", "TypeScript"],
    highlights: [
      "Continuous listening with automatic sentence detection.",
      "Four-language display with flags and colour coding.",
      "Cloud AI and free on-device engine options.",
      "Installable PWA with conversation memory and replay.",
    ],
    glyph: "wave",
  },
  {
    slug: "fashion-ai-studio",
    name: "Fashion AI Studio",
    tagline: "Edit one part of a garment without touching the rest.",
    description:
      "A design tool for fashion teams. Upload a garment, let Claude Vision map its editable parts, then change a collar, sleeve, body, pocket or button with plain language or a reference image. SAM 2 refines the mask, FLUX.2 inpaints only that region, and every output is quality-checked before it reaches the designer.",
    category: "Creative",
    year: "2026",
    status: "Private",
    tech: ["Claude Vision", "SAM 2", "FLUX.2", "FastAPI", "Next.js"],
    highlights: [
      "Part-level garment masks with clickable canvas overlays.",
      "Instruction or reference-image editing with controlled inpainting.",
      "Automated QC scoring and retries below the quality threshold.",
      "Lineage graph for every generation, prompt and model parameter.",
    ],
    glyph: "grid",
  },
  {
    slug: "orrery",
    name: "Orrery",
    tagline: "A cosmic instrument played by dragging moons into orbit.",
    description:
      "Nine worlds, one record. Each body you pull from the moon falls into orbit and adds a voice cut from the track's own frequencies; the radius sets the tempo and the decay sets how long it lives. Built for the vibe instruments of the future challenge, with real planet textures and a camera that moves on the beat.",
    category: "Creative",
    year: "2026",
    status: "Live",
    tech: ["Three.js", "WebGL", "Audio", "PlayMCP", "GLSL"],
    links: [{ label: "Play the game", href: "https://playmcp.io/g/g_DJhFL7a7", kind: "game" }],
    highlights: [
      "Nine worlds built around real planet maps, clouds and rings.",
      "Drag-to-orbit interaction where radius becomes rhythm.",
      "Colour is cut from the record's own harmonic band.",
      "Published and judged in the vibe instruments challenge.",
    ],
    metric: { value: "9", label: "worlds, one record" },
    glyph: "cosmos",
  },
  {
    slug: "aetheris",
    name: "Aetheris",
    tagline: "A card game universe with its economy, art and audio bibles.",
    description:
      "A full design corpus for a tactical card game: card definitions, world lore, event catalogue, economy balance, UI menus, tutorial flow and technical architecture. Documentation-first, built to be handed to a production team without losing the intent.",
    category: "Creative",
    year: "2025",
    status: "Research",
    tech: ["Game design", "Systems", "Narrative", "Economy"],
    highlights: [
      "Complete card, world and event catalogues.",
      "Economy balance and progression modelling.",
      "Art, audio and UI specifications.",
      "Technical architecture and tutorial flow.",
    ],
    glyph: "cards",
  },
  {
    slug: "lenerp",
    name: "LenERP",
    tagline: "A modular ERP for service businesses.",
    description:
      "A modular operating system on Frappe and ERPNext for service businesses: customers, jobs, dispatch, crews, equipment, materials, completion, invoicing, payroll, quality, support and management reporting. The workspace covers the proposal, implementation plan, acceptance, migration, training and handover.",
    category: "Products",
    year: "2026",
    status: "Private",
    tech: ["Frappe", "ERPNext", "Python", "MariaDB", "AWS", "Cloudflare"],
    highlights: [
      "Client-specific DocTypes, workflows, roles and reports.",
      "Three-layer architecture across platform, product and upstream.",
      "Proposal, implementation, acceptance and handover workspace.",
      "Production on AWS behind Cloudflare with off-server backups.",
    ],
    metric: { value: "3 weeks", label: "planned handover" },
    glyph: "grid",
  },
  {
    slug: "crypto-marketplace",
    name: "Crypto Marketplace / Studio",
    tagline: "A privacy-first marketplace for digital document assets.",
    description:
      "A country-organised marketplace for lawfully redistributable design assets, with pseudonymous accounts, SOL and Monero checkout, quarantined asset delivery and an MFA-gated admin. Studio adds personalised document exports with watermarked proofs and clean downloads after payment.",
    category: "Products",
    year: "2026",
    status: "Prototype",
    tech: ["Next.js", "FastAPI", "MongoDB", "Docker", "SOL", "Monero"],
    highlights: [
      "Pseudonymous accounts with crypto-native checkout.",
      "Quarantined delivery pipeline and password-protected archives.",
      "MFA-gated admin for listings, payments and users.",
      "Studio editor with proofs, exports and correction windows.",
    ],
    glyph: "nodes",
  },
  {
    slug: "redditradar",
    name: "RedditRadar",
    tagline: "A silent radar for buying-intent conversations.",
    description:
      "A small Windows service that watches chosen subreddits for regex patterns that signal outreach or website opportunities, then fires a toast and logs every hit. No API key, no account, deduplicated with SQLite and installed to start silently on login.",
    category: "Growth",
    year: "2026",
    status: "Private",
    tech: ["Python", "SQLite", "Windows", "Automation"],
    highlights: [
      "Public Reddit JSON endpoints with no account required.",
      "Regex-based intent detection across chosen subreddits.",
      "Windows toast notifications and a persistent hit log.",
      "SQLite deduplication so the same post never fires twice.",
    ],
    glyph: "radar",
  },
  {
    slug: "umbrella",
    name: "Umbrella",
    tagline: "An experiment in a self-evolving AI organisation, running 24/7.",
    description:
      "A self-evolving AI organisation, not a chatbot. Umbrella observes its own performance, writes and deploys new endpoints, runs revenue experiments, keeps a persistent ledger and reports to a human steward every four hours. It has been running continuously for two months, currently testing free growth tools and machine-payable x402 endpoints.",
    category: "Research",
    year: "2026",
    status: "Live",
    tech: ["Cloudflare Workers", "Python", "x402", "MCP", "OpenAPI", "AI"],
    links: [
      { label: "Free tool", href: "https://umbrella-free-001.lengrowth.workers.dev", kind: "live" },
      { label: "Cold email tool", href: "https://umbrella-cold-email.lengrowth.workers.dev", kind: "live" },
    ],
    highlights: [
      "Running continuously for two months, with a four-hour reporting cadence.",
      "Writes and deploys its own endpoints, tools and experiments.",
      "Persistent memory and ledger across every decision, cost and outcome.",
      "Machine-payable x402 endpoints and an agent-facing API.",
    ],
    metric: { value: "24/7", label: "for two months" },
    glyph: "orbit",
  },
  {
    slug: "lengeas",
    name: "LenGeas",
    tagline: "A universal, data-driven game systems platform.",
    description:
      "A documentation-first platform for building focused games from shared systems and versioned content definitions. Architecture, schema, traceability and delivery gates are specified before any product code is allowed. A platform, not a bundle of unrelated mechanics.",
    category: "Research",
    year: "2026",
    status: "Research",
    tech: ["Game systems", "Architecture", "Schema", "Docs"],
    links: [{ label: "Repository", href: "https://github.com/Lengrowth/LenGeas", kind: "repo" }],
    highlights: [
      "Game Definition Schema v0.1 and versioned content contracts.",
      "Phase-gated delivery with traceability and completion review.",
      "Shared systems with optional mechanics packages.",
      "A strict release rule: no game before the platform passes.",
    ],
    glyph: "cards",
  },
  {
    slug: "webcomic",
    name: "Webcomic",
    tagline: "A webcomic production pipeline, from character bible to chapter art.",
    description:
      "A season-one production workspace: character and art direction, a growth-system story arc, script tooling, chapter cuts and ambient assets. Built as a repeatable pipeline rather than a one-off strip.",
    category: "Creative",
    year: "2025",
    status: "Research",
    tech: ["Creative", "Illustration", "Script", "Web"],
    highlights: [
      "Character bible and art-direction system.",
      "Season arc and growth-system narrative.",
      "Script and chapter-cut tooling.",
      "Reusable asset and ambient pipeline.",
    ],
    glyph: "book",
  },
  {
    slug: "dungeons",
    name: "Dungeons",
    tagline: "A dungeon-crawler design bible.",
    description:
      "Worldbuilding, character systems, game design, technical specifications and UX flows for a dungeon-crawling game. A complete concept pack ready for a prototype team.",
    category: "Research",
    year: "2025",
    status: "Research",
    tech: ["Game design", "Narrative", "Systems"],
    highlights: [
      "World and character foundations.",
      "Core loop and progression design.",
      "Technical specification and UX flows.",
      "A complete handoff pack for a prototype team.",
    ],
    glyph: "cards",
  },
];

export const projectCategories: { label: string; value: "All" | ProjectCategory; count: number }[] = [
  { label: "All", value: "All", count: projects.length },
  ...(
    [
      "AI & Agents",
      "Products",
      "Growth",
      "Finance",
      "Creative",
      "Research",
    ] as ProjectCategory[]
  ).map((category) => ({
    label: category,
    value: category,
    count: projects.filter((project) => project.category === category).length,
  })),
];

export const homeFeaturedSlugs = [
  "openoutreach",
  "lenos",
  "forecast",
  "waitloop",
  "libriscribe",
  "umbrella",
  "signalboard",
];

export type ExperienceTag =
  | "Ecommerce"
  | "AI & Tech"
  | "Fintech"
  | "Growth"
  | "Enterprise"
  | "Creative";

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  tags: ExperienceTag[];
  summary: string;
  highlights: string[];
  metrics?: { value: string; label: string }[];
  current?: boolean;
  principal?: boolean;
  exit?: boolean;
};

export const experiences: Experience[] = [
  {
    company: "MongoDB",
    role: "Vector Search & AI Consultant",
    period: "2024 to Dec 2026",
    location: "Remote",
    tags: ["AI & Tech", "Enterprise", "Fintech"],
    current: true,
    principal: true,
    summary:
      "Advised enterprise marketing and financial-services clients on vector search, retrieval architecture and growth analytics.",
    highlights: [
      "Designed enterprise vector-search strategies for marketing analytics.",
      "Reported a 43% performance improvement and delivered implementation guidance.",
      "Translated commercial priorities into technical roadmaps across product, data and marketing teams.",
      "Built reporting frameworks for acquisition, finance and growth analytics.",
    ],
    metrics: [{ value: "43%", label: "search performance" }],
  },
  {
    company: "Confidential",
    role: "Interim Head of Growth & Lifecycle",
    period: "Jan 2026 to Nov 2026",
    location: "New York, US",
    tags: ["Growth", "Enterprise"],
    summary:
      "Owned growth, lifecycle and retention for a consumer commerce brand, across acquisition, retention, loyalty, partnerships and a 120+ campaign calendar.",
    highlights: [
      "Delivered +19% revenue, +38% repeat purchases and -22% churn in ten months, with the discount cost ratio down 17%.",
      "Rebuilt segmentation into 14 lifecycle and value tiers and launched 45 automated journeys; first-to-second purchase conversion rose from 34% to 52%.",
      "Reactivated 11,400 dormant customers for $1.6M incremental revenue; the loyalty and top-tier programme lifted customer LTV 29%.",
      "Led a six-person team, a $1.4M budget and 120+ localised campaigns in English, Spanish and Portuguese.",
      "Raised deliverability from 91% to 98.7%, grew the opted-in database to 68K and ran 60+ A/B tests.",
    ],
    metrics: [
      { value: "+19%", label: "revenue" },
      { value: "+38%", label: "repeat purchases" },
      { value: "98.7%", label: "deliverability" },
    ],
  },
  {
    company: "Lenxys",
    role: "Founder, AI Product & Systems Architecture",
    period: "2023 to 2025",
    location: "Remote",
    tags: ["AI & Tech", "Creative"],
    summary:
      "Designed an AI assistant ecosystem that connected LLM workflows with Google Workspace, Jira and GitHub, and explored vector context, voice and multimodal interaction.",
    highlights: [
      "Built the product and systems architecture for an emotionally intelligent assistant.",
      "Integrated ten-plus services including Gmail, Calendar, GitHub, Jira, Spotify and Trello.",
      "Explored retrieval, voice and multimodal interaction as product primitives.",
      "Turned the architecture into a working multi-service platform.",
    ],
  },
  {
    company: "Superduper",
    role: "Head of Growth, Developer Ecosystem",
    period: "2023 to 2024",
    location: "Remote",
    tags: ["AI & Tech", "Growth"],
    summary:
      "Scaled an AI/ML open-source developer brand from launch to a recognised community through content, SEO, events and partnerships.",
    highlights: [
      "Grew the project to 4,500+ GitHub stars and 500+ active community members.",
      "Planned webinars, hackathons and conference sponsorships end to end.",
      "Built the content hub, newsletter and developer-advocacy programme.",
      "Ran partner co-marketing across developer communities.",
    ],
    metrics: [{ value: "4.5K", label: "GitHub stars" }],
  },
  {
    company: "Bondai",
    role: "Director of Growth, Marketplace Systems",
    period: "2022 to 2023",
    location: "Remote",
    tags: ["Growth", "Enterprise"],
    summary:
      "Led market-entry growth for a tourism marketplace, aligning product priorities, localised content, data programmes and partner workflows.",
    highlights: [
      "Built the market-entry growth plan and operating cadence.",
      "Coordinated product, content and partner priorities across the launch.",
      "Designed data-driven acquisition and supply programmes.",
      "Set up the reporting needed to steer the marketplace.",
    ],
  },
  {
    company: "Casafy",
    role: "CMO & Growth Advisor",
    period: "2021 to 2022",
    location: "Brazil",
    tags: ["Growth", "Enterprise"],
    summary:
      "Designed multichannel growth and KPI review processes for a real-estate marketplace.",
    highlights: [
      "Built the acquisition and retention measurement system.",
      "Contributed to a 35% improvement in key performance indicators.",
      "Introduced a repeatable KPI review and experimentation cadence.",
      "Advised leadership on positioning and channel mix.",
    ],
    metrics: [{ value: "35%", label: "KPI improvement" }],
  },
  {
    company: "Exio",
    role: "Co-Founder & Partner, AI Product Strategy",
    period: "2020 to 2022",
    location: "Brazil",
    tags: ["AI & Tech", "Growth"],
    principal: true,
    exit: true,
    summary:
      "Co-founded an AI-focused growth platform and led product direction, enterprise SaaS positioning and go-to-market through a successful exit.",
    highlights: [
      "Co-founded one of Brazil's first AI-powered growth platforms.",
      "Built the product positioning and enterprise SaaS strategy.",
      "Led go-to-market and commercial partnerships.",
      "Completed a successful exit.",
    ],
    metrics: [{ value: "Exit", label: "successful exit" }],
  },
  {
    company: "Guru",
    role: "Head of Growth, Acquisition & Retention",
    period: "2019 to 2021",
    location: "Brazil",
    tags: ["Fintech", "Growth"],
    summary:
      "Built acquisition funnels, referral loops and retention measurement for an investment app.",
    highlights: [
      "Acquired 60,000+ users in 60 days through multi-channel acquisition.",
      "Built onboarding, segmentation and reactivation programmes.",
      "Improved activation and reduced early churn.",
      "Connected acquisition spend to retention and lifetime value.",
    ],
    metrics: [{ value: "60K", label: "users in 60 days" }],
  },
  {
    company: "Confidential Ecommerce",
    role: "Marketing & Growth Consultant",
    period: "2018 to 2022",
    location: "Global / Remote",
    tags: ["Ecommerce", "Growth"],
    summary:
      "Consulted on marketing and growth for a global ecommerce brand across paid, affiliate, SEO, content and social channels.",
    highlights: [
      "Designed lifecycle and CRM programmes for repeat purchase and LTV.",
      "Supported multi-market expansion and localisation across 12+ markets.",
      "Built reporting and experimentation frameworks linking spend to orders, revenue and retention.",
      "Coordinated campaigns with affiliates, media partners and product teams.",
    ],
  },
  {
    company: "Trademap",
    role: "Growth Hacker & Marketing Manager",
    period: "2019",
    location: "Brazil",
    tags: ["Fintech", "Growth"],
    summary:
      "Designed referral and social amplification loops for an investor app with no media budget.",
    highlights: [
      "Acquired 1M+ organic users in 12 months with zero marketing budget.",
      "Built the viral referral system and social amplification loops.",
      "Positioned Trademap as Brazil's #1 investor app.",
      "Turned community and content into the primary acquisition channel.",
    ],
    metrics: [{ value: "1M+", label: "organic users" }],
  },
  {
    company: "Santander",
    role: "Head of Digital Marketing & Growth",
    period: "2018 to 2019",
    location: "Brazil",
    tags: ["Fintech", "Enterprise", "Growth"],
    principal: true,
    summary:
      "Owned a $20M multi-brand marketing budget across ten business units, with a 20-person team and 80+ agency partners.",
    highlights: [
      "Delivered +23% growth in new investment portfolios.",
      "Ran the central marketing calendar and governance for B2B and B2C campaigns.",
      "Owned CRM, lifecycle and performance reporting.",
      "Used segmentation and experimentation to improve campaign efficiency.",
    ],
    metrics: [
      { value: "$20M", label: "budget owned" },
      { value: "+23%", label: "portfolio growth" },
    ],
  },
  {
    company: "Banco BS2",
    role: "Growth Marketing Manager, Digital Acquisition",
    period: "2018",
    location: "Brazil",
    tags: ["Fintech", "Growth"],
    summary:
      "Led acquisition and engagement programmes across ten business units, improving channel performance through data-driven optimisation.",
    highlights: [
      "Coordinated digital acquisition across ten business units.",
      "Improved channel performance with a test-and-learn cadence.",
      "Built shared reporting for acquisition and engagement.",
      "Aligned product, marketing and data teams around one funnel.",
    ],
  },
  {
    company: "Stormsales",
    role: "Founder, Enterprise Sales Automation",
    period: "2017",
    location: "Brazil",
    tags: ["Enterprise", "AI & Tech"],
    summary:
      "Built a sales-support architecture for IBM LATAM; the business and solution were acquired by IBM.",
    highlights: [
      "Founded the product and built the initial customer-success model.",
      "Designed an enterprise sales-support architecture for IBM LATAM.",
      "Sold the business and solution to IBM.",
      "Turned a services insight into a repeatable product.",
    ],
    metrics: [{ value: "IBM", label: "acquisition" }],
  },
  {
    company: "Netshow.me",
    role: "Growth Hacker, Lead Generation Automation",
    period: "2016 to 2017",
    location: "Brazil",
    tags: ["Growth"],
    summary:
      "Built automated lead-generation workflows, data extraction and targeting methods for outbound campaigns.",
    highlights: [
      "Automated lead-generation and data-extraction workflows.",
      "Built targeting methods for outbound campaigns.",
      "Connected acquisition data to the sales process.",
      "Reduced manual research in the funnel.",
    ],
  },
  {
    company: "Collinson Group",
    role: "Senior Web Designer, Digital Experiences",
    period: "2014 to 2016",
    location: "Hong Kong",
    tags: ["Creative", "Enterprise"],
    summary:
      "Designed web and loyalty experiences for enterprise clients including Intel, Lenovo and Mercedes.",
    highlights: [
      "Designed digital and loyalty experiences for global brands.",
      "Worked across Intel, Lenovo and Mercedes accounts.",
      "Translated brand systems into usable digital products.",
      "Partnered with engineering and client teams through delivery.",
    ],
  },
  {
    company: "Gradiente",
    role: "Art & Product Coordinator, Product Launches",
    period: "2012 to 2013",
    location: "Brazil",
    tags: ["Creative"],
    summary:
      "Coordinated 30+ product-line launches with engineering, design and social-media teams.",
    highlights: [
      "Coordinated 30+ product-line launches.",
      "Aligned engineering, design and social teams around launch dates.",
      "Built the visual and product launch assets.",
      "Kept multiple workstreams moving on one calendar.",
    ],
    metrics: [{ value: "30+", label: "launches" }],
  },
];

const principalOrder = [
  "MongoDB",
  "Confidential",
  "Santander",
  "Exio",
  "Lenxys",
  "Superduper",
];

export const principalExperiences = principalOrder
  .map((company) => experiences.find((experience) => experience.company === company))
  .filter((experience): experience is Experience => Boolean(experience));

export const experienceTags: { label: string; value: "All" | ExperienceTag }[] = [
  { label: "All", value: "All" },
  { label: "Ecommerce", value: "Ecommerce" },
  { label: "AI & Tech", value: "AI & Tech" },
  { label: "Fintech", value: "Fintech" },
  { label: "Growth", value: "Growth" },
  { label: "Enterprise", value: "Enterprise" },
  { label: "Creative", value: "Creative" },
];

export const industries = [
  {
    name: "AI & Developer Tools",
    icon: "brain",
    description:
      "Building the products and infrastructure I want to exist: agents, retrieval, code generation and the interfaces around them.",
    proof: "Lenxys · Army · LibriScribe · LenOS",
  },
  {
    name: "Consumer & Ecommerce",
    icon: "shopping",
    description:
      "Acquisition, lifecycle and retention for B2C commerce and subscription brands: repeat purchase, loyalty, CRM and margin-aware growth.",
    proof: "+19% revenue at a confidential consumer brand · ecommerce consulting",
  },
  {
    name: "Fintech & Banking",
    icon: "landmark",
    description:
      "Growth and product systems for money products, from investor apps to credit and enterprise banking.",
    proof: "Santander · Guru · Trademap · Banco BS2",
  },
  {
    name: "Growth & Marketplaces",
    icon: "trending",
    description:
      "Loops, funnels and referral engines that compound without a proportional increase in spend.",
    proof: "1M+ organic users · 60K in 60 days",
  },
  {
    name: "Enterprise SaaS",
    icon: "building",
    description:
      "Architecture, search and AI for large organisations, with the delivery discipline that enterprise work demands.",
    proof: "MongoDB · IBM LATAM · $20M programme",
  },
  {
    name: "Creative & Interactive",
    icon: "sparkles",
    description:
      "Design, narrative and interactive systems, from loyalty experiences to visual worlds and playable instruments.",
    proof: "Aetheris · Orrery · Collinson · webcomic",
  },
];

export const highlights = [
  { value: "+19%", label: "revenue growth", note: "consumer brand, 10 months" },
  { value: "1M+", label: "organic users", note: "Trademap, zero budget" },
  { value: "$20M", label: "budget owned", note: "Santander, 10 units" },
  { value: "60K", label: "users in 60 days", note: "Guru investment app" },
  { value: "43%", label: "search performance", note: "MongoDB vector search" },
  { value: "$1.6M", label: "incremental revenue", note: "reactivation programme" },
  { value: "4.5K", label: "community stars", note: "Superduper developer brand" },
  { value: "35+", label: "products & tools", note: "across six industries" },
];

export const principles = [
  {
    title: "Ship the whole loop",
    body: "Strategy is only real when it reaches the interface, the invoice and the retention curve. I build across the whole path instead of stopping at the deck.",
  },
  {
    title: "Measure the outcome",
    body: "If it cannot be tied to activation, revenue or retention, it is decoration. Instrumentation belongs in the first version, not the third.",
  },
  {
    title: "Design is strategy",
    body: "The interface is where a business model becomes obvious, or impossible. Visual systems and product logic are the same conversation.",
  },
  {
    title: "Automate the repeatable",
    body: "Humans should do judgment, relationships and taste. Systems should do the rest. Every repeated task is a candidate for an agent.",
  },
];

export const stackGroups = [
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Rust", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    items: [
      "LLM APIs",
      "RAG",
      "Vector search",
      "Multi-agent orchestration",
      "LightGBM",
      "Random Forest",
      "Bayesian optimization",
      "Embeddings",
    ],
  },
  {
    title: "Backend & APIs",
    items: ["FastAPI", "Flask", "Node.js", "Celery", "Redis", "WebSockets", "REST"],
  },
  {
    title: "Frontend & Product",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "React Native", "Three.js"],
  },
  {
    title: "Data & Search",
    items: ["MongoDB Atlas", "PostgreSQL", "Redis", "Supabase", "Firebase", "SQLite"],
  },
  {
    title: "Growth engineering",
    items: ["Event tracking", "Warehouse models", "Attribution", "Experimentation", "Server-side tagging"],
  },
  {
    title: "Cloud & Operations",
    items: ["AWS", "Cloudflare", "Docker", "GitHub Actions", "Playwright", "Linux"],
  },
];

export const growthGroups = [
  {
    title: "CRM & Lifecycle",
    items: ["HubSpot", "Braze", "Customer.io", "ActiveCampaign", "Salesforce", "RFM", "Deliverability"],
  },
  {
    title: "Analytics & Experimentation",
    items: ["GA4", "Mixpanel", "Amplitude", "Looker", "SQL", "Attribution", "A/B testing"],
  },
  {
    title: "Acquisition",
    items: ["Paid media", "SEO", "Content", "Affiliate", "Referral loops", "CRO"],
  },
  {
    title: "Ecommerce & B2C",
    items: ["DTC", "Subscription", "Repeat purchase", "AOV / LTV", "Loyalty", "Retention", "Promotions"],
  },
  {
    title: "Automation",
    items: ["n8n", "Make", "LLM workflows", "Playwright", "Custom agents"],
  },
  {
    title: "Design & Delivery",
    items: ["Figma", "Adobe Creative Suite", "Webflow", "WordPress", "Notion", "Jira"],
  },
];

export const education = [
  { title: "Bachelor of Arts", org: "The University of Hong Kong", year: "2011" },
  { title: "Digital Media Design", org: "Hong Kong Design Institute", year: "2011" },
  { title: "AWS Machine Learning, Specialty", org: "Amazon Web Services", year: "2023" },
  { title: "MIT Machine Learning", org: "MIT", year: "2021" },
  { title: "Salesforce Marketing Cloud Consultant", org: "Salesforce", year: "2023" },
];

export const languages = [
  { name: "Portuguese", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Spanish", level: "Intermediate" },
  { name: "French", level: "Basic" },
];

export const stackLayers = [
  {
    number: "01",
    name: "Intelligence",
    tagline: "Know who to target, and why now.",
    description:
      "Research and enrichment turn a blank market into a ranked set of real people and companies, with the context needed to say something worth reading.",
    tools: ["Forecast", "Storm Score"],
    outcome: "Every conversation starts with context instead of a cold guess.",
  },
  {
    number: "02",
    name: "Outreach",
    tagline: "Reach the right people with something worth opening.",
    description:
      "Lead discovery, personalised site previews and AI voice follow-up run as one sequence, so the first touch and the fifth touch feel like the same conversation.",
    tools: ["Outreach", "LenManag / Website Fabric", "LenCall", "LeadForge"],
    outcome: "A full outbound motion, from first signal to booked call.",
  },
  {
    number: "03",
    name: "Conversion",
    tagline: "Turn conversations into deals, and learn from every one.",
    description:
      "The CRM, call intelligence and creative testing layer captures what happens after the reply, scores it, and feeds the lessons back into the pitch.",
    tools: ["LenERP CRM", "Xtrac / CXEvals", "AdRankr", "PropKit"],
    outcome: "Every call and proposal becomes training data for the next one.",
  },
  {
    number: "04",
    name: "Growth",
    tagline: "Compound what works across channels and capital.",
    description:
      "Marketing agents, waitlist loops and forecasting run in parallel, with the growth engine and the balance sheet improving on the same loop.",
    tools: ["LenGrowth", "Waitloop", "Signalboard", "Forecast", "x402 Crypto Intel"],
    outcome: "More distribution, more capital efficiency, less manual overhead.",
  },
  {
    number: "05",
    name: "Operations",
    tagline: "Run the whole machine with agents in the loop.",
    description:
      "A desktop assistant and a shared workspace keep the system running: routing work, remembering context and reporting what changed.",
    tools: ["Evvaa", "LenOS", "Umbrella"],
    outcome: "A portfolio that operates like a small company, not a folder of demos.",
  },
];

export const site = {
  name: "Fernando Guerra",
  role: "Growth & engineering partner",
  email: "fern2gue@gmail.com",
  phone: "+1 431 830-8938",
  whatsapp: "https://wa.me/14318308938",
  github: "https://github.com/guerra2fernando",
  location: "New York, US",
  locationShort: "New York",
  locationNote: "Open to remote",
  origin: "Brazil",
  currentRole: "Open to new projects",
  description:
    "Growth and engineering partner. I build, improve and iterate B2C products and the systems that make them grow.",
};

export const navItems = [
  { label: "Index", href: "/", number: "01" },
  { label: "About", href: "/about", number: "02" },
  { label: "Developments", href: "/developments", number: "03" },
];

export const marqueeItems = [
  "AI systems",
  "Growth loops",
  "Growth systems",
  "Growth engineering",
  "Vector search",
  "Agent orchestration",
  "Product design",
  "Revenue infrastructure",
  "RAG",
  "FastAPI",
  "Next.js",
  "AWS",
  "Lifecycle CRM",
  "B2C growth",
];
