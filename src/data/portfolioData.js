/**
 * Central Portfolio Data Configuration
 * ---------------------------------------------------------------------------
 * Populated with Atul Raj Singh's official resume details, profile portrait,
 * GitHub repositories, and LinkedIn profile.
 */

export const PROFILE_DATA = {
  name: 'Atul Raj Singh',
  firstName: 'ATUL RAJ',
  lastName: 'SINGH',
  monogram: 'ARS',
  eyebrow: 'KL UNIVERSITY • B.TECH CSE (LATERAL ENTRY)',
  roleTitle: 'Full Stack Developer | B.Tech CSE Student',
  typingRoles: [
    'FULL STACK DEVELOPER',
    'B.TECH CSE STUDENT @ KLU',
    'PYTHON & ML BUILDER',
    'REACT.JS & NODE.JS DEVELOPER',
  ],
  heroTagline:
    'Computer Science undergraduate building web applications and ML-integrated projects in Python and JavaScript — from real-time emotion detection to travel & academic platforms.',
  photoUrl: '/profile.jpg',
  aboutPhotoUrl: '/about-profile.png',
  aboutBio:
    'I am a Computer Science undergraduate (lateral entry, diploma background) at KL University building full-stack web applications and ML-integrated projects in Python and JavaScript — including Travelogix, a real-time face emotion detection system (Face Reaction), and a timetable & attendance tool for KL University students. Currently strengthening Data Structures & Algorithms and core CS fundamentals.',
  aboutHighlightCards: [
    {
      label: 'CURRENT EDUCATION',
      title: 'B.Tech CSE — KL University',
      subtitle: 'Lateral Entry • Expected 2029',
    },
    {
      label: 'PREVIOUS QUALIFICATION',
      title: 'Diploma in Computer Eng.',
      subtitle: 'Sir D.r Ms Gosavi Polytechnic • CGPA 8.5+/10',
    },
  ],
  currentlyWorkingOn: [
    'Strengthening Data Structures & Algorithms through daily practice.',
    "Building and publishing a Chrome extension for KL University's ERP timetable system for public student release.",
  ],
};

export const PRELOADER_DATA = {
  words: [
    { text: 'THE', highlight: false },
    { text: 'DEVELOPER', highlight: true },
    { text: 'WHO', highlight: false },
    { text: 'TURNS', highlight: false },
    { text: 'IDEAS', highlight: true },
    { text: 'INTO', highlight: false },
    { text: 'SOFTWARE', highlight: true },
  ],
};

