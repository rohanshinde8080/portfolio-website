/**
 * Single source of truth for portfolio content.
 * Every fact here was extracted from Rohan's public profiles:
 * GitHub (@rohanshinde8080 + repo READMEs), LinkedIn, LeetCode, HackerRank,
 * and his existing portfolio README. No placeholder/fake data.
 */

export const profile = {
  name: 'Rohan Sanjay Shinde',
  shortName: 'Rohan Shinde',
  initials: 'RS',
  title: 'MCA Student · Full-Stack & AI Engineer',
  location: 'Shirdi, Maharashtra, India',
  email: 'rohanshinde8008@gmail.com',
  phone: '+91 80803 29064',
  phoneHref: 'tel:+918080329064',
  bio:
    'MCA student at Sanjivani University building practical AI systems — Retrieval-Augmented Generation (RAG) assistants, GraphRAG platforms and robust FastAPI backends — alongside modern, interactive web experiences.',
  quote: 'Success is not luck — it is a game of patience and hard work.',
  roles: [
    'Full-Stack Developer',
    'RAG & AI Engineer',
    'Python Specialist',
    'MCA Scholar · Sanjivani University',
    'Backend Systems Builder',
  ],
  socials: {
    github: 'https://github.com/rohanshinde8080',
    linkedin: 'https://www.linkedin.com/in/rohan-shinde-9ba59b361',
    leetcode: 'https://leetcode.com/u/Rohanshinde8080/',
    hackerrank: 'https://www.hackerrank.com/profile/rohanshinde8008',
    codechef: 'https://www.codechef.com/users/rohanshinde80',
    instagram: 'https://www.instagram.com/rohanshinde_80',
  },
  stats: [
    { value: '212', label: 'LeetCode problems solved' },
    { value: '13', label: 'Public GitHub repositories' },
    { value: '6+', label: 'Live deployed projects' },
    { value: '3', label: 'HackerRank certifications' },
  ],
} as const

export interface Project {
  id: string
  num: string
  title: string
  tag: string
  category: 'AI Systems' | 'Web Apps' | 'ML / Experiments'
  description: string
  tech: string[]
  repo: string
  live?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'finance-ai-rag',
    num: '01',
    title: 'FinanceAI — Financial RAG Assistant',
    tag: 'MCA Final-Year Project',
    category: 'AI Systems',
    description:
      'A domain-specific financial assistant for RBI, SEBI, IRDAI and tax documents. Dual-vector architecture: PostgreSQL + pgvector as the durable record and a FAISS in-memory cache for sub-10ms semantic search — with page-level citations and a Tavily web-search fallback to official sources.',
    tech: ['FastAPI', 'React', 'PostgreSQL · pgvector', 'FAISS', 'Gemini', 'Tavily'],
    repo: 'https://github.com/rohanshinde8080/finance-ai-rag',
    live: 'https://frontend-eta-nine-64.vercel.app',
    featured: true,
  },
  {
    id: 'ayunova',
    num: '02',
    title: 'AYUNOVA — IP-Sakti Sahayak',
    tag: 'Smart India Hackathon 2026 · SIH26045',
    category: 'AI Systems',
    description:
      'An AI copilot and GraphRAG platform for Ayurveda intellectual-property, patentability (Patents Act §3(p)/§3(e)) and regulatory compliance — built for the Ministry of Ayush & AIIA problem statement. Hybrid Neo4j GraphRAG + pgvector retrieval with multi-agent legal search.',
    tech: ['FastAPI', 'React 18', 'TypeScript', 'Neo4j GraphRAG', 'Neon PostgreSQL', 'Tavily'],
    repo: 'https://github.com/rohanshinde8080/ayunova-ip-sahayak',
    live: 'https://ayunova-ip-sahayak.vercel.app',
    featured: true,
  },
  {
    id: 'hr-policy-assistant',
    num: '03',
    title: 'AI HR Policy Assistant',
    tag: 'Production RAG System',
    category: 'AI Systems',
    description:
      'Enterprise HR chatbot that answers policy questions from company documents using RAG — Sentence Transformers + FAISS retrieval grounded through Google Gemini, served by a FastAPI backend with an admin portal for live document vectorisation and employee analytics.',
    tech: ['Python', 'FastAPI', 'FAISS', 'Sentence Transformers', 'Gemini AI', 'MySQL / TiDB'],
    repo: 'https://github.com/rohanshinde8080/HR-policy-assistant',
    live: 'https://hr-policy-assistant-eight.vercel.app',
  },
  {
    id: 'shivrajya-cinematic',
    num: '04',
    title: 'Shivrajya Cinematic',
    tag: 'Immersive 3D Experience',
    category: 'Web Apps',
    description:
      'A cinematic, scroll-driven historical experience celebrating Chhatrapati Shivaji Maharaj and the journey of Swarajya — interactive forts journey, Swarajya map, battle strategy sections and chapter-based navigation with atmospheric particles and transitions.',
    tech: ['TypeScript', 'WebGL', 'Scroll Animation', 'Vercel'],
    repo: 'https://github.com/rohanshinde8080/shivrajya-cinematic',
    live: 'https://shivrajya-cinematic-nine.vercel.app',
  },
  {
    id: 'handwritten-digit-recognition',
    num: '05',
    title: 'Handwritten Digit Recognition',
    tag: 'Deep Learning · CNN',
    category: 'ML / Experiments',
    description:
      'End-to-end CNN web app (TensorFlow/Keras + Flask) that recognises handwritten digits 0–9 — draw in the browser or upload a photo; adaptive thresholding and centre-of-mass alignment feed a model reporting ~99.3% MNIST test accuracy with a live probability breakdown. Accuracy per project README.',
    tech: ['Python', 'TensorFlow', 'CNN', 'Flask', 'OpenCV'],
    repo: 'https://github.com/rohanshinde8080/handwritten-digit-recognition',
    live: 'https://handwritten-digit-recognition-qm1g.onrender.com',
  },
  {
    id: 'smart-calc',
    num: '06',
    title: 'Smart Calc',
    tag: 'Interactive Web Utility',
    category: 'Web Apps',
    description:
      'A modern, interactive calculator with a clean glass interface, dark/light themes, smooth animations and real-time computation — built in vanilla HTML, CSS and JavaScript. Plus earlier academic work: a Cognifyz internship suite (Node/Express CRUD, REST APIs, auth) and a Java + MySQL cow-management database system.',
    tech: ['JavaScript ES6+', 'Modern CSS3', 'Node.js / Express', 'Java · JDBC · MySQL'],
    repo: 'https://github.com/rohanshinde8080/smart-calc',
    live: 'https://rohanshinde8080.github.io/smart-calc/',
  },
]

