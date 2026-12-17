export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  category: "AI & Vision" | "Backend" | "Full-Stack" | "Mobile";
  metric: string;
  stack: string[];
  details: string[];
  githubUrl: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
}

export const PROFILE = {
  name: "Aditya Pawar",
  shortName: "Aditya",
  role: "AI, Computer Vision & Full-Stack Engineer",
  location: "Pune, India",
  email: "adityapawar1378@gmail.com",
  phone: "+91 9049030225",
  whatsappNumber: "919049030225",
  github: "https://github.com/Aditya-Pawar00",
  linkedin: "https://www.linkedin.com/in/aditya~pawar",
  bio: "B.E. AI & Data Science student (2028) building low-latency FastAPI systems, real-time YOLOv8/MediaPipe vision pipelines, and full-stack web & mobile products.",
  education: {
    degree: "B.E. in Artificial Intelligence & Data Science",
    institution: "Jai Hind College of Engineering, Pune (SPPU)",
    period: "2024 – 2028",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "unified-trading-backend",
    title: "Unified Trading & Analytics Backend",
    summary:
      "Consolidated three Python trading apps into one modular FastAPI + WebSockets core with a 25 RPS rate limiter.",
    category: "Backend",
    metric: "-66% RAM • -38% Latency",
    stack: ["Python", "FastAPI", "WebSockets", "AsyncIO"],
    details: [
      "Merged execution bot, market screener, and options dashboard into a single FastAPI service.",
      "Implemented a 25 RPS rate limiter reducing memory usage from 490 MB to 165 MB (-66%) and improving response latency by 38%.",
    ],
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "kisansetu",
    title: "KisanSetu",
    summary:
      "Bilingual (Marathi/English) platform tracking live crop prices across 76 Maharashtra APMC mandis with automated 1.05% fee billing.",
    category: "Full-Stack",
    metric: "76 APMC Mandis",
    stack: ["Python", "FastAPI", "Tailwind CSS", "SQLite"],
    details: [
      "Tracks live auction rates across 76 APMC mandis in Maharashtra with Marathi and English support.",
      "Automates farmer auction slips calculating the 1.05% market fee with instant WhatsApp receipt sharing.",
    ],
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "bharatlens-pro",
    title: "BharatLens Pro",
    summary:
      "Full-stack state-level Indian demographic analytics dashboard paired with a PostgreSQL chatbot and Wikipedia fallback.",
    category: "Full-Stack",
    metric: "Next.js + PostgreSQL",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Recharts"],
    details: [
      "Interactive Next.js and Recharts dashboard to visualize and compare state-level demographic metrics across India.",
      "Python assistant querying PostgreSQL directly for state statistics with a Wikipedia API fallback.",
    ],
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "air-writing-yolo",
    title: "Live Air Writing AI & YOLOv8 Vision",
    summary:
      "Webcam air-drawing tool tracking 21 MediaPipe hand landmarks alongside a custom YOLOv8 gesture recognition model.",
    category: "AI & Vision",
    metric: "85%+ Confidence",
    stack: ["Python", "OpenCV", "MediaPipe", "YOLOv8"],
    details: [
      "Tracks 21 hand landmarks in real time with stroke smoothing on a digital canvas.",
      "Custom YOLOv8 model trained on Google Colab detecting Rock-Paper-Scissors gestures at 85%+ confidence.",
    ],
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "moodlens",
    title: "MoodLens",
    summary:
      "Offline-first Flutter journaling app combining Hive local storage with Google Gemini API sentiment analytics.",
    category: "Mobile",
    metric: "Offline-First + Gemini",
    stack: ["Flutter", "Dart", "Gemini API", "Hive"],
    details: [
      "Persists journal entries offline-first using Hive NoSQL for instant mobile responsiveness.",
      "Uses Google Gemini API to analyze emotional sentiment and plot longitudinal mood trends.",
    ],
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "LLM Quality Assurance Analyst",
    org: "CrowdGen (Freelance)",
    period: "Sep 2026 – Present",
    location: "Remote",
    summary:
      "Validate LLM and speech datasets, transcribe multi-speaker audio with overlap tags, and audit OCR text for PII/PHI compliance.",
  },
  {
    role: "Data Science Intern",
    org: "iStudio",
    period: "Sep 2026 – Present",
    location: "Remote",
    summary:
      "3-month applied program focused on exploratory data analysis, ML workflows, and end-to-end project delivery.",
  },
  {
    role: "Artificial Intelligence Intern",
    org: "Internship Studio",
    period: "Aug 2026 – Sep 2026",
    location: "Remote",
    summary:
      "Completed a 5-week internship applying core AI concepts, model training, and Python problem-solving.",
  },
];

export const HIGHLIGHTS = [
  "Smart India Hackathon (SIH) 2026",
  "Gemini Student Ambassador Shortlist '26",
  "GDG DevFest 2026",
  "AWS SDK for Python (CodeSignal)",
  "NPTEL Cloud & Blockchain",
];

export const SKILL_CATEGORIES = [
  {
    title: "AI & Computer Vision",
    items: ["Python", "YOLOv8", "OpenCV", "MediaPipe", "Gemini API", "LLMs", "RAG"],
  },
  {
    title: "Backend & Data",
    items: ["FastAPI", "SQLAlchemy", "WebSockets", "REST APIs", "PostgreSQL", "SQLite", "Hive"],
  },
  {
    title: "Frontend & Mobile",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Flutter", "Dart", "Three.js"],
  },
];
