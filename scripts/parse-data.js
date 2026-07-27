const fs = require('fs');
const path = require('path');

// Helper to generate a slug
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

// Custom hand-crafted data for featured/popular tools
const featuredOverrides = {
  'chatgpt': {
    description: "ChatGPT is OpenAI's state-of-the-art conversational AI model. It can help you draft documents, brainstorm ideas, write and debug code, learn new subjects, and automate repetitive text-based tasks with natural, context-aware responses.",
    features: ["Natural language conversation", "Multi-modal vision analysis", "Custom GPTs creator", "Code interpreter and execution"],
    bestFor: ["Content Creators", "Developers", "Students", "Researchers"],
    useCases: ["Drafting essays, emails, and reports", "Explaining complex technical topics simply", "Writing starter code, debugging, and refactoring"]
  },
  'claude': {
    description: "Claude, developed by Anthropic, is an advanced AI assistant known for its deep comprehension, long-context window, reasoning capabilities, and nuanced writing style. It is designed to be helpful, harmless, and honest.",
    features: ["200k+ token context window", "Advanced reasoning and analysis", "Artifacts interactive workspace", "Document and PDF summarization"],
    bestFor: ["Researchers", "Writers", "Developers", "Business Analysts"],
    useCases: ["Analyzing long research papers and documents", "Refining creative and technical copy", "Writing complex algorithms and code debugging"]
  },
  'google-gemini': {
    description: "Google Gemini is a highly capable multi-modal AI assistant integrated deeply with Google's ecosystem. It natively processes and combines text, code, audio, images, and video to assist with creativity and productivity.",
    features: ["Native multi-modal processing", "Google Workspace integration (Docs, Gmail)", "Real-time search grounding", "Ultra-fast response generation"],
    bestFor: ["Students", "Content Creators", "Google Power Users", "Office Professionals"],
    useCases: ["Analyzing multi-modal inputs like images and charts", "Drafting emails and slides directly in Google Workspace", "Fact-checking and web-grounded research"]
  },
  'cursor': {
    description: "Cursor is a state-of-the-art AI-powered code editor built as a fork of VS Code. It provides unmatched code autocomplete, natural language code edits, codebase-wide chat, and automated bug-finding capabilities.",
    features: ["Full codebase semantic indexing", "Inline code edits and generations", "Auto-debugging from terminal output", "Familiar VS Code extension support"],
    bestFor: ["Developers", "Software Engineers", "Tech Leads"],
    useCases: ["Refactoring legacy codebase files", "Generating unit tests dynamically", "Onboarding on a new project faster"]
  },
  'perplexity-ai': {
    description: "Perplexity AI is a conversational search engine that delivers real-time, comprehensive answers to queries with direct citations. It aims to replace traditional search with instant, synthesized knowledge.",
    features: ["Real-time web research", "Verifiable inline citations", "Focus search modes (Academic, Writing, Youtube)", "Pro reasoning mode for deep research"],
    bestFor: ["Researchers", "Students", "Journalists", "Curious Minds"],
    useCases: ["Fact-checking and gathering research citations", "Comparing product features across multiple reviews", "Synthesizing breaking news topics"]
  },
  'github-copilot': {
    description: "GitHub Copilot is the pioneer AI programmer assistant that integrates into popular IDEs. It parses comments and code to suggest lines, functions, and tests, speeding up developers' day-to-day work.",
    features: ["Real-time inline code suggestions", "IDE chat interface (VS Code, JetBrains)", "Pull request summary generator", "Vulnerability scans for secure coding"],
    bestFor: ["Developers", "Data Scientists", "System Administrators"],
    useCases: ["Writing boilerplate code", "Generating tests and documentation comments", "Learning new programming languages syntax"]
  },
  'midjourney': {
    description: "Midjourney is a leading generative AI tool that converts natural language text descriptions (prompts) into highly detailed, stylistic, and photo-realistic digital images, operating primarily through Discord and a web interface.",
    features: ["Vibrant aesthetic styles and realism", "Prompt styling and aspect ratio controls", "Inpainting, outpainting, and image variations", "Web editor for canvas manipulations"],
    bestFor: ["Designers", "Artists", "Content Creators", "Marketing Agencies"],
    useCases: ["Creating concept art and storyboards", "Generating stock photos for blog articles", "Designing aesthetic marketing assets"]
  },
  'runway': {
    description: "Runway is a pioneer in creative AI video generation. Its Gen-2 and Gen-3 models allow creators to generate, edit, and expand videos from text prompts, images, or reference videos, transforming cinematic pipelines.",
    features: ["Text-to-video generation (Gen-3)", "Image-to-video animation", "AI video editing tools (inpainting, slow-mo)", "Custom model training on assets"],
    bestFor: ["Video Editors", "Filmmakers", "Designers", "Marketing Teams"],
    useCases: ["Generating stock B-roll video footage", "Creating visual effects and motion graphics", "Animating static concepts or designs"]
  }
};

