export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: "AI & Vision" | "Full-Stack" | "Systems & Trading" | "Mobile & IoT";
  date: string;
  stack: string[];
  highlights: string[];
  metrics?: { label: string; value: string }[];
  interactiveType?: "airwrite" | "trading" | "kisansetu";
  featured?: boolean;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  type: "Work" | "Internship" | "Freelance" | "Hackathon & Community";
  location: string;
  bullets: string[];
  tags: string[];
}

export const PROFILE = {
  name: "Aditya Pawar",
  handle: "Aditya-Pawar00",
  freelanceHandle: "@AdisGod",
  location: "Pune, Maharashtra, India",
  email: "adityapawar1378@gmail.com",
  phone: "+91 9049030225",
  whatsappNumber: "919049030225",
  github: "https://github.com/Aditya-Pawar00",
  linkedin: "https://www.linkedin.com/in/aditya~pawar",
  education: {
    degree: "B.E. in Artificial Intelligence & Data Science",
    college: "Jai Hind College of Engineering, Pune (SPPU)",
    period: "2024 – 2028",
  },
  roles: [
    "AI & Computer Vision Engineer",
    "FastAPI & Systems Architect",
    "Full-Stack & IoT Builder",
    "LLM Data & QA Specialist",
  ],
  heroMetrics: [
    { label: "APMC Mandis Tracked", value: "76+", accent: "amber" },
    { label: "Backend RAM Cut", value: "-66%", accent: "cyan" },
    { label: "Latency Boost", value: "+38%", accent: "emerald" },
    { label: "YOLOv8 Confidence", value: "85%+", accent: "amber" },
  ] as const,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "air-writing-yolo",
    title: "Live Air Writing AI & YOLOv8 Gesture Game",
    tagline:
      "Real-time webcam air-canvas tracking 21 hand landmarks + custom YOLOv8 Rock-Paper-Scissors vision engine.",
    category: "AI & Vision",
    date: "Sep 2026",
    stack: ["Python", "OpenCV", "Google MediaPipe", "YOLOv8", "NumPy", "Google Colab"],
    highlights: [
      "Tracked 21 hand landmarks via MediaPipe with exponential stroke smoothing for crisp zero-touch drawing.",
      "Trained a custom YOLOv8 gesture model on Google Colab achieving 85%+ live inference confidence.",
    ],
    metrics: [
      { label: "Hand Landmarks", value: "21 pts" },
      { label: "Detection Conf.", value: "85%+" },
    ],
    interactiveType: "airwrite",
    featured: true,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "unified-trading-backend",
    title: "Unified Trading & Analytics Backend",
    tagline:
      "Consolidated three Python trading apps into one high-throughput FastAPI + WebSockets core with token-bucket rate limiting.",
    category: "Systems & Trading",
    date: "Sep 2026",
    stack: ["Python", "FastAPI", "WebSockets", "AsyncIO", "REST APIs"],
    highlights: [
      "Merged execution bot, market screener, and options dashboard into a single modular FastAPI service.",
      "Engineered a 25 RPS rate limiter that slashed memory footprint by 66% (490 MB → 165 MB) and improved response latency by 38%.",
    ],
    metrics: [
      { label: "RAM Reduction", value: "490 → 165 MB" },
      { label: "Latency Gain", value: "-38%" },
      { label: "Rate Limiter", value: "25 RPS" },
    ],
    interactiveType: "trading",
    featured: true,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "kisansetu",
    title: "KisanSetu — Bilingual APMC Mandi PWA",
    tagline:
      "Live Marathi/English crop price tracker across 76 Maharashtra APMC mandis with instant 1.05% market-fee billing & WhatsApp receipts.",
    category: "Full-Stack",
    date: "Sep 2026",
    stack: ["Python", "FastAPI", "Tailwind CSS", "SQLite", "PWA", "Render"],
    highlights: [
      "Built a bilingual (Marathi / English) Progressive Web App tracking real-time auction rates across 76 APMC mandis.",
      "Automated farmer auction slips computing the exact 1.05% market fee with 1-tap WhatsApp receipt sharing.",
    ],
    metrics: [
      { label: "APMC Mandis", value: "76 Live" },
      { label: "Market Fee Calc", value: "1.05%" },
    ],
    interactiveType: "kisansetu",
    featured: true,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "bharatlens-pro",
    title: "BharatLens Pro",
    tagline:
      "Full-stack Indian demographic intelligence dashboard paired with a PostgreSQL-backed chatbot & Wikipedia fallback.",
    category: "Full-Stack",
    date: "Sep 2026",
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Recharts", "SQLAlchemy"],
    highlights: [
      "Designed interactive state-level demographic visualization and comparison views using Next.js and Recharts.",
      "Built a hybrid Python query assistant that answers state metrics from PostgreSQL and falls back to Wikipedia API.",
    ],
    metrics: [
      { label: "Stack", value: "Next + FastAPI" },
      { label: "DB", value: "PostgreSQL" },
    ],
    featured: false,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "dual-ai-vision",
    title: "Dual AI Vision & Voice Feedback System",
    tagline:
      "Multi-model surveillance pipeline combining FaceNet identity verification with YOLO mask & gesture detection.",
    category: "AI & Vision",
    date: "2026",
    stack: ["Python", "FaceNet", "Ultralytics YOLO", "OpenCV", "TTS Voice"],
    highlights: [
      "Paired FaceNet facial embeddings with live YOLO mask/gesture inference in a unified frame pipeline.",
      "Triggered real-time spoken audio feedback on recognition and safety compliance events.",
    ],
    featured: false,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "moodlens",
    title: "MoodLens — Offline-First Gemini Journal",
    tagline:
      "Flutter mobile journal storing encrypted local entries in Hive while running Gemini API sentiment analytics.",
    category: "Mobile & IoT",
    date: "Sep 2026",
    stack: ["Flutter", "Dart", "Google Gemini API", "Hive (NoSQL)"],
    highlights: [
      "Engineered offline-first persistence with Hive NoSQL for instant local journaling without network lag.",
      "Integrated Google Gemini API to classify emotional sentiment and plot longitudinal mood curves.",
    ],
    featured: false,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "sos-wearable-iot",
    title: "Emergency SOS Wearable & Embedded Suite",
    tagline:
      "Cellular GNSS SOS wearable architecture built around Nordic nRF9160 SiP alongside Arduino automation & smart traffic control.",
    category: "Mobile & IoT",
    date: "2026",
    stack: ["Nordic nRF9160 SiP", "GNSS", "LTE-M / NB-IoT", "Arduino", "C"],
    highlights: [
      "Architected low-power Emergency SOS wearable hardware pairing GNSS positioning with LTE-M/NB-IoT telemetry.",
      "Built companion embedded prototypes for Arduino Home Automation and Smart Traffic Light Control.",
    ],
    featured: false,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
  {
    id: "campus-notes-core-cs",
    title: "campus-notes-app & Core CS Systems",
    tagline:
      "FastAPI mobile notes backend plus multithreaded Java (JDK 26) stock monitor, JDBC EMS, and MySQL real-estate engine.",
    category: "Systems & Trading",
    date: "2025 – 2026",
    stack: ["FastAPI", "Java (JDK 26)", "JDBC", "MySQL", "MongoDB", "Multithreading"],
    highlights: [
      "Built campus-notes-app FastAPI REST backend tailored for seamless mobile client synchronization.",
      "Implemented concurrent Java stock monitoring, JDBC Employee Management, ATM simulation, and Python/MySQL Real Estate tooling.",
    ],
    featured: false,
    githubUrl: "https://github.com/Aditya-Pawar00",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "crowdgen-qa",
    role: "LLM Quality Assurance Analyst & AI Data Contributor",
    org: "CrowdGen (Appen) • Outlier • Alignerr • Maven • test IO",
    period: "Sep 2026 – Present",
    type: "Work",
    location: "Remote",
    bullets: [
      "Review, format, and audit training datasets for Large Language Models (LLMs) and speech recognition pipelines.",
      "Transcribe multi-speaker audio with speaker labels, timestamps, and overlap tags; validate dense OCR layouts and filter PII/PHI.",
      "Execute frontend QA bug reproduction, multimodal data annotation, and model evaluation across global AI platforms.",
    ],
    tags: ["LLM Auditing", "Multi-Speaker Audio", "OCR Validation", "PII/PHI", "QA Testing"],
  },
  {
    id: "istudio-ds",
    role: "Data Science Intern",
    org: "iStudio",
    period: "Sep 2026 – Present",
    type: "Internship",
    location: "Remote",
    bullets: [
      "Completing an intensive 3-month applied program in exploratory data analysis, ML workflows, and end-to-end project delivery.",
    ],
    tags: ["Data Analysis", "ML Workflows", "Python"],
  },
  {
    id: "internship-studio-ai",
    role: "Artificial Intelligence Intern",
    org: "Internship Studio",
    period: "Aug 2026 – Sep 2026",
    type: "Internship",
    location: "Remote",
    bullets: [
      "Completed a 5-week hands-on internship applying core AI algorithms, model training, and Python problem-solving to real assignments.",
    ],
    tags: ["AI Concepts", "Model Training", "Python"],
  },
  {
    id: "adisgod-freelance",
    role: "Freelance AI & Full-Stack Developer",
    org: "Fiverr & Freelancer.com (@AdisGod)",
    period: "2025 – Present",
    type: "Freelance",
    location: "Global Remote",
    bullets: [
      "Delivering custom computer vision prototypes, FastAPI backends, web interfaces, and creative technical design for clients.",
    ],
    tags: ["Computer Vision", "FastAPI", "Web Apps", "UI Design"],
  },
  {
    id: "sih-gemini-gdg",
    role: "Hackathons & Developer Community",
    org: "SIH 2026 • Gemini Student Ambassador • GDG DevFest 2026",
    period: "2026",
    type: "Hackathon & Community",
    location: "Pune & National",
    bullets: [
      "Competed in Smart India Hackathon (SIH) 2026 with technical proposals for ORCA and AI-Powered Mobile Urban Intelligence.",
      "Shortlisted for the Gemini Student Ambassador Program 2026 and actively engaged with Google Developer Group (GDG) DevFest 2026.",
    ],
    tags: ["SIH 2026", "ORCA", "Gemini Ambassador", "GDG DevFest"],
  },
];