export const STATS_DATA = [
  {
    value: '12',
    suffix: '+',
    label: 'PROJECTS BUILT',
  },
  {
    value: '28',
    suffix: '+',
    label: 'MERGED OPEN-SOURCE PRs',
  },
  {
    value: '8.5',
    suffix: '+',
    label: 'DIPLOMA CGPA / 10',
  },
  {
    value: '01',
    suffix: ' MO',
    label: 'INDUSTRY INTERNSHIP',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'travelogix',
    number: '01',
    featured: true,
    title: 'Travelogix',
    category: 'FEATURED FULL-STACK PROJECT',
    subtitle: 'A Travel Booking Website',
    description:
      'A full-stack travel booking web platform enabling users to discover destinations, explore curated travel packages, compare itineraries, and manage trip reservations with a responsive UI and structured backend persistence.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'Python', 'Django'],
    highlights: [
      'Destination discovery with dynamic package cards & itinerary previews',
      'End-to-end trip booking & database persistence workflow',
      'Responsive desktop, tablet, and mobile layout built for seamless browsing',
    ],
    githubUrl: 'https://github.com/mratulsingh09',
    liveDemoUrl: 'https://github.com/mratulsingh09',
    isPlaceholderLinks: false,
    previewType: 'travelogix',
  },
  {
    id: 'face-reaction',
    number: '02',
    featured: false,
    title: 'Face Reaction',
    category: 'COMPUTER VISION & ML',
    subtitle: 'Real-Time Face Emotion Detection',
    description:
      'Built a real-time face emotion detection application in Python that detects faces with YuNet and classifies emotions using ONNX models (FERPlus and a Vision Transformer) combined into a single inference pipeline.',
    techStack: ['Python', 'ONNX Runtime', 'YuNet', 'FERPlus', 'Vision Transformer'],
    highlights: [
      'Real-time face detection powered by YuNet',
      'Dual-model emotion classification using FERPlus & Vision Transformer ONNX weights',
      'Unified single-pipeline inference optimized for live webcam streams',
    ],
    githubUrl: 'https://github.com/mratulsingh09/face-reaction',
    liveDemoUrl: 'https://github.com/mratulsingh09/face-reaction',
    isPlaceholderLinks: false,
    previewType: 'vision',
  },
  {
    id: 'klu-timetable',
    number: '03',
    featured: false,
    title: 'KLU Academic Timetable',
    category: 'WEB TOOL & CHROME EXTENSION',
    subtitle: 'KL University Student Utility',
    description:
      'Built a JavaScript web tool for KL University students that consolidates their class timetable, attendance percentage, and academic data in one clean view — now expanding into a public KLU ERP Chrome extension.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'Chrome Extension'],
    highlights: [
      'Unified timetable schedule and attendance percentage tracking',
      'Designed specifically for KL University academic workflows',
      'Active Chrome extension integration for KLU ERP timetable',
    ],
    githubUrl: 'https://github.com/mratulsingh09/Klu-Academic-time-table',
    liveDemoUrl: 'https://github.com/mratulsingh09/Klu-Academic-time-table',
    isPlaceholderLinks: false,
    previewType: 'timetable',
  },
  {
    id: 'procpulse-ai',
    number: '04',
    featured: false,
    title: 'ProcPulse AI',
    category: 'ARTIFICIAL INTELLIGENCE',
    subtitle: 'Python AI Application',
    description:
      'Developed an AI-focused project in Python designed for intelligent workflow processing and automation, published as an open repository on GitHub.',
    techStack: ['Python', 'LLM APIs', 'REST API'],
    highlights: [
      'Modular Python architecture focused on AI capabilities',
      'Structured for API-driven inference and extensibility',
    ],
    githubUrl: 'https://github.com/mratulsingh09/procpulse-ai',
    liveDemoUrl: 'https://github.com/mratulsingh09/procpulse-ai',
    isPlaceholderLinks: false,
    previewType: 'ai',
  },
  {
    id: 'pro-mailer',
    number: '05',
    featured: false,
    title: 'Pro Mailer',
    category: 'WEB UTILITY',
    subtitle: 'Multi-Recipient Messaging Tool',
    description:
      'Built a streamlined mailing tool that lets a user compose and send a single message cleanly to many recipients at the same time.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Clean recipient list handling and single-compose workflow',
      'Lightweight browser interface for fast outreach',
    ],
    githubUrl: 'https://github.com/mratulsingh09/Pro-mailer',
    liveDemoUrl: 'https://github.com/mratulsingh09/Pro-mailer',
    isPlaceholderLinks: false,
    previewType: 'mailer',
  },
  {
    id: 'dataforge',
    number: '06',
    featured: false,
    title: 'DataForge',
    category: 'FRONTEND ARCHITECTURE',
    subtitle: 'Future Data Storage Interface',
    description:
      'Built a modern front-end demo website focused on structured data storage concepts and clean user interaction flows for future-ready datasets.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Clean dark-themed responsive UI layout',
      'Structured sections highlighting data organization workflows',
    ],
    githubUrl: 'https://github.com/mratulsingh09/DataForge-Forge-Your-Data-Future',
    liveDemoUrl: 'https://github.com/mratulsingh09/DataForge-Forge-Your-Data-Future',
    isPlaceholderLinks: false,
    previewType: 'data',
  },
  {
    id: 'nyayasearch',
    number: '07',
    featured: false,
    title: 'NyayaSearch',
    category: 'RAG & LEGAL TECH',
    subtitle: 'Indian Supreme Court RAG Explorer',
    description:
      'A Retrieval-Augmented Generation (RAG) research assistant for searching Indian Supreme Court judgments with cited source cases, powered by vector search and LLMs.',
    techStack: ['FastAPI', 'ChromaDB', 'Ollama', 'Google Gemini', 'React', 'Supabase'],
    highlights: [
      'Semantic vector search over Supreme Court judgments with ChromaDB',
      'Grounded, source-cited answers via Ollama and Google Gemini',
      'Full-stack React frontend backed by FastAPI and Supabase',
    ],
    githubUrl: 'https://github.com/mratulsingh09/nyayasearch',
    liveDemoUrl: 'https://github.com/mratulsingh09/nyayasearch',
    isPlaceholderLinks: false,
    previewType: 'ai',
  },
  {
    id: 'sentinelapi',
    number: '08',
    featured: false,
    title: 'SentinelAPI',
    category: 'API SECURITY & REAL-TIME',
    subtitle: 'API Rate-Limiter & Threat Detector',
    description:
      'An intelligent API rate-limiter, threat detector, and real-time traffic simulator with live monitoring dashboards built for exploring API security patterns.',
    techStack: ['Node.js', 'Express', 'Socket.IO', 'SQLite', 'React', 'Tailwind'],
    highlights: [
      'Real-time traffic simulation and live threat alerts via Socket.IO',
      'Adaptive rate-limiting rules with persistent SQLite logging',
      'Interactive React + Tailwind monitoring dashboard',
    ],
    githubUrl: 'https://github.com/mratulsingh09/sentinelapi',
    liveDemoUrl: 'https://github.com/mratulsingh09/sentinelapi',
    isPlaceholderLinks: false,
    previewType: 'data',
  },
  {
    id: 'personal-expense-tracker',
    number: '09',
    featured: false,
    title: 'Personal Expense Tracker',
    category: 'FULL-STACK WEB APP',
    subtitle: 'Deployed Expense Tracking Tool',
    description:
      'A web application for tracking personal expenses and managing spending categories, deployed live on Vercel with a clean JavaScript frontend.',
    techStack: ['JavaScript', 'React', 'Vercel'],
    highlights: [
      'Deployed live on Vercel for instant access',
      'Clean interface for logging and reviewing expenses',
    ],
    githubUrl: 'https://github.com/mratulsingh09/personal-expense-tracker',
    liveDemoUrl: 'https://frontend-mratulsingh09.vercel.app',
    isPlaceholderLinks: false,
    previewType: 'data',
  },
  {
    id: 'wasm-trace',
    number: '10',
    featured: false,
    title: 'Wasm-trace',
    category: 'DEVELOPER TOOLING',
    subtitle: 'TypeScript Tracing Project',
    description:
      'An open-source TypeScript project exploring WebAssembly tracing and runtime developer tooling, published on GitHub.',
    techStack: ['TypeScript', 'WebAssembly'],
    highlights: [
      'Built in TypeScript for type-safe tooling',
      'Open-source repository available on GitHub',
    ],
    githubUrl: 'https://github.com/mratulsingh09/Wasm-trace',
    liveDemoUrl: 'https://github.com/mratulsingh09/Wasm-trace',
    isPlaceholderLinks: false,
    previewType: 'data',
  },
  {
    id: 'hisaably',
    number: '11',
    featured: false,
    title: 'Hisaably',
    category: 'WEB APPLICATION',
    subtitle: 'TypeScript Application',
    description:
      'A TypeScript web application hosted publicly on GitHub, built as part of ongoing full-stack development work.',
    techStack: ['TypeScript', 'JavaScript'],
    highlights: [
      'Structured TypeScript codebase on GitHub',
      'Part of active open-source portfolio',
    ],
    githubUrl: 'https://github.com/mratulsingh09/Hisaably',
    liveDemoUrl: 'https://github.com/mratulsingh09/Hisaably',
    isPlaceholderLinks: false,
    previewType: 'data',
  },
  {
    id: 'glowblock',
    number: '12',
    featured: false,
    title: 'GlowBlock',
    category: 'JAVASCRIPT PROJECT',
    subtitle: 'Interactive Web Project',
    description:
      'A JavaScript project published publicly on GitHub exploring clean UI and interactive browser functionality.',
    techStack: ['JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Lightweight JavaScript implementation',
      'Publicly available source code on GitHub',
    ],
    githubUrl: 'https://github.com/mratulsingh09/glowblock',
    liveDemoUrl: 'https://github.com/mratulsingh09/glowblock',
    isPlaceholderLinks: false,
    previewType: 'data',
  },
];