// Default generic generators based on categories
const categoryGenerators = {
  'general-ai-assistants': {
    description: (name) => `${name} is an advanced AI assistant designed to streamline your daily tasks, help with creative brainstorming, answer complex questions, and improve overall productivity.`,
    features: ["Natural language understanding", "Multi-turn conversation support", "Content creation assistance"],
    bestFor: ["Students", "Content Creators", "Office Professionals"],
    useCases: ["Answering general knowledge questions", "Drafting letters and emails", "Summarizing long text articles"]
  },
  'ai-coding': {
    description: (name) => `${name} is an intelligent developer assistant that integrates into your coding workflow to help you write code faster, debug issues, generate tests, and understand complex codebases.`,
    features: ["AI code completion", "Interactive debugging help", "Code translation and optimization"],
    bestFor: ["Developers", "Software Engineers", "Data Scientists"],
    useCases: ["Writing boilerplate code", "Finding bugs in complex functions", "Explaining unfamiliar APIs and libraries"]
  },
  'study-learning': {
    description: (name) => `${name} is a smart study companion that helps students and educators learn new topics, generate flashcards, summarize textbooks, and prepare for exams using personalized guidance.`,
    features: ["Interactive explanations", "Flashcard and quiz generator", "Study planner and scheduling"],
    bestFor: ["Students", "Teachers", "Lifelong Learners"],
    useCases: ["Explaining complex math or science concepts", "Generating study guides from notes", "Practicing interactive quiz questions"]
  },
  'pdf-research': {
    description: (name) => `${name} is a powerful document analysis tool designed for researchers and analysts to extract key insights, summarize papers, and cross-reference citations from dense PDFs.`,
    features: ["Fast PDF parsing and indexing", "AI-powered question answering inside documents", "Citation and reference tracing"],
    bestFor: ["Researchers", "Academics", "Business Analysts"],
    useCases: ["Summarizing lengthy academic papers", "Extracting key metrics from financial reports", "Finding specific information across multiple PDFs"]
  },
  'writing': {
    description: (name) => `${name} is a professional writing assistant that helps you rewrite paragraphs, correct grammar, adjust tone, and generate creative ideas for articles, essays, or marketing copy.`,
    features: ["Grammar and spelling checks", "Tone and style adjustments", "Plagiarism scanner and word suggestions"],
    bestFor: ["Writers", "Bloggers", "Marketers", "Content Editors"],
    useCases: ["Polishing professional emails", "Generating ideas for blog headlines", "Expanding short bullet points into paragraphs"]
  },
  'data-analysis': {
    description: (name) => `${name} is an intelligent data analytics platform that simplifies data cleaning, generates visualizations, writes database queries, and extracts patterns from complex datasets.`,
    features: ["Automated chart generation", "Natural language queries for database", "Statistical summaries and prediction insights"],
    bestFor: ["Data Analysts", "Business Intelligence teams", "Researchers"],
    useCases: ["Creating custom sales performance dashboards", "Analyzing customer survey responses", "Predicting trends from historical data"]
  },
  'image-generation': {
    description: (name) => `${name} is a generative AI tool that translates text descriptions into high-quality images, illustrations, backgrounds, and art, enabling rapid asset prototyping.`,
    features: ["Text-to-image creation", "Image-to-image styling", "Custom resolution and layout controls"],
    bestFor: ["Designers", "Content Creators", "Artists", "Marketing Teams"],
    useCases: ["Generating custom illustrations for websites", "Creating aesthetic social media post templates", "Prototyping characters for stories and games"]
  },
  'video-ai': {
    description: (name) => `${name} is an innovative video production suite that uses AI to generate avatars, convert text to video, auto-crop social clips, and edit video clips with ease.`,
    features: ["AI avatar and voice generation", "Automated video clip extraction", "Background noise removal and captions"],
    bestFor: ["Video Editors", "YouTubers", "Marketers", "Content Creators"],
    useCases: ["Creating promotional marketing videos", "Converting long webinars into short social media clips", "Adding subtitles and translation to videos"]
  },
  'voice-ai': {
    description: (name) => `${name} is a realistic voice synthesizer and text-to-speech platform that produces natural-sounding audio in multiple languages and emotional tones.`,
    features: ["Ultra-realistic voice cloning", "Multilingual text-to-speech", "Speech style and pacing adjustments"],
    bestFor: ["Podcasters", "Content Creators", "E-Learning Developers"],
    useCases: ["Narrating audiobooks and articles", "Creating voiceovers for promotional videos", "Cloning a voice for custom digital assistants"]
  },
  'audio-music': {
    description: (name) => `${name} is an AI music production tool that generates custom soundscapes, loops, and fully produced tracks based on mood, tempo, and genre parameters.`,
    features: ["Generative music soundtracks", "Stem separation and editing tools", "Royalty-free licensing models"],
    bestFor: ["Musicians", "Podcasters", "Video Creators", "Sound Designers"],
    useCases: ["Creating background music for YouTube videos", "Isolating vocal tracks from mixed audio", "Generating ambient sound loops for study apps"]
  },
  'website-builders': {
    description: (name) => `${name} is an AI website creator that lets you generate fully functional, responsive landing pages and web apps from simple text instructions in seconds.`,
    features: ["Text-to-website UI layout builder", "Responsive design preview", "Built-in hosting and domain linking"],
    bestFor: ["Entrepreneurs", "Freelancers", "Small Business Owners"],
    useCases: ["Launching a landing page for a new product launch", "Building a simple portfolio site", "Prototyping wireframes for clients"]
  },
  'ui-ux': {
    description: (name) => `${name} is an AI-powered UI design tool that helps creators generate user flows, wireframes, style guides, and functional prototypes from text prompts or sketches.`,
    features: ["Automated wireframe generation", "Design system alignment assistant", "Interactive screen transition planning"],
    bestFor: ["UI/UX Designers", "Product Managers", "Web Designers"],
    useCases: ["Designing high-fidelity screens from user stories", "Creating interactive app wireframes", "Testing user flow variations quickly"]
  },
  'presentations': {
    description: (name) => `${name} is a presentation design assistant that auto-generates slides, summaries, icons, and content for pitches, school projects, or corporate reports.`,
    features: ["One-click presentation generation", "Smart layout and formatting adjustments", "Rich asset integration (icons, stock photos)"],
    bestFor: ["Professionals", "Students", "Sales Teams", "Educators"],
    useCases: ["Building a sales pitch deck in minutes", "Formatting academic presentations", "Creating weekly business reports slides"]
  },
  'productivity': {
    description: (name) => `${name} is a workflow optimizer that organizes your tasks, schedule, documents, and notes, using AI to categorize and retrieve information instantly.`,
    features: ["AI-powered task prioritization", "Document indexing and instant search", "Automated meeting summaries"],
    bestFor: ["Office Workers", "Freelancers", "Project Managers", "Students"],
    useCases: ["Drafting action items from notes", "Scheduling calendar slots optimally", "Searching through massive collections of research documents"]
  },
  'career': {
    description: (name) => `${name} is an AI career assistant that helps job seekers craft outstanding resumes, draft tailored cover letters, optimize LinkedIn profiles, and prepare for interviews.`,
    features: ["Resume review and feedback", "Tailored cover letter generator", "Interview prep simulator and feedback"],
    bestFor: ["Job Seekers", "Students", "Career Changers"],
    useCases: ["Aligning resume keywords with job postings", "Generating practice questions for technical interviews", "Writing cover letters tailored to open jobs"]
  },
  'ai-agents': {
    description: (name) => `${name} is an autonomous agent framework that helps developers configure and deploy AI workers that can execute multi-step workflows, search the web, and complete complex goals.`,
    features: ["Multi-agent team coordination", "External tool usage (web search, file write)", "Long-term memory and routing patterns"],
    bestFor: ["Developers", "Product Managers", "AI Engineers"],
    useCases: ["Automating customer support responses", "Conducting complex multi-source research tasks", "Running background code review and optimization tasks"]
  },
  'automation': {
    description: (name) => `${name} is a workflow automation platform that links different web services and apps together, using AI to build and maintain integrations without code.`,
    features: ["Visual interface workflow builder", "Natural language logic builder", "Robust API integrations list"],
    bestFor: ["Operations Teams", "Business Owners", "Integrators"],
    useCases: ["Syncing new leads into CRMs", "Automating document upload pipelines", "Triggering Slack updates from database entries"]
  },
  'cloud-devops': {
    description: (name) => `${name} is an intelligent cloud orchestration and infrastructure assistant that helps deploy apps, write config files, manage clusters, and troubleshoot alerts.`,
    features: ["Infrastructure as Code script generator", "Log analysis and error diagnostics", "Cloud resource usage optimization advice"],
    bestFor: ["DevOps Engineers", "System Administrators", "Site Reliability Engineers"],
    useCases: ["Generating Kubernetes configuration yaml files", "Diagnosing server connection timeout logs", "Automating CI/CD deployment pipelines"]
  },
  'mobile-development': {
    description: (name) => `${name} is an AI mobile app builder that translates designs or text prompts into clean React Native, Flutter, or native app codebases, speeding up mobile app releases.`,
    features: ["Visual mobile app screen editor", "Multi-platform export (iOS, Android)", "Interactive flow and logic generator"],
    bestFor: ["Mobile Developers", "Startup Founders", "App Designers"],
    useCases: ["Prototyping mobile screens for testing", "Building simple mobile utilities", "Exporting boilerplate code for custom apps"]
  },
  'content-creation': {
    description: (name) => `${name} is a comprehensive content suite that enables creators to write social media updates, design thumbnails, schedule newsletters, and analyze posts engagement.`,
    features: ["Social media template editor", "AI-powered caption generator", "Engagement diagnostics and analytics"],
    bestFor: ["Social Media Managers", "Content Creators", "Marketers", "Bloggers"],
    useCases: ["Drafting post schedules for Twitter/LinkedIn", "Generating post hooks and tags", "Designing post thumbnails and cover art assets"]
  }
};