export const SKILL_GROUPS = [
  {
    id: "ai-cv",
    label: "AI & Computer Vision",
    accent: "cyan",
    items: [
      "YOLOv8 / Ultralytics",
      "OpenCV",
      "Google MediaPipe",
      "FaceNet",
      "RAG Architectures",
      "Google Gemini API",
      "Large Language Models",
      "NumPy",
    ],
  },
  {
    id: "backend",
    label: "Backend & Systems",
    accent: "amber",
    items: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "WebSockets",
      "REST APIs",
      "Node.js",
      "Java (JDK 26)",
      "C",
    ],
  },
  {
    id: "frontend",
    label: "Web, 3D & Mobile",
    accent: "emerald",
    items: [
      "Next.js",
      "React.js",
      "Three.js",
      "Tailwind CSS",
      "Flutter & Dart",
      "PWAs",
      "HTML5 / CSS3",
      "JavaScript",
    ],
  },
  {
    id: "data-cloud",
    label: "Databases, Cloud & QA",
    accent: "cyan",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Hive (NoSQL)",
      "AWS SDK (Python)",
      "Git & GitHub",
      "Render / Vercel",
      "PII/PHI Auditing",
    ],
  },
] as const;

export const CERTIFICATIONS = [
  { name: "Cloud Computing", issuer: "NPTEL / SWAYAM" },
  { name: "Blockchain Applications", issuer: "NPTEL / SWAYAM" },
  { name: "Remote Sensing Data Analytics", issuer: "NPTEL / SWAYAM" },
  { name: "Introduction to AWS SDK for Python", issuer: "CodeSignal (Aug 2026)" },
  { name: "Certified in Internship Aptitude Test", issuer: "Assessment Credential" },
];

export const MARQUEE_TOKENS = [
  "FASTAPI",
  "YOLOV8",
  "NEXT.JS",
  "THREE.JS",
  "OPENCV",
  "MEDIAPIPE",
  "GEMINI API",
  "RAG PIPELINES",
  "FLUTTER",
  "POSTGRESQL",
  "WEBSOCKETS",
  "NRF9160 IOT",
  "JAVA JDK 26",
  "FACENET",
];