export const skillGroups = [
  {
    title: 'AI & GenAI Systems',
    note: 'RAG pipelines, vector search and LLM grounding — proven in three deployed assistants.',
    skills: ['Python', 'RAG Architecture', 'LangChain', 'FAISS', 'pgvector', 'Neo4j GraphRAG', 'Sentence Transformers', 'Google Gemini', 'Tavily Search', 'TensorFlow / CNN'],
  },
  {
    title: 'Backend & Databases',
    note: 'FastAPI services and relational systems, from HR policy search to cattle records.',
    skills: ['FastAPI', 'Flask', 'Node.js / Express', 'Java · JDBC', 'Spring Boot (learning)', 'MySQL / TiDB', 'PostgreSQL', 'SQLAlchemy', 'REST APIs', 'JWT Auth'],
  },
  {
    title: 'Frontend & Creative Web',
    note: 'Responsive interfaces with WebGL, scroll storytelling and glassmorphic UI.',
    skills: ['React', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3 / Tailwind', 'Three.js / WebGL', 'GSAP & Framer Motion', 'Responsive UI/UX'],
  },
  {
    title: 'DSA, Cloud & Tools',
    note: '212 LeetCode solves, verified HackerRank certs, and everyday shipping tools.',
    skills: ['C++', 'Java', 'Data Structures & Algorithms', 'Git & GitHub', 'Vercel', 'Render', 'Neon', 'Docker', 'AWS (exploring)', 'Postman', 'VS Code'],
  },
] as const

export interface TimelineEntry {
  period: string
  title: string
  org: string
  location?: string
  points: string[]
  link?: string
}

export const experience: TimelineEntry[] = [
  {
    period: '2026 · Hackathon Build',
    title: 'Smart India Hackathon 2026 — AYUNOVA (IP-Sakti Sahayak)',
    org: 'Ministry of Ayush & All India Institute of Ayurveda · PS SIH26045',
    points: [
      'Built an autonomous AI copilot + GraphRAG platform for Ayurveda IP, patentability and regulatory compliance.',
      'Hybrid Neo4j + pgvector retrieval with deep multi-agent swarms and real-time legal search for global filings (US FDA, EMA, Health Canada, TGA contexts).',
    ],
    link: projects[1].live,
  },
  {
    period: 'Feb 2026 · Internship',
    title: 'Full-Stack Development Intern',
    org: 'Cognifyz Technologies',
    points: [
      'Completed 8 hands-on tasks: Node/Express servers, form + client validation, responsive CSS, REST API integration and a register/login authentication system.',
      'Shipped a mini CRUD project (add/view/delete students) with Git/GitHub workflow — see the cognifyz-internship-tasks repo.',
    ],
    link: 'https://github.com/rohanshinde8080/cognifyz-internship-tasks',
  },
  {
    period: 'Jul 2025 · 48 Hours',
    title: 'Web Development Hackathon Participant',
    org: 'Tutedude',
    points: [
      'Completed Tutedude’s 48-hour online Web Development Hackathon (25–27 July 2025) — building real-world web solutions under time pressure, exactly as shared on LinkedIn.',
    ],
  },
  {
    period: '2025 · Program',
    title: 'TCS iON Career Edge — Young Professional',
    org: 'Tata Consultancy Services',
    points: [
      'Completed the TCS iON Career Edge program, sharpening communication, presentation and workplace-readiness skills alongside technical training.',
    ],
  },
]

export const education = [
  {
    period: '2025 — Present',
    title: 'Master of Computer Applications (MCA)',
    org: 'Sanjivani University, Kopargaon',
    detail:
      'Specialising in AI / GenAI systems, RAG architecture, Python full-stack development and software engineering. FinanceAI is the MCA final-year project. LinkedIn: “SU ’27”.',
  },
  {
    period: '2022 — 2025',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Shri Saibaba Senior College, Shirdi',
    detail:
      'CGPA 8.38. Foundations in DSA, OOP (Java, C++), DBMS/MySQL and web development — including the Java + JDBC cow-management system.',
  },
  {
    period: '2020 — 2022',
    title: 'Higher Secondary Certificate (HSC)',
    org: 'Shri Saibaba Jr. College, Shirdi',
    detail: '38% — the launchpad into computer applications.',
  },
  {
    period: '2019 — 2020',
    title: 'Secondary School Certificate (SSC)',
    org: 'S.N.A. Deshmukh Madhyamik Vidyalaya, Rui',
    detail: '80.30%.',
  },
] as const

export const achievements = [
  {
    platform: 'LeetCode',
    title: '212 problems solved',
    detail: '130 Easy · 70 Medium · 12 Hard — 257 submissions, global rank 831,820. Languages: C++ 115, MySQL 61, Java 36 solved.',
    link: profile.socials.leetcode,
    cta: 'leetcode.com/u/Rohanshinde8080',
  },
  {
    platform: 'LeetCode',
    title: 'Rating up to 1416 · 50-Days Badge 2026',
    detail: 'Contest rating up to 1416 as noted on LinkedIn, plus the 50 Days Badge earned in 2026. Top skills: Arrays ×77, Strings ×70, Hash Table ×45, Dynamic Programming ×10.',
    link: profile.socials.leetcode,
    cta: 'View LeetCode profile',
  },
  {
    platform: 'HackerRank',
    title: '3 verified certifications',
    detail: 'Java (Basic), Go (Basic) and SQL (Basic) — all verified. Skills listed: Python & JavaScript (Intermediate), DSA, Algorithms, HTML5, CSS, SQL.',
    link: profile.socials.hackerrank,
    cta: 'hackerrank.com/profile/rohanshinde8008',
  },
  {
    platform: 'FutureSkills Prime',
    title: 'Generative AI Fluency — certified',
    detail: 'A MeitY–NASSCOM Digital Skilling certification in Generative AI Fluency, shared on LinkedIn in Dec 2025.',
    link: profile.socials.linkedin,
    cta: 'See on LinkedIn',
  },
  {
    platform: 'Smart India Hackathon',
    title: 'SIH 2026 build — AYUNOVA',
    detail: 'Solved the Ministry of Ayush & AIIA problem statement SIH26045 with a GraphRAG copilot for Ayurveda IP and patentability.',
    link: projects[1].live,
    cta: 'Open live AYUNOVA app',
  },
  {
    platform: 'GitHub',
    title: '13 public repositories shipped',
    detail: 'Six live deployments across Vercel, Render and GitHub Pages — including three RAG systems. Joined GitHub in June 2025 and building in public ever since.',
    link: profile.socials.github,
    cta: 'github.com/rohanshinde8080',
  },
] as const

/** Verified snapshot (Dec 2026) used only if the live GitHub API is unreachable. */
export const githubSnapshot = {
  followers: 6,
  following: 8,
  publicRepos: 13,
  repos: [
    { name: 'finance-ai-rag', language: 'JavaScript', stars: 0, updated: '2026-11-25', url: 'https://github.com/rohanshinde8080/finance-ai-rag' },
    { name: 'ayunova-ip-sahayak', language: 'Python', stars: 0, updated: '2026-10-20', url: 'https://github.com/rohanshinde8080/ayunova-ip-sahayak' },
    { name: 'ip-sakti-sahayak', language: 'TypeScript', stars: 0, updated: '2026-09-12', url: 'https://github.com/rohanshinde8080/ip-sakti-sahayak' },
    { name: 'portfolio-website', language: 'CSS', stars: 0, updated: '2026-09-05', url: 'https://github.com/rohanshinde8080/portfolio-website' },
    { name: 'handwritten-digit-recognition', language: 'Python', stars: 0, updated: '2026-09-04', url: 'https://github.com/rohanshinde8080/handwritten-digit-recognition' },
    { name: 'HR-policy-assistant', language: 'CSS', stars: 0, updated: '2026-09-02', url: 'https://github.com/rohanshinde8080/HR-policy-assistant' },
  ],
}