export const EXPERIENCE_DATA = [
  {
    number: '01',
    role: 'Software Development Intern',
    company: 'Arrow Academy, Mumbai',
    duration: '1-Month Internship',
    description:
      'Contributed to full-stack and frontend web builds using modern JavaScript and real-time backend tooling.',
    bullets: [
      'Built a real-time web chat application using HTML, CSS, JavaScript, Node.js, and Firebase.',
      'Developed additional web utilities including a Pomodoro timer and a lightweight interactive UI project to sharpen front-end fundamentals.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Firebase'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'JavaScript • Python • C# • PHP • HTML / CSS',
    description:
      'Strong polyglot foundation spanning web scripting, object-oriented programming, server-side logic, and AI/ML pipelines.',
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    subtitle: 'React.js • Node.js • FastAPI • Django • Bootstrap • .NET • scikit-learn',
    description:
      'Building reactive frontends, RESTful backend services, responsive Bootstrap layouts, and machine learning workflows.',
  },
  {
    id: 'databases',
    title: 'Databases & Infrastructure',
    subtitle: 'MySQL • PostgreSQL • Firebase • Docker • Git / GitHub',
    description:
      'Designing relational schemas, managing real-time Firebase sync, containerizing apps with Docker, and collaborating with Git.',
  },
  {
    id: 'specializations',
    title: 'Applied Engineering & APIs',
    subtitle: 'REST API Design • Chrome Extensions • Android • LLM APIs (Groq, OpenRouter)',
    description:
      'Integrating LLM inference APIs, shipping browser extensions for university workflows, and developing mobile & API-driven tools.',
  },
];

export const TECH_STACK = [
  { name: 'HTML', category: 'Markup', accent: '#ff5733' },
  { name: 'CSS', category: 'Styling', accent: '#38bdf8' },
  { name: 'JavaScript', category: 'Language', accent: '#facc15' },
  { name: 'React.js', category: 'Frontend', accent: '#22d3ee' },
  { name: 'Bootstrap', category: 'UI Framework', accent: '#a855f7' },
  { name: 'PHP', category: 'Backend', accent: '#818cf8' },
  { name: 'MySQL', category: 'Database', accent: '#fb923c' },
];

export const ADDITIONAL_TECH_TAGS = [
  'Python',
  'C#',
  'Node.js',
  'FastAPI',
  'Django',
  '.NET',
  'scikit-learn',
  'ONNX Runtime',
  'PostgreSQL',
  'Firebase',
  'Docker',
  'Git / GitHub',
  'Chrome Extensions',
  'Android Dev',
  'REST APIs',
  'Groq & OpenRouter',
];

export const EDUCATION_TIMELINE = [
  {
    number: '01',
    period: '2ND YEAR — EXPECTED 2029',
    degree: 'B.Tech in Computer Science & Engineering (Lateral Entry)',
    institution: 'KL University',
    status: 'Currently Pursuing',
    description:
      'Pursuing Computer Science & Engineering with active focus on Data Structures & Algorithms, core CS fundamentals, full-stack web engineering, and applied AI/ML projects.',
    tags: ['KL University', 'B.Tech CSE', 'Lateral Entry', 'DSA & Core CS'],
  },
  {
    number: '02',
    period: '2023 – 2026',
    degree: 'Diploma in Computer Engineering',
    institution: 'Sir D.r Ms Gosavi Polytechnic Institute',
    status: 'CGPA: 8.5+ / 10',
    description:
      'Completed Computer Engineering diploma with 8.5+ CGPA, building a strong practical foundation in software development, web technologies, databases, and engineering problem-solving.',
    tags: ['Computer Engineering', 'CGPA 8.5+ / 10', 'Web & Databases', '2023–2026'],
  },
];

export const CONTACT_DATA = {
  email: 'arajsingh619@gmail.com',
  phone: '+91 8581915164',
  githubUrl: 'https://github.com/mratulsingh09',
  githubLabel: 'github.com/mratulsingh09',
  linkedinUrl: 'https://www.linkedin.com/in/atul-raj-singh/',
  linkedinLabel: 'linkedin.com/in/atul-raj-singh',
  location: 'KL University • India',
  availability: 'Open to Software Engineering Internships & Full Stack Projects',
};
