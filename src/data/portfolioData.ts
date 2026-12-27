export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  kicker: string;
  statusBadge?: string;
  problem: string;
  metrics: ProjectMetric[];
  tags: string[];
  detailsHeading: string;
  details: string[];
  note?: string;
  liveUrl?: string;
  repoUrl?: string;
  visualType: "kavachscan" | "flashcrush" | "studyhub" | "kairo" | "stresssense" | "quickqr";
  flip?: boolean;
}

export interface SkillEntry {
  label: string;
  size?: "xl" | "lg";
  note?: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  wide?: boolean;
  defaultNote: string;
  skills: SkillEntry[];
}

export interface CredentialLink {
  label: string;
  url?: string;
}

export interface CredentialGroup {
  group: string;
  items: CredentialLink[];
}

export const PORTFOLIO_PROFILE = {
  initials: "PG",
  firstName: "Piyush",
  lastName: "Gupta",
  fullName: "Piyush Gupta",
  headlineStatus: "BSc CS (SYCS) · Full-Stack & AI Builder · Open for Roles",
  eyebrow: "AI · Full-Stack · Client-Side WebAssembly",
  lede: "Computer Science undergraduate (SYCS) specializing in full-stack web engineering, client-side WebAssembly studios, and AI/security tooling — building 6+ shipped platforms alongside Kairo, a desktop-first AI & telemetry assistant.",
  portraitImage: "/assets/about-back.jpg",
  portraitAlt:
    "Stylized blue portrait illustration of Piyush Gupta working with neural networks and modern UI telemetry",
  portraitFigureLabel: "Fig. 01",
  portraitCaption: "BSc CS (SYCS) · Sem 3 SGPA 7.73",
  chipA: { kicker: "Flash Crush", label: "29+ Local Wasm & AI Tools" },
  chipB: { kicker: "Kairo AI Assistant", label: "In Development" },
  email: "piyushgupta122006@gmail.com",
  phoneDisplay: "+91 8928867564",
  phoneHref: "tel:+918928867564",
  githubUsername: "piyushgupta122006-design",
  location: "Bhiwandi, Maharashtra, India",
  degree: "B.Sc. Computer Science",
  yearBadge: "SYCS (2025 – Ongoing · 2028 Expected)",
  college: "BNN College, Bhiwandi (University of Mumbai)",
  sgpaSummary: "Sem 1: 7.09 · Sem 2: 7.27 · Sem 3: 7.73 SGPA",
  careerObjective:
    "Computer Science undergraduate (SYCS) specializing in full-stack web engineering, client-side WebAssembly studios, and AI/security tooling, with 6+ shipped projects spanning React/FastAPI security apps, Firebase platforms, on-device Wasm systems, and Python desktop telemetry. Seeking an internship or entry-level software engineering role to deliver reliable, production-grade code.",
  strengths: "Quick Learner, Structured Problem Solving, End-to-End Practical Execution",
  languagesSpoken: "English, Hindi",
  links: {
    github: "https://github.com/piyushgupta122006-design",
    linkedin: "https://www.linkedin.com/in/piyush-gupta-377694335/",
    youtube: "https://www.youtube.com/@SigmaHaddi-n5k",
    instagram: "https://www.instagram.com/gpiyush66/",
    vercel: "https://vercel.com/piyush-guptas-projects-b1f6f8f9",
    portfolioPrimary: "https://my-portfolio-piyushgupta.vercel.app/",
    portfolioSecondary: "https://piyushgupta-dev.vercel.app/",
  },
};

export const TICKER_ITEMS = [
  { bold: "7.73", label: "Sem 3 SGPA · B.Sc. Computer Science" },
  { bold: "KavachScan", label: "UPI, URL & APK pre-click risk triage" },
  { bold: "29+", label: "Local Wasm & AI tools in Flash Crush" },
  { bold: "107+", label: "BNN CS Study Hub active peers" },
  { bold: "100%", label: "Client-side on-device privacy" },
  { bold: "IBM", label: "SkillsBuild AI Fundamentals certified" },
  { bold: "Kairo", label: "Desktop telemetry & AI (in dev)" },
];