function main() {
  const filePath = path.join(__dirname, '../AI_Tools_Directory.html');
  const htmlContent = fs.readFileSync(filePath, 'utf8');

  // Find all category structures
  const catRegex = /<div class="cat-header">([^<]+)<\/div>.*?<table>.*?<tbody>([\s\S]*?)<\/tbody>\s*<\/table>/g;
  const trRegex = /<tr>([\s\S]*?)<\/tr>/g;

  const categories = [];
  const tools = [];

  let match;
  while ((match = catRegex.exec(htmlContent)) !== null) {
    const catName = match[1]
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();
    const catSlug = slugify(catName);
    const tbody = match[2];

    const categoryItem = {
      id: catSlug,
      name: catName,
      slug: catSlug,
      toolsCount: 0
    };

    let trMatch;
    while ((trMatch = trRegex.exec(tbody)) !== null) {
      const trContent = trMatch[1];

      // Extract columns
      const numMatch = trContent.match(/<td class="num">(\d+)<\/td>/);
      const num = numMatch ? parseInt(numMatch[1], 10) : 0;

      const imgMatch = trContent.match(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]+)"/);
      const badgeMatch = trContent.match(/<div class="badge" style="background:([^;]+);[^>]*>([^<]+)<\/div>/);

      const logo = imgMatch ? imgMatch[1].trim() : '';
      const fallbackInitials = badgeMatch ? badgeMatch[2].trim() : 'AI';
      const fallbackBg = badgeMatch ? badgeMatch[1].trim() : '#3B82F6';

      const nameLinkMatch = trContent.match(/<td><a href="([^"]+)"[^>]*>([^<]+)<\/a><\/td>/);
      let toolName = '';
      let website = '';
      if (nameLinkMatch) {
        website = nameLinkMatch[1].trim();
        toolName = nameLinkMatch[2].trim();
      }

      if (!toolName) {
        const altMatch = imgMatch ? imgMatch[2] : null;
        if (altMatch) toolName = altMatch;
      }

      if (toolName) {
        const toolSlug = slugify(toolName);
        categoryItem.toolsCount++;

        let description = '';
        let features = [];
        let bestFor = [];
        let useCases = [];

        if (featuredOverrides[toolSlug]) {
          const info = featuredOverrides[toolSlug];
          description = info.description;
          features = info.features;
          bestFor = info.bestFor;
          useCases = info.useCases;
        } else {
          const gen = categoryGenerators[catSlug];
          if (gen) {
            description = gen.description(toolName);
            features = [...gen.features];
            bestFor = [...gen.bestFor];
            useCases = [...gen.useCases].map(uc => uc.replace('tasks', `${toolName} tasks`));
          } else {
            description = `${toolName} is a powerful AI tool built to optimize your productivity and workflows in ${catName}.`;
            features = ["AI automation", "Modern workspace integration", "Intuitive interface"];
            bestFor = ["Professionals", "Entrepreneurs", "Students"];
            useCases = ["Automating repetitive daily tasks", "Improving output speed", "Enhancing work quality"];
          }
        }

        tools.push({
          id: toolSlug,
          slug: toolSlug,
          name: toolName,
          category: catName,
          categorySlug: catSlug,
          website: website,
          logo: logo,
          badgeInitials: fallbackInitials,
          badgeBg: fallbackBg,
          description: description,
          features: features,
          bestFor: bestFor,
          useCases: useCases
        });
      }
    }

    categories.push(categoryItem);
  }

  const dataDir = path.join(__dirname, '../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const uniqueToolsMap = new Map();
  for (const tool of tools) {
    if (!uniqueToolsMap.has(tool.id)) {
      uniqueToolsMap.set(tool.id, tool);
    }
  }
  const uniqueTools = Array.from(uniqueToolsMap.values());

  const outputData = {
    categories: categories,
    tools: uniqueTools
  };

  fs.writeFileSync(
    path.join(dataDir, 'tools-data.json'),
    JSON.stringify(outputData, null, 2),
    'utf8'
  );

  console.log(`Parsed ${categories.length} categories and ${tools.length} tools successfully!`);
}

main();
