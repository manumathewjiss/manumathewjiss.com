export interface Research {
  id: number;
  title: string;
  description: string;
  conference?: string;
  venue?: string;
  date: string;
  link?: string;
  linkLabel?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
  github?: string;
  type: "conference" | "research" | "ongoing";
  advisor?: string;
  tags: string[];
}

export const research: Research[] = [
  {
    id: 7,
    title: "Endpoint-Sensitive Causal Audits of Mixture-of-Experts Safety",
    description:
      "Audited one-step routing interventions in OLMoE and Qwen3-MoE, separating a changed next token from attention-cache effects and comparing answer-prefix grades with complete-answer grades. In the reserved misinformation study, routing changes often rewrote later text but produced no complete-answer compliance-label changes. Anonymous submission under review at ICLR 2027.",
    conference: "ICLR 2027 (under review)",
    date: "August 2026",
    link: "https://openreview.net/forum?id=WKAeqAv0JU",
    linkLabel: "OpenReview submission",
    type: "ongoing",
    tags: ["Mixture of Experts", "OLMoE", "Qwen3", "Safety Evaluation", "Causal Interventions"],
  },
  {
    id: 1,
    title: "LIMFADD: LLM-Enabled Instagram Multi-Class Fake Account Detection",
    description:
      "Developed LIMFADD, an LLM-generated dataset for Instagram fake account detection enabling classification into real, spam, scam, and bot categories with 97% accuracy. Designed the data-collection and XAI-based validation pipeline; paper published at IEEE ISTAS 2025 with TechRxiv preprint.",
    conference: "IEEE ISTAS25",
    venue: "International Symposium on Technology and Society, Santa Clara University, CA",
    date: "September 2025 – April 2026",
    link: "https://www.techrxiv.org/doi/full/10.36227/techrxiv.174613142.27190162/v1",
    linkLabel: "Paper on TechRxiv",
    github: "https://github.com/manumathewjiss/LIMFADD",
    type: "conference",
    advisor: "Dr. Tapadhir Das, University of the Pacific",
    tags: ["Fake Account Detection", "LLM Augmentation", "XAI / LIME", "Deep Learning", "Instagram"],
  },
  {
    id: 2,
    title: "A Three Phase Pipeline for Sentiment, Toxicity, and Account Authenticity on Social Media Comments",
    description:
      "Written as a Graduate Research Assistant under Dr. Tapadhir Das. Developed a three-phase AI pipeline combining sentiment analysis, toxicity detection, and account authenticity classification using XGBoost and LIME, achieving 96.9% accuracy. Designed an end-to-end system linking comment sentiment with account-level risk profiling for bot, scam, spam, and real account detection. Paper published at IEEE SMC 2026.",
    conference: "IEEE SMC 2026",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics, Bellevue, WA",
    date: "December 2024 – May 2025",
    type: "conference",
    advisor: "Dr. Tapadhir Das, University of the Pacific",
    link: "https://www.researchgate.net/publication/410616302_A_Three-Phase_Pipeline_for_Sentiment_Toxicity_and_Account_Authenticity_on_Social_Media_Comments",
    linkLabel: "Paper on ResearchGate",
    secondaryLink: "https://www.ieeesmc2026.org",
    secondaryLinkLabel: "IEEE SMC 2026 (conference site)",
    github: "https://github.com/manumathewjiss/nlp-social-media-harmful-content-detection",
    tags: ["XGBoost", "LIME", "Sentiment", "Toxicity", "Authenticity", "Social Media"],
  },
  {
    id: 8,
    title: "Distinguishing Technical Problem Solving and General Discontent in Reddit Software Update Discussions",
    description: "Compared rules, TF-IDF/Naive Bayes, and transformer classifiers, with model error and class-wise analysis.",
    conference: "IEEE ICMLA 2026 (accepted)",
    date: "2026",
    type: "conference",
    tags: ["Python", "NLP", "Classification"],
  },
  {
    id: 3,
    title: "Purpose and Sentiment in Reddit Software-Update Discussions",
    description:
      "A three-paper research program separating technical problem solving from general dissatisfaction, examining what troubleshooting evidence posts contain, and studying how sentiment depends on speaker, conversation stage, text span, and analysis method. Built a public dashboard of author and community sentiment trajectories with Python, VADER, and Plotly.",
    date: "Summer 2025 – Present",
    type: "ongoing",
    advisor: "Dr. Solomon Berhe, University of the Pacific",
    link: "https://beamish-custard-f44097.netlify.app/research-open-text-sentimental/web/",
    linkLabel: "Open live dashboard",
    github: "https://github.com/manumathewjiss/Research-on-Software-Updates",
    secondaryLink: "https://github.com/SE4CPS/Research-on-Software-Updates",
    secondaryLinkLabel: "Earlier research repository",
    tags: ["Python", "VADER", "RoBERTa", "TextBlob", "scikit-learn", "Plotly", "Reddit API"],
  },
  {
    id: 4,
    title: "Template-Guided Vision–Language Modeling Towards Resilient Traffic Sign Recognition for Autonomous Vehicles",
    description: "Contributed to SignSight, a CLIP-based system using visual templates and text prompts to recognize manipulated traffic signs. Manuscript under review at Computer Vision and Image Understanding (CVIU).",
    conference: "CVIU (under review)",
    date: "August 2025 – Present",
    type: "ongoing",
    advisor: "Dr. Dongbin Lee, University of the Pacific",
    link: "https://openreview.net/forum?id=Uj7BvxrESp&noteId=JxcVGhoZYI",
    linkLabel: "OpenReview submission",
    secondaryLink: "https://f1tenth.org/",
    secondaryLinkLabel: "F1TENTH platform docs",
    tags: ["ROS 2", "Jetson Orin", "CLIP", "VLM", "Sensor Fusion", "Autonomous Racing"],
  },
  {
    id: 5,
    title: "AIMoodDiary: Hybrid Emotion Inference for Reflective Journaling and Mood Analytics",
    description:
      "Built an end-to-end affective journaling system integrating transformer-based emotion classification, constrained LLM diary generation, and longitudinal mood analytics. A deployed RoBERTa 3-class model reaches 74.6% accuracy and 74.4% macro-F1 on a balanced GoEmotions split (n = 5,421). The diary pipeline combines user keywords and generated text via 72/28 weighted fusion with lexical calibration, evaluated through a five-configuration ablation and fusion-weight sensitivity analysis. Deployed as a live, non-clinical reflective wellness platform; accepted at IEEE ICMLA 2026.",
    conference: "IEEE ICMLA 2026 (accepted)",
    date: "2025 – Present",
    type: "ongoing",
    link: "https://www.aimooddiary.com",
    linkLabel: "Live app: aimooddiary.com",
    github: "https://github.com/manumathewjiss/moodmirror-student-wellness-tracker",
    tags: ["Affective Computing", "RoBERTa", "GoEmotions", "LLM", "Hybrid Inference", "Mood Analytics"],
  },
  {
    id: 6,
    title: "Explainable Large Language Models for Cardiovascular Disease Detection: Opportunities, Challenges, and Ethical Considerations",
    description:
      "Single-author white paper using a mixed-method systematic review of 22 peer-reviewed articles plus thematic analysis to examine how Explainable AI (XAI) can address the black-box nature of LLMs in cardiovascular disease detection. Surveys SHAP- and LIME-based interpretability across EHR, ECG, and multimodal clinical pipelines, and synthesizes the technical, ethical, and adoption challenges for transparent, trustworthy clinical decision support.",
    venue: "University of the Pacific, Department of Computer Science",
    date: "Spring 2026",
    type: "research",
    link: "/Explainable_LLMs_CVD_White_Paper.pdf",
    linkLabel: "Read the white paper (PDF)",
    tags: ["Explainable AI", "LLMs", "Cardiovascular Disease", "SHAP / LIME", "Healthcare AI", "AI Ethics"],
  },
];