export const ENGINEERING_PRINCIPLES = [
  {
    roman: "i.",
    title: "Compute on the client first",
    body: "Offloading PDF compression, ONNX background removal, OCR, and P2P transfers to WebAssembly removes server latency and guarantees 100% file privacy.",
  },
  {
    roman: "ii.",
    title: "Build for real peers",
    body: "Software gets sharper when 100+ classmates rely on it across 4 semesters — structured syllabus access, fast search, and real-time Firestore analytics.",
  },
  {
    roman: "iii.",
    title: "Instrument desktop workflows",
    body: "With Kairo AI currently in development, the goal is unifying real-time CPU/RAM diagnostics, smart reminders, and local Q&A natively on desktop.",
  },
];

export const MILESTONES = [
  {
    date: "2021 – 2024",
    text: "Completed SSC (60.40%) at Seth Jugilal Poddar English Medium High School and HSC Science at BNN College, Bhiwandi.",
  },
  {
    date: "2025 – 2028",
    text: "Pursuing B.Sc. Computer Science at BNN College (SYCS) with steady academic growth: Sem 1 (7.09), Sem 2 (7.27), Sem 3 (7.73 SGPA).",
  },
  {
    date: "2025 – 2026",
    text: "Shipped KavachScan v1.0.0 (UPI/URL/APK risk triage), Flash Crush (29+ client-side tools), BNN CS Study Hub (107+ peers), StressSense, and QR Code Generator while earning 3 IBM SkillsBuild Credly badges.",
  },
  {
    date: "Current",
    text: "Developing Kairo AI Assistant (Python & TypeScript) — desktop-first system telemetry, reminders, and local Q&A workflows.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "kavachscan",
    number: "01",
    title: "KavachScan",
    subtitle: "Pre-Click Scam & Malware Risk Triage",
    kicker: "Cybersecurity · FastAPI · React",
    problem:
      "Indian users regularly face UPI QR & pre-filled payment traps, typosquatted phishing links, and malicious WhatsApp APKs before clicking. KavachScan runs pre-click risk triage with unified 0–100 scoring, evidence flags, and instant offline demo replay.",
    metrics: [
      { value: "3", label: "scanners: UPI, URL & APK" },
      { value: "40/40", label: "passing backend unit tests" },
      { value: "6", label: "offline demo replay presets" },
    ],
    tags: ["React", "FastAPI", "Python", "Docker", "SSRF Guard", "Vercel / Render"],
    detailsHeading: "Security & architecture",
    details: [
      "Inspects UPI QR intents (pa/pn/am/mc lures & brand impersonation), URL redirect chains (up to 10 hops, rapidfuzz top-30 Indian brand typosquatting, WHOIS age, credential forms), and Android APKs statically via zipfile + pyaxmlparser (permissions, package spoofing, SHA-256, DEX Telegram/URL regex).",
      "Hardened with SSRF private, loopback, metadata & CGNAT IP blocking, streaming APK upload & zip-bomb caps with try/finally temp cleanup, CORS origin allowlisting, and proxy-aware rightmost X-Forwarded-For sliding-window rate limiting.",
      "Dual-mode Dockerized FastAPI backend (Render) + React/Vite frontend (Vercel): SQLite locally or stateless browser localStorage in cloud mode, plus 6 offline Indian scam presets for cold-start replay.",
    ],
    note: "Free-tier Render API sleeps after inactivity — use Demo Replay Mode inside the app for instant walkthroughs while it wakes.",
    liveUrl: "https://kavachscan.vercel.app",
    repoUrl: "https://github.com/piyushgupta122006-design/KavachScan",
    visualType: "kavachscan",
  },
  {
    id: "flashcrush",
    number: "02",
    title: "Flash Crush",
    subtitle: "Client-Side File Studio & On-Device AI",
    kicker: "WebAssembly · ONNX AI · PWA",
    problem:
      "Online PDF and image utilities force uploads to remote servers and paywall basic batch workflows. Flash Crush powers 29+ integrated utilities completely in-browser with zero server uploads.",
    metrics: [
      { value: "29+", label: "integrated PDF, image & AI tools" },
      { value: "100%", label: "client-side zero-upload privacy" },
      { value: "P2P", label: "Drop + offline PWA support" },
    ],
    tags: ["React 19", "Vite", "WebAssembly (Wasm)", "ONNX AI", "Tesseract OCR", "PWA", "P2P Drop"],
    detailsHeading: "Engine breakdown",
    details: [
      "Powers 29+ PDF, image, and utility tools locally inside the browser without remote file uploads.",
      "Includes ONNX Runtime background removal, 12-language Tesseract OCR, target-KB compression, and AES-256 PDF security.",
      "Supports offline PWA execution, IndexedDB vault history, and direct P2P Drop transfers.",
    ],
    liveUrl: "https://piyush-flash-crush-files.vercel.app/",
    repoUrl: "https://github.com/piyushgupta122006-design/flash-crush-files",
    visualType: "flashcrush",
    flip: true,
  },
  {
    id: "studyhub",
    number: "03",
    title: "BNN CS Study Hub",
    subtitle: "Academic Portal & Real-Time Student Vault",
    kicker: "Full-Stack · EdTech · Production",
    problem:
      "Students waste critical study time hunting through scattered group chats for notes and PYQs. BNN CS Study Hub unifies 4 semesters of curriculum in one portal.",
    metrics: [
      { value: "107+", label: "active student users" },
      { value: "4 Semesters", label: "curated syllabus & PYQs" },
      { value: "Assignment AI", label: "built-in study helper + analytics" },
    ],
    tags: ["React", "Firebase Firestore", "Firebase Auth", "PWA", "Assignment AI"],
    detailsHeading: "Architecture & impact",
    details: [
      "Built for CS students (107+ active users across 4 semesters) for curated syllabus notes, practicals, and PYQs.",
      "Combines Firebase Auth, Firestore real-time analytics, fast in-browser PDF reading, and Assignment AI assistance.",
      "Co-built alongside lead collaborator Rishikesh Shau for continuous campus exam-week reliability.",
    ],
    note: "Academic source repository is private; live platform is publicly accessible.",
    liveUrl: "https://fycs-study-hub.vercel.app/",
    visualType: "studyhub",
  },
  {
    id: "kairo",
    number: "04",
    title: "Kairo AI Assistant",
    subtitle: "Desktop-First Telemetry & AI Companion",
    kicker: "Desktop AI · Python 77.8% · TypeScript 18.8%",
    statusBadge: "In Development",
    problem:
      "Context switching between monitoring tools, reminders, and browser AI tabs slows down daily workflows. Kairo is being built as a desktop-first AI & system telemetry companion.",
    metrics: [
      { value: "CPU + RAM", label: "real-time laptop diagnostics" },
      { value: "In Dev", label: "Python 77.8% · TypeScript 18.8%" },
      { value: "Local Q&A", label: "smart reminders & workflows" },
    ],
    tags: ["Python (77.8%)", "TypeScript (18.8%)", "Desktop Telemetry", "AI Assistant", "In Development"],
    detailsHeading: "What is in development",
    details: [
      "Monitors real-time laptop CPU usage and RAM health diagnostics right from a unified desktop assistant interface.",
      "Combines smart reminders and local Q&A workflows while scaling toward deeper desktop automation.",
      "Currently in active development — core telemetry engine and desktop orchestration modules are being built.",
    ],
    note: "Active WIP project — architecture and releases are evolving iteratively.",
    visualType: "kairo",
    flip: true,
  },
  {
    id: "stresssense",
    number: "05",
    title: "StressSense",
    subtitle: "Cognitive Load & Behavioral Analytics",
    kicker: "Behavioral Analytics · React · TypeScript",
    problem:
      "Manual mood check-ins interrupt deep work. StressSense estimates cognitive load non-intrusively from subtle interaction patterns inside the browser.",
    metrics: [
      { value: "3 Tiers", label: "Low / Moderate / High cognitive load" },
      { value: "Keystroke", label: "typing speed & rhythm telemetry" },
      { value: "Non-Intrusive", label: "error pattern & context analysis" },
    ],
    tags: ["React", "TypeScript", "Behavioral Analytics", "Cognitive Telemetry"],
    detailsHeading: "How estimation works",
    details: [
      "Non-intrusive cognitive well-being web app analyzing typing speed, keystroke rhythm, error patterns, and usage context.",
      "Maps behavioral interaction dynamics to real-time Cognitive Load states (Low / Moderate / High).",
    ],
    liveUrl: "https://stress-sense-pvs.vercel.app/",
    visualType: "stresssense",
  },
  {
    id: "quickqr",
    number: "06",
    title: "QR Code Generator",
    subtitle: "Fast Vector & Raster QR Encoder",
    kicker: "Next.js · TypeScript · Open Source",
    problem:
      "Many online QR generators inject tracking redirects or gate lossless exports behind signups. This tool generates custom QR matrices with instant clean downloads.",
    metrics: [
      { value: "SVG / PNG", label: "lossless vector & raster export" },
      { value: "Custom", label: "color swatch customization" },
      { value: "Next.js", label: "TypeScript client encoding" },
    ],
    tags: ["Next.js", "TypeScript", "SVG / PNG Export", "Client-Side UI"],
    detailsHeading: "Implementation",
    details: [
      "Fast QR code generator with customizable color swatches and instant lossless vector (SVG) and raster (PNG) downloads.",
    ],
    liveUrl: "https://qr-generator-piyushgupta.vercel.app/",
    repoUrl: "https://github.com/piyushgupta122006-design/QR-Generator",
    visualType: "quickqr",
    flip: true,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "sk-lang",
    index: "01",
    title: "Languages",
    wide: true,
    defaultNote: "Hover or tap any highlighted skill to see where it ships.",
    skills: [
      {
        label: "TypeScript",
        size: "xl",
        note: "Strict typed React, Next.js, StressSense behavioral analytics, and Kairo desktop UI.",
      },
      {
        label: "Python",
        size: "xl",
        note: "FastAPI security backend in KavachScan plus core telemetry engine (77.8% of codebase) in Kairo AI Assistant.",
      },
      {
        label: "JavaScript",
        size: "lg",
        note: "Web APIs, async file pipelines, DOM automation, and React/Firebase integrations.",
      },
      {
        label: "C++",
        size: "lg",
        note: "B.Sc. CS undergraduate systems programming, OOP, and algorithmic problem solving.",
      },
    ],
  },
  {
    id: "sk-fe",
    index: "02",
    title: "Web & Frontend Systems",
    defaultNote: "Client-heavy web platforms with responsive UI and 3D WebGL experience.",
    skills: [
      {
        label: "React 19",
        note: "Production state & UI architecture across KavachScan, Flash Crush, Study Hub, and portfolio sites.",
      },
      {
        label: "WebAssembly",
        note: "Powers zero-upload compression and local processing across 29+ tools in Flash Crush.",
      },
      {
        label: "Next.js",
        note: "Used in QR Code Generator and fast modern full-stack web interfaces.",
      },
      { label: "HTML5 & CSS3" },
      { label: "Tailwind CSS" },
      { label: "Three.js" },
    ],
  },
  {
    id: "sk-ai",
    index: "03",
    title: "AI · Databases · Tooling",
    defaultNote: "Blending serverless databases with on-device ML inference.",
    skills: [
      {
        label: "FastAPI",
        note: "Powers KavachScan's REST API with SSRF guards, zip-bomb checks, rate limiting, and stateless cloud mode.",
      },
      {
        label: "Docker",
        note: "Containerizes KavachScan's FastAPI backend for Render deployment.",
      },
      {
        label: "Firebase",
        note: "Firestore analytics, syllabus vault & Auth powering 107+ users in BNN CS Study Hub.",
      },
      {
        label: "ONNX Runtime",
        note: "In-browser neural network background removal without sending images to a server.",
      },
      {
        label: "Tesseract OCR",
        note: "Local optical character recognition extracting text directly in the browser.",
      },
      { label: "Vite" },
      { label: "Git & GitHub" },
      { label: "Windsurf / Qoder" },
    ],
  },
];

