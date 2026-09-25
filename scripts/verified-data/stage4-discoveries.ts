// Stage 4 (2026-09-25): Production-deployment discovery pass.
// Sources: the recorded Stage-3 verified-but-unadded queue (28 candidates) +
// gap probes (vector DBs, document AI, browser AI, Indian AI, research, voice).
// Every tool below was re-verified in this session against its official website
// or docs (live HTTP check + search confirmation of free access). Directory
// listings were used for discovery only, never as proof. Dedupe against the
// existing 370-tool dataset was confirmed before authoring (host+path key).

import type { Stage3AccessType, Stage3ToolInput } from "./stage3-discoveries";

export const STAGE4_TOOLS: Stage3ToolInput[] = [
  // ============ LOCAL AI ============
  {
    slug: "sillytavern", name: "SillyTavern", website: "https://sillytavern.app", domain: "sillytavern.app",
    categorySlug: "local-ai", accessType: "open_source",
    platforms: ["Windows", "macOS", "Linux", "Android"],
    limitations: ["Bring-your-own model access: cloud APIs are paid; free chatting needs local models or the free AI Horde", "Self-installed (Node.js); no hosted free tier"],
    blurb: "The power-user frontend for local LLMs: character cards, personas, world info, group chats, and extensions — free and open source forever, connecting to local backends or free community compute.",
    features: ["Advanced character/persona system", "Connects to local AI (KoboldAI, Ollama, llama.cpp) and free AI Horde", "World info and lorebooks", "Extension ecosystem (TTS, image gen)", "Open source (AGPL)"],
    bestFor: ["Roleplay and creative writers", "Local LLM power users", "Character-chat tinkerers"],
    useCases: ["Free chatting via AI Horde with zero setup cost", "Building persistent character worlds", "Running private offline chat frontends", "Experimenting with local model settings"],
  },
  {
    slug: "big-agi", name: "big-AGI", website: "https://big-agi.com", domain: "big-agi.com",
    categorySlug: "local-ai", accessType: "open_source",
    platforms: ["Web", "Self-hosted"],
    limitations: ["Premium cloud models need your own API keys (BYO)", "Hosted workspace is free to sign up; some advanced features gated"],
    blurb: "Open-source expert AI workspace with Beam multi-model chats, personas with memory, and deep reasoning — self-host free with zero lock-in, or use the free hosted workspace with your own keys.",
    features: ["Beam: run one prompt across many models side-by-side", "BYO keys for 20+ providers, Ollama and LocalAI support", "Personas with long-term memory", "Self-hostable (MIT)", "Voice and code capabilities"],
    bestFor: ["Model comparison obsessives", "Privacy-focused local users", "Developers wanting an open ChatGPT alternative"],
    useCases: ["Comparing answers across local and cloud models", "Free local chatting through Ollama", "Self-hosting a private AI workspace", "Persona-driven research workflows"],
  },

  // ============ MODEL PLATFORMS ============
  {
    slug: "modelscope", name: "ModelScope", website: "https://www.modelscope.cn", domain: "modelscope.cn",
    categorySlug: "model-platforms", accessType: "free_api",
    platforms: ["Web", "API"],
    limitations: ["Free API-Inference has per-model daily request limits (thousands/day tier)", "Free GPU LoRA training and hosting have quota caps", "Some docs/features are China-region oriented (international mirror: modelscope.ai)"],
    blurb: "Alibaba's open model community: thousands of models (Qwen, DeepSeek, FLUX) with genuinely free API inference, free notebook hosting, and free GPU LoRA training — the most underrated free AI platform.",
    features: ["Free API-Inference on open models", "Free cloud notebooks with GPU quotas", "Model/dataset hosting with interactive demos", "Free LoRA fine-tuning jobs", "Hugging Face-compatible tooling"],
    bestFor: ["Developers needing free model APIs", "Fine-tuning tinkerers", "Chinese/Indic model research"],
    useCases: ["Prototyping apps on free Qwen/DeepSeek endpoints", "Training custom LoRAs without paying for GPUs", "Hosting demo spaces for models", "Downloading open weights at speed"],
    reviewed: "partial",
  },
  {
    slug: "ovhcloud-ai-endpoints", name: "OVHcloud AI Endpoints", website: "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/", domain: "ovhcloud.com",
    categorySlug: "model-platforms", accessType: "free_api",
    platforms: ["API", "Web"],
    limitations: ["Keyless anonymous use: 2 requests/minute per IP per model", "Authenticated free tier rides OVHcloud's Public Cloud trial credits", "Smaller model catalog than hyperscalers"],
    blurb: "European cloud provider's serverless AI API: token-based access to open LLMs, embedding, image, and speech models with a keyless rate-limited free tier — no signup needed to try.",
    features: ["Keyless free tier (rate-limited)", "OpenAI-compatible endpoints", "LLM, embedding, image and speech models", "EU data residency", "Simple token billing after trial"],
    bestFor: ["EU developers wanting GDPR-friendly AI APIs", "Rapid prototyping without signup", "Cost-sensitive inference workloads"],
    useCases: ["Testing models with zero setup or keys", "Building privacy-conscious European apps", "Fallback inference provider", "Embedding pipelines on free quota"],
  },
  {
    slug: "ai-horde", name: "AI Horde", website: "https://aihorde.net", domain: "aihorde.net",
    categorySlug: "model-platforms", accessType: "free",
    platforms: ["Web", "API"],
    limitations: ["Queues can be slow at peak; anonymous users get lowest priority", "Kudos system rewards GPU contributors with faster priority"],
    blurb: "A volunteer-run crowdsourced compute grid: thousands of shared GPUs generate images and text for anyone, completely free — no account required, paid tiers simply don't exist.",
    features: ["Free image generation from shared volunteer GPUs", "Free text generation (koboldcpp-backed workers)", "Anonymous access with API keys optional", "Kudos economy for priority", "Fully open source"],
    bestFor: ["GPU-less creators", "Open-source purists", "Developers needing a free image API"],
    useCases: ["Generating art without any GPU or payment", "Free bot backends for Discord communities", "Testing diffusion prompts across many models", "Contributing idle GPU time for priority"],
  },

  // ============ AI AGENTS ============
  {
    slug: "manus", name: "Manus", website: "https://manus.im", domain: "manus.im",
    categorySlug: "ai-agents", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["Free plan: 300 daily credits plus signup bonus — heavy autonomous runs consume credits quickly", "Long research/browser tasks typically need paid plans"],
    blurb: "General autonomous agent that plans, browses, codes, and delivers finished artifacts (reports, sites, analyses) — a genuinely usable free daily credit allowance makes agent automation accessible.",
    features: ["Autonomous multi-step task execution", "Virtual browser and code sandbox", "Deliverables: reports, slides, websites", "Scheduled and background tasks", "Free daily credit refresh"],
    bestFor: ["Hands-off research reports", "Proto-automation without coding", "Agentic workflow experiments"],
    useCases: ["Daily automated research digests on free credits", "Building small web tools from prompts", "Competitive analyses delivered as documents", "Testing what autonomous agents can really do"],
  },
  {
    slug: "weaviate", name: "Weaviate", website: "https://weaviate.io", domain: "weaviate.io",
    categorySlug: "ai-agents", accessType: "open_source",
    platforms: ["Self-hosted", "API", "Web"],
    limitations: ["Free cloud sandbox: 1 cluster, 14-day idle expiry, fixed resources", "Self-hosting is free forever (BSD-3) but you run it"],
    blurb: "Open-source AI-native vector database with built-in vectorization, hybrid search, and generative modules — free self-hosted, plus a free cloud sandbox to start without infrastructure.",
    features: ["Hybrid vector + keyword search", "Auto-embeddings and generative search modules", "GraphQL and REST APIs", "Free Weaviate Cloud sandbox", "Multi-tenancy at scale"],
    bestFor: ["RAG application developers", "Teams needing managed+OSS flexibility", "Semantic search at production scale"],
    useCases: ["Self-hosting a private knowledge base engine", "Prototyping RAG in the free sandbox", "Hybrid search over product catalogs", "Multi-tenant SaaS semantic features"],
  },
  {
    slug: "lancedb", name: "LanceDB", website: "https://lancedb.com", domain: "lancedb.com",
    categorySlug: "ai-agents", accessType: "open_source",
    platforms: ["Self-hosted", "API"],
    limitations: ["Embedded OSS is free (Apache 2.0); managed Cloud is usage-based", "You bring your own object storage or local disk"],
    blurb: "Serverless embedded vector database built on the Lance columnar format — runs in-process with zero servers, storing vectors directly in S3 or local files, free and open source.",
    features: ["Embedded: no server to run", "Lance columnar format on S3/local disk", "Full-text + vector hybrid search", "Native Python/JS/Rust SDKs", "Multimodal data support"],
    bestFor: ["Edge and embedded RAG", "Data engineers avoiding infra", "Multimodal ML pipelines"],
    useCases: ["Vector search inside notebooks or apps with zero infra", "Cheap RAG over object storage", "Local-first semantic search", "Multimodal AI data lakes"],
  },
  {
    slug: "exa", name: "Exa", website: "https://exa.ai", domain: "exa.ai",
    categorySlug: "ai-agents", accessType: "free_api",
    platforms: ["API"],
    limitations: ["Free tier: 1,000 requests/month", "MCP endpoint free unauthenticated at 3 QPS / 150 calls per day", "Deep-research endpoints are paid"],
    blurb: "Search API built for AI agents: neural and keyword web search, clean page-content retrieval, and deep-research endpoints — a real free tier makes agent search testable at $0.",
    features: ["Neural + keyword hybrid web search", "Content extraction in one call", "Free MCP endpoint (no key, rate-limited)", "1,000 free API requests/month", "Agent-framework SDKs"],
    bestFor: ["AI agent developers", "RAG pipelines needing fresh web data", "Competitive-intelligence bots"],
    useCases: ["Giving agents live web search for free", "Building citation-grounded research tools", "Semantic company/people lookups", "Prototyping search features before scaling"],
  },

  // ============ AI CODING / CLOUD DEV ============
  {
    slug: "lightning-ai", name: "Lightning AI", website: "https://lightning.ai", domain: "lightning.ai",
    categorySlug: "cloud-devops", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["Free: 1 always-on Studio + monthly credits (intro GPU hours require phone verification)", "Free GPU sessions run on interruptible spot capacity"],
    blurb: "Cloud development environment with free GPU access: a persistent VS Code-style Studio, notebooks, and one-click model serving — the most complete free alternative to a local ML workstation.",
    features: ["Free monthly credits (≈GPU hours on spot)", "Persistent cloud VS Code workspaces", "Notebooks, terminals and model serving", "PyTorch Lightning integration", "Shareable Studio apps"],
    bestFor: ["ML students and researchers", "GPU-free laptop owners", "Rapid model prototyping"],
    useCases: ["Fine-tuning models on free GPU credits", "Running cloud notebooks without setup", "Hosting small AI demos", "Learning MLOps hands-on"],
  },

  // ============ IMAGE GENERATION ============
  {
    slug: "krea-ai", name: "Krea", website: "https://www.krea.ai", domain: "krea.ai",
    categorySlug: "image-generation", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["Free plan: limited daily compute units; premium models consume more", "Commercial-use rights differ on paid tiers"],
    blurb: "Creative AI suite aggregating 60+ models (FLUX, video, upscale, real-time canvas) — a daily-free compute allowance covers real-time generation, editing, and enhancement in one canvas.",
    features: ["Real-time generation canvas", "Multi-model image access (FLUX and more)", "AI upscaler and enhancer", "Video and 3D generation", "Free daily compute units"],
    bestFor: ["Designers exploring many models", "Real-time sketch-to-image workflows", "Image upscaling and enhancement"],
    useCases: ["Daily free generations across frontier models", "Turning rough sketches into renders live", "Upscaling AI art for print", "Training personal AI styles"],
    reviewed: "partial",
  },
  {
    slug: "leonardo-ai", name: "Leonardo.Ai", website: "https://leonardo.ai", domain: "leonardo.ai",
    categorySlug: "image-generation", accessType: "freemium",
    platforms: ["Web", "iOS", "Android"],
    limitations: ["Free: 150 tokens/day (reset daily, no rollover)", "Fastest models, video, and Motion cost more tokens"],
    blurb: "Production-grade image platform (Canva-owned) with fine-tuned models, 150 free daily tokens, and pro tooling — Canvas editor, universal upscaler, and consistent character control.",
    features: ["150 free daily tokens", "Fine-tuned and community models", "Real-time Canvas editor", "Image-to-video Motion", "Consistent characters and styles"],
    bestFor: ["Game artists", "Consistent-character creators", "Marketing visual production"],
    useCases: ["Daily free concept art generation", "Training custom model variants", "Iterating characters across scenes", "Marketing imagery without stock photos"],
  },
  {
    slug: "civitai", name: "Civitai", website: "https://civitai.com", domain: "civitai.com",
    categorySlug: "image-generation", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["On-site generation uses Buzz credits; free allowance is limited", "Early-access models and some perks need paid Buzz/paid tiers"],
    blurb: "The world's largest community hub for Stable Diffusion/FLUX models: hundreds of thousands of free checkpoints and LoRAs to download, plus an on-site generator with free starter credits.",
    features: ["Massive free model/LoRA library", "On-site image generation (free credits)", "Community workflows and resources", "Model reviews and example galleries", "Free account for downloads"],
    bestFor: ["Local diffusion users hunting models", "Style explorers", "Community-driven AI artists"],
    useCases: ["Downloading free community checkpoints", "Generating with community models in-browser", "Sharing and discovering LoRAs", "Learning prompt craft from real examples"],
    reviewed: "partial",
  },
  {
    slug: "photoroom", name: "Photoroom", website: "https://www.photoroom.com", domain: "photoroom.com",
    categorySlug: "image-generation", accessType: "freemium",
    platforms: ["Web", "iOS", "Android", "Windows"],
    limitations: ["Web background remover is free without signup (standard resolution)", "HD exports, batch mode and AI backgrounds are Pro"],
    blurb: "The e-commerce photo standard: instant AI background removal free in-browser with no signup, plus AI backgrounds, batch editing, and product-staging tools trusted by 80M+ sellers.",
    features: ["Free no-signup background remover", "AI backgrounds and product staging", "Batch editing (Pro)", "Mobile apps with on-device speed", "Marketplace integrations"],
    bestFor: ["E-commerce sellers", "Marketplace listers", "Quick product cutouts"],
    useCases: ["Free product cutouts for listings", "White-background catalog shots", "AI lifestyle backgrounds for products", "Fast mobile photo editing"],
  },
  {
    slug: "hunyuan", name: "Tencent Hunyuan", website: "https://hunyuan.tencent.com", domain: "hunyuan.tencent.com",
    categorySlug: "image-generation", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["Free daily generations with a Tencent account; queues at peak", "International access can be slow outside China", "Video/3D variants have separate access flows"],
    blurb: "Tencent's frontier image family (Hunyuan Image 3.0): free web generations with excellent prompt-following and text rendering, plus open-weights releases for local use.",
    features: ["Hunyuan Image 3.0 generation free on web", "Strong in-image text rendering", "Bilingual (Chinese/English) prompting", "Open-weights releases (image, video, 3D)", "Companion HunyuanVideo and 3D engines"],
    bestFor: ["Text-in-image design work", "Bilingual creators", "Open-weight researchers"],
    useCases: ["Free poster/logo-style generations", "Chinese-language image creation", "Studying state-of-the-art open models", "Local diffusion experimentation"],
    reviewed: "partial",
  },

  // ============ VIDEO AI ============
  {
    slug: "ltx-video", name: "LTX-2 (Lightricks)", website: "https://ltx.io", domain: "ltx.io",
    categorySlug: "video-ai", accessType: "open_source",
    platforms: ["Self-hosted", "Web"],
    limitations: ["Open weights free for companies under $10M revenue; larger companies need a license", "Local generation needs a capable GPU (free hosted demos available)"],
    blurb: "Lightricks' open-weight video foundation model: up to 20s 4K/50fps video with synchronized audio on consumer GPUs — the first fully open AI video editor engine (LTX Desktop included).",
    features: ["Open weights (free under $10M ARR)", "4K 50fps video with native audio", "Runs on consumer GPUs", "Free LTX Desktop open-source editor", "Fast real-time preview generation"],
    bestFor: ["Local video generation", "Open-model developers", "Indie video creators"],
    useCases: ["Generating video offline on your own GPU", "Building apps on open video models", "Free local AI video editing", "Research into diffusion transformers"],
  },
  {
    slug: "wan", name: "Wan", website: "https://wan.video", domain: "wan.video",
    categorySlug: "video-ai", accessType: "freemium",
    platforms: ["Web", "Self-hosted"],
    limitations: ["Free on-site generations with daily caps; faster tiers paid", "Open weights (Apache 2.0) for self-hosting"],
    blurb: "Alibaba's creative video platform: text/image-to-video up to 15s 1080p with native audio and multi-speaker dialogue — free generations on the official site plus Apache-2.0 open weights.",
    features: ["Wan 2.6 text/image-to-video", "Native audio-visual sync and lip-sync", "150 reference frames for consistency", "Free official-site generations", "Open weights (Apache 2.0)"],
    bestFor: ["Social video creators", "Multi-shot storytelling", "Open-video-model developers"],
    useCases: ["Free short video generation with audio", "Talking-character videos", "Storyboard-to-video pipelines", "Self-hosting state-of-the-art video gen"],
    reviewed: "partial",
  },

  // ============ GENERAL AI ASSISTANTS ============
  {
    slug: "dia", name: "Dia", website: "https://www.diabrowser.com", domain: "diabrowser.com",
    categorySlug: "general-ai-assistants", accessType: "freemium",
    platforms: ["macOS"],
    limitations: ["macOS (Apple Silicon) only today; Windows in beta waitlist", "Dia Pro ($20/mo) unlocks advanced AI features"],
    blurb: "The AI-first browser from The Browser Company: chat with your tabs, write with page context, and automate browsing tasks — free core experience on macOS.",
    features: ["Chat with all open tabs", "Writing assistance with page context", "AI skill/command system", "Chrome import and extensions support", "Free core browsing + AI"],
    bestFor: ["Mac users drowning in tabs", "Research-in-browser workflows", "AI-browsing early adopters"],
    useCases: ["Summarizing and comparing across many tabs", "Drafting text grounded in open pages", "Automating repetitive browsing", "Trying the successor to Arc"],
  },
  {
    slug: "opera-ai", name: "Opera AI (Aria)", website: "https://www.opera.com/features/opera-ai", domain: "opera.com",
    categorySlug: "general-ai-assistants", accessType: "free",
    platforms: ["Windows", "macOS", "Linux", "iOS", "Android"],
    limitations: ["Requires the Opera browser", "Model mix and some features vary by region"],
    blurb: "Opera's completely free built-in AI: no login or signup, combining OpenAI and Google models with live web access directly in the browser sidebar on desktop and mobile.",
    features: ["Free with no account required", "Live web-connected answers", "Image generation in sidebar", "Cross-platform (desktop + mobile)", "Multiple model providers blended"],
    bestFor: ["Users wanting zero-signup AI", "Opera browser users", "Quick side-bar research"],
    useCases: ["Instant AI answers while browsing", "Free image generation in the sidebar", "Mobile AI without installing another app", "Comparing model answers for free"],
  },
  {
    slug: "youcom-ai", name: "You.com", website: "https://you.com", domain: "you.com",
    categorySlug: "general-ai-assistants", accessType: "freemium",
    platforms: ["Web", "API"],
    limitations: ["Free: unlimited basic AI search; premium models limited daily", "API/Web Search API access is paid after free testing"],
    blurb: "AI search assistant with unlimited free basic searches backed by live web results, plus a developer Web Search API with a free testing tier — now focused on powering AI agents.",
    features: ["Unlimited free basic AI search", "Cited live-web answers", "Premium models with daily free limits", "Web Search API (free to start)", "Apps/custom assistants"],
    bestFor: ["Cited web research", "Developers needing search APIs", "Privacy-minded searchers"],
    useCases: ["Daily AI search with sources", "Testing search-API integration free", "Research with adjustable model depth", "News-grounded question answering"],
  },
  {
    slug: "hanooman", name: "Hanooman", website: "https://www.hanooman.ai", domain: "hanooman.ai",
    categorySlug: "general-ai-assistants", accessType: "freemium",
    platforms: ["Web", "iOS", "Android"],
    limitations: ["Advanced/enterprise features are paid", "App-centric experience; web app is lighter"],
    blurb: "India's multilingual GenAI assistant (BharatGPT ecosystem): free chat, coding, and content generation across 12 Indian languages and 98 global languages on web and mobile apps.",
    features: ["12 Indian + 98 global languages", "Chat, code and image capabilities", "Free mobile apps", "Voice-first Indic interaction", "Made-in-India compliance focus"],
    bestFor: ["Indic-language users", "Bharat-region creators", "Regional-language education"],
    useCases: ["Free Hindi/Tamil/Telugu AI assistance", "Vernacular content drafting", "Regional-language voice queries", "Multilingual customer message drafting"],
    reviewed: "partial",
  },

  // ============ UI/UX ============
  {
    slug: "mermaid-chart", name: "Mermaid Chart", website: "https://mermaid.ai", domain: "mermaid.ai",
    categorySlug: "uiux", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["Free tier: basic features with 300 AI credits/year and watermarked PNG export", "Collaboration and advanced export are paid"],
    blurb: "The commercial editor for Mermaid diagramming: create flowcharts and architecture diagrams from text, with AI-assisted generation from prompts or images on a free tier.",
    features: ["Text-to-diagram Mermaid editor", "AI diagram generation (free yearly credits)", "Visual editor for mermaid syntax", "Google Docs/VS Code integrations", "Free tier for core editing"],
    bestFor: ["Docs-driven engineering teams", "Architecture diagramming", "Mermaid syntax users"],
    useCases: ["Free diagram editing and export", "AI-generating flowcharts from prompts", "Documentation-as-code visuals", "Converting images to mermaid diagrams"],
  },
  {
    slug: "colormind", name: "Colormind", website: "https://colormind.io", domain: "colormind.io",
    categorySlug: "uiux", accessType: "free",
    platforms: ["Web"],
    limitations: ["Minimal UI; no accounts or saved libraries", "Palette quality varies; no team/export niceties"],
    blurb: "A deep-learning color palette generator that extracts cohesive schemes from photos, movies, and art — completely free, no signup, with live template previews for sites and dashboards.",
    features: ["Deep-learning palette generation", "Extract palettes from uploaded images", "Live UI/template color previews", "Lock/suggest individual colors", "Totally free, no account"],
    bestFor: ["Web designers picking palettes", "Brand color exploration", "Fast mood-based schemes"],
    useCases: ["Generating site color schemes free", "Extracting palettes from brand photos", "Testing palettes on UI templates live", "Finding accessible accent combinations"],
  },

  // ============ WRITING ============
  {
    slug: "writefull-x", name: "Writefull X", website: "https://x.writefull.com", domain: "writefull.com",
    categorySlug: "writing", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["Free web tools have daily word limits", "Full features live in the Word/Overleaf extensions (institutional or paid)"],
    blurb: "Academic AI toolkit from Writefull: free web utilities that paraphrase into academic register, generate titles and abstracts, and grade language — trained on published research papers.",
    features: ["Academic paraphraser", "Title and abstract generators", "AI-detector and language quality grader", "Free web access with daily limits", "Research-trained language models"],
    bestFor: ["Researchers polishing manuscripts", "PhD students", "Non-native English academics"],
    useCases: ["Free abstract and title drafting", "Informal-to-academic text rewriting", "Checking manuscript language quality", "Preparing submissions in Overleaf/Word"],
  },

  // ============ VOICE AI ============
  {
    slug: "voicebox", name: "Voicebox", website: "https://voicebox.sh", domain: "voicebox.sh",
    categorySlug: "voice-ai", accessType: "open_source",
    platforms: ["Windows", "macOS", "Linux"],
    limitations: ["Local install required; quality depends on your hardware", "TTS engines (seven supported) download on first use"],
    blurb: "Free open-source local voice studio: clone voices from seconds of audio, switch between seven TTS engines, dictate system-wide, and talk to agents — a local ElevenLabs alternative.",
    features: ["Voice cloning from short samples", "Seven switchable TTS engines", "System-wide dictation into any app", "Agent voice conversations", "100% local and private"],
    bestFor: ["Voice cloning tinkerers", "Accessibility dictation users", "Privacy-focused voice work"],
    useCases: ["Cloning your own voice locally for free", "Offline narration and voiceovers", "Dictating into any app with AI quality", "Voice agents without cloud costs"],
  },

  // ============ PDF & RESEARCH ============
  {
    slug: "docling", name: "Docling", website: "https://docling.ai", domain: "docling.ai",
    categorySlug: "pdf-research", accessType: "open_source",
    platforms: ["Self-hosted"],
    limitations: ["Library/CLI interface — no GUI", "OCR accuracy varies on poor-quality scans"],
    blurb: "IBM's MIT-licensed document engine: parses PDFs, Office files, images and audio into clean structured data (tables, formulas, reading order) — the open backbone of serious RAG pipelines.",
    features: ["Advanced PDF understanding (tables, formulas, layout)", "PDF/DOCX/PPTX/HTML/image/audio parsing", "Markdown/JSON structured export", "Granite-Docling compact VLM included", "MIT license, local-first"],
    bestFor: ["RAG pipeline builders", "Document-AI engineers", "Enterprise data extraction"],
    useCases: ["Free local PDF-to-Markdown conversion", "Feeding clean documents to LLMs", "Table and formula extraction", "Batch document processing offline"],
  },
  {
    slug: "elicit", name: "Elicit", website: "https://elicit.com", domain: "elicit.com",
    categorySlug: "pdf-research", accessType: "freemium",
    platforms: ["Web"],
    limitations: ["Free Basic: unlimited search over 138M papers; extraction/screening limited by monthly credits", "Systematic-review scale features are paid"],
    blurb: "The AI research assistant for literature work: search 138M papers free, extract data into evidence tables, and synthesize findings across studies with a genuine permanent free tier.",
    features: ["Unlimited free paper search (Semantic Scholar corpus)", "Data extraction to evidence tables", "Paper-to-claim summarization", "Screening workflows (paid scale)", "Methodology-aware results"],
    bestFor: ["Academic literature reviews", "Evidence synthesis", "Grant and policy research"],
    useCases: ["Free literature discovery across 138M papers", "Building comparison tables of studies", "Understanding research landscapes fast", "Extracting findings into spreadsheets"],
  },
];

/** Rejected during Stage 4 verification — kept on record to avoid rediscovery. */
export const STAGE4_REJECTED: { slug: string; name: string; reason: string }[] = [
  { slug: "hunyuanvideo-org", name: "hunyuanvideo.org", reason: "Third-party SEO mirror of Tencent's open-weights demo — not an official Tencent surface; the official hunyuan.tencent.com is listed instead" },
  { slug: "openwanai", name: "OpenWan AI (openwanai.com)", reason: "Unofficial wrapper around Alibaba's Wan models with its own paid limits — official wan.video listed instead" },
];
