export interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  type: "startup" | "research" | "teaching" | "internship";
  bullets: string[];
  tech?: string[];
  /** Primary URL (live app, dashboard, publication, conference, etc.) */
  link?: string;
  linkLabel?: string;
  /** Source code repository */
  github?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
}


export const experiences: Experience[] = [
  {
    id: 14,
    role: "AI Engineering Intern",
    company: "Teamwork Therapies (Stockton, CA · Hybrid)",
    duration: "December 2026 – Present",
    type: "internship",
    bullets: [
      "Designing multimodal AI architectures for pediatric speech therapy using transcription, phonetic recognition, acoustic analysis, and computer vision.",
      "Architecting AI recruitment and therapy scheduling systems with candidate matching, data validation, appointment gap detection, and notification workflows.",
    ],
    tech: ["CrisperWhisper", "WavLM", "Pasketti", "PyTorch", "Hugging Face Transformers", "LangGraph", "LangChain", "n8n", "FastAPI", "PostgreSQL"],
  },
  {
    id: 12,
    role: "Co-Founder & Software Engineer",
    company: "WhatToBuy (AI Shopping Concierge)",
    duration: "March 2026 – Present",
    type: "startup",
    link: "https://whattobuy.app",
    linkLabel: "whattobuy.app",
    bullets: [
      "Co-founded WhatToBuy (whattobuy.app), a live shopping concierge that turns a natural-language scenario into one purchase-ready cart with prices, ratings, stores, and buy links.",
      "Shipped Fast and Guided modes: Claude Haiku extracts requirements, Claude Sonnet runs follow-up questions, and products come from Google Shopping, Amazon, and eBay.",
      "Built product filtering, alternatives, saved carts, affiliate links, and Supabase accounts; the Next.js app runs on Vercel and the FastAPI service on Railway.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "Claude", "Supabase", "PostgreSQL", "Vercel", "Railway"],
  },
  {
    id: 1,
    role: "Co-Founder & Software Engineer",
    company: "Stock Crusher (GenAI Startup)",
    duration: "May 2025 – Present",
    type: "startup",
    link: "https://stockcrusher.com",
    linkLabel: "stockcrusher.com",
    bullets: ["Built React and Flask components for an AI-assisted financial research platform combining market data, news, and multiple model analyses.", "Integrated parallel model responses into a consensus workflow with buy/hold/sell reasoning, risk signals, and provider fallback behavior.", "Added batch watchlist analysis and persisted research history to track sentiment changes and stock momentum."],
    tech: ["Python", "Flask", "React", "Vite", "Tailwind CSS", "Gemini", "Perplexity", "OpenAI", "Reddit API", "Finnhub", "Render"],
  },
  {
    id: 2,
    role: "Co-Founder & Software Engineer",
    company: "Meal Muse (AI-Powered iOS Startup, live on App Store)",
    duration: "October 2025 – Present",
    type: "startup",
    link: "https://apps.apple.com/us/app/meal-muse-recipes/id6757258154",
    linkLabel: "App Store",
    bullets: ["Built TypeScript/Fastify APIs and PostgreSQL/Prisma data models for a released iOS recipe app, including OAuth, input validation, caching, and rate limiting.", "Developed server-side recipe generation that converts ingredient or meal requests into structured recipes.", "Set up GitHub Actions for TypeScript checks, backend tests, and Fly.io deployment with migrations and health checks."],
    tech: ["Swift", "SwiftUI", "Apple Speech", "Node.js", "TypeScript", "Fastify", "Prisma", "PostgreSQL", "OpenAI", "Fly.io"],
  },
  {
    id: 13,
    role: "Software Engineering Intern",
    company: "Equalizer (Remote)",
    duration: "May 2023 – July 2024",
    type: "internship",
    bullets: ["Developed backend and telemetry-processing software for cryptocurrency-mining infrastructure using Java, Spring Boot, PostgreSQL, Docker, and REST APIs.", "Worked with machine-health and operational data to support equipment monitoring and diagnosis; debugged service, database, and data-flow issues in containerized environments."],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "REST APIs"],
  },
  {
    id: 3,
    role: "Graduate Teaching Assistant",
    company: "University of the Pacific (Advisor: Dr. Sethuraman Kuruvimalai)",
    duration: "February – May 2026",
    type: "teaching",
    bullets: [
      "Assisted in ANLT-293B: Introduction to Security Analytics.",
      "Supported hands-on instruction in Linux, virtualization, Splunk SIEM, and SOC-based security investigations.",
      "Created quizzes, graded assignments, guided lab sessions, and prepared course materials.",
    ],
    tech: ["Splunk", "Linux", "SIEM", "Cybersecurity", "EDR"],
  },
  {
    id: 4,
    role: "Graduate Research Assistant",
    company: "University of the Pacific (Advisor: Dr. Pramod Gupta)",
    duration: "December 2025 – May 2026",
    type: "research",
    link: "https://www.aimooddiary.com",
    linkLabel: "AIMoodDiary",
    github: "https://github.com/manumathewjiss/moodmirror-student-wellness-tracker",
    bullets: ["Built BookRAG, a private multiuser PDF study app with sign-in, background processing, page-linked citations, and answer generation using FastAPI, Supabase, PostgreSQL/pgvector, Voyage models, and BM25.", "Connected searchable passages to an authenticated PDF viewer with links to original pages.", "Developed AIMoodDiary with FastAPI and Next.js, combining emotion models, guided writing, mood trends, and Whisper speech input."],
    tech: ["Next.js", "FastAPI", "Supabase", "PostgreSQL", "pgvector", "Voyage AI", "BM25", "Whisper"],
  },
  {
    id: 10,
    role: "Graduate Research Assistant",
    company: "University of the Pacific (Advisor: Dr. Tapadhir Das)",
    duration: "December 2024 – March 2026",
    type: "research",
    link: "https://www.techrxiv.org/doi/full/10.36227/techrxiv.174613142.27190162/v1",
    linkLabel: "TechRxiv publication",
    github: "https://github.com/manumathewjiss/LIMFADD",
    bullets: ["Built Python data-processing and XGBoost workflows for sentiment, toxicity, and account authenticity; examined model decisions with LIME.", "Co-authored the IEEE SMC 2026 paper connecting comment-level signals with account metadata.", "Co-developed LIMFADD for real, spam, scam, and bot accounts, including TensorFlow/Keras classification and LIME analysis; co-authored the IEEE ISTAS 2025 paper."],
    tech: ["Python", "TensorFlow", "Instagram APIs", "LIME", "XAI", "LLM-assisted labeling"],
  },
  {
    id: 5,
    role: "Graduate Research Assistant",
    company: "University of the Pacific (Advisor: Dr. Solomon Berhe)",
    duration: "May 2025 – May 2026",
    type: "research",
    link: "https://beamish-custard-f44097.netlify.app/research-open-text-sentimental/web/",
    linkLabel: "Live dashboard",
    github: "https://github.com/manumathewjiss/Research-on-Software-Updates",
    secondaryLink: "https://github.com/SE4CPS/Research-on-Software-Updates",
    secondaryLinkLabel: "Earlier research repository",
    bullets: ["Built Python pipelines linking Reddit software-update posts to author and community replies for the ICSC-submitted purpose-conditioned study.", "Compared VADER, TextBlob, Cardiff RoBERTa, and Senti4SD, manually reviewed disputed cases, and built a dashboard.", "Compared rules, TF-IDF/Naive Bayes, and transformer classifiers for the IEEE ICMLA 2026 accepted paper on technical problem solving and general discontent."],
    tech: ["Python", "VADER", "TextBlob", "RoBERTa", "scikit-learn", "Plotly", "Reddit API"],
  },
  {
    id: 6,
    role: "Graduate Research Assistant",
    company: "University of the Pacific (Advisor: Dr. Dongbin Lee)",
    duration: "August – December 2025",
    type: "research",
    link: "https://openreview.net/forum?id=Uj7BvxrESp&noteId=JxcVGhoZYI",
    linkLabel: "OpenReview submission",
    secondaryLink: "https://f1tenth.org/",
    secondaryLinkLabel: "F1TENTH platform docs",
    bullets: ["Led F1TENTH integration on NVIDIA Jetson Orin Nano with ROS 2, GPU perception, and a ZED 2i stereo camera.", "Created an x86-to-ARM64 container build and deployment workflow and validated GPU and camera access on the physical vehicle.", "Contributed to SignSight, a CLIP-based traffic-sign system using visual templates and text prompts. Manuscript under review at CVIU."],
    tech: ["ROS 2", "OpenCV", "PyTorch", "Docker", "NVIDIA Jetson", "CLIP", "LiDAR", "ZED SDK"],
  },
];