export const CS_FUNDAMENTALS = [
  "Data Structures",
  "Algorithms",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "OOP",
  "System Telemetry",
];

export const EDUCATION_ENTRIES = [
  {
    date: "2025 – Ongoing (2028 Expected)",
    title: "B.Sc. Computer Science (SYCS)",
    org: "BNN College, Bhiwandi · University of Mumbai",
    badge: "Sem 1: 7.09 · Sem 2: 7.27 · Sem 3: 7.73 SGPA",
    points: [
      "Consistent upward SGPA progression across semesters: Sem 1 (7.09), Sem 2 (7.27), Sem 3 (7.73).",
      "Core coursework in C++, Python, DBMS, Data Structures, Operating Systems, and Web Engineering.",
    ],
  },
  {
    date: "2022 – 2024 (Completed)",
    title: "HSC (12th) — Science Stream",
    org: "BNN College, Bhiwandi",
    points: ["Completed Higher Secondary Certificate in the Science stream."],
  },
  {
    date: "2021 – 2022 (Completed)",
    title: "SSC (10th) — 60.40%",
    org: "Seth Jugilal Poddar English Medium High School, Bhiwandi",
    points: ["Completed Secondary School Certificate examination with 60.40%."],
  },
];

export const EXPERIENCE_ENTRIES = [
  {
    date: "2025 – Present",
    title: "Full-Stack Web & AI Tools Builder",
    org: "6+ Shipped Projects & Active R&D",
    points: [
      "Shipped KavachScan v1.0.0 (FastAPI + Docker on Render, React on Vercel) for UPI QR, URL/SSRF, and APK static risk triage (40/40 unit tests).",
      "Built Flash Crush (29+ zero-upload Wasm & ONNX tools with offline PWA & P2P Drop).",
      "Co-built BNN CS Study Hub serving 107+ peers across 4 semesters with Firebase & Assignment AI.",
      "Shipped StressSense (keystroke behavioral cognitive load monitor) & QR Code Generator (Next.js).",
      "Developing Kairo AI Assistant (77.8% Python, 18.8% TypeScript) for real-time CPU/RAM telemetry & local Q&A.",
    ],
  },
];

export const CERTIFICATIONS: CredentialGroup[] = [
  {
    group: "IBM SkillsBuild",
    items: [
      {
        label: "Artificial Intelligence Fundamentals (Feb 2026) — Credly Verified",
        url: "https://www.credly.com/badges/fab13010-9ab5-4bc5-a4b9-71d39992a685",
      },
      {
        label: "Problem Solving & Process Controls (Feb 2026) — Credly Verified",
        url: "https://www.credly.com/badges/86e5d15b-309c-4982-a0ed-a9b637efcacc",
      },
      {
        label: "Communication & Personality Dynamics (Feb 2026) — Credly Verified",
        url: "https://www.credly.com/badges/165e8323-f02e-425b-910f-03ac4b47a3a8",
      },
    ],
  },
  {
    group: "GitHub Education",
    items: [{ label: "GitHub Education Student Developer Pack — Active" }],
  },
  {
    group: "Strengths",
    items: [{ label: "Quick Learner · Structured Problem Solving · End-to-End Practical Execution" }],
  },
  {
    group: "Languages",
    items: [{ label: "English · Hindi" }],
  },
];
