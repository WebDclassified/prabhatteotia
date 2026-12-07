// Every string on the portfolio lives here. Facts come from the content lock
// in the original repo (WebDclassified/pt): site.ts, projects.ts,
// experience.ts. Components only lay it out.

// Public origin: canonical links, Open Graph tags and the sitemap.
export const siteUrl = 'https://prabhat-teotia-portfolio-terminal-qa8nol.freebuff.site'

export const profile = {
  name: 'PRABHAT TEOTIA',
  role: 'SOFTWARE DEVELOPER / FULL-STACK DEVELOPER',
  heroStatement:
    'I take products from a blank repo to production — the idea, the schema, the release, and the fixes after. Vizquo, a design-system inspector used by real designers, is one of them.',
  bio: [
    'Software developer building scalable web applications with React, Node.js, TypeScript, and modern backend architectures.',
    'I build systems: interfaces, payment rails, social platforms, publishing engines — and the tools that inspect them.',
    'Interested in secure payments, social platforms, and AI-powered tools.',
  ],
  email: 'prabhatteotia2024@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prabhat-teotia-333235253/',
  github: 'https://github.com/WebDclassified',
  resume:
    'https://drive.google.com/file/d/16JcqtvFMvtJ_LjI-YH26oGxjK_ltvMmq/view?usp=sharing',
  status: 'ONLINE',
} as const

export const brand = {
  name: profile.name,
  domain: 'GITHUB / WEBDCLASSIFIED',
  domainUrl: profile.github,
  status: profile.status,
  tagline: 'BUILD / BREAK / REBUILD',
}

export const banner = {
  title: 'PRABHAT TEOTIA / PORTFOLIO TERMINAL',
  right: 'LINK STABLE / 9600 BAUD',
  lines: [
    'SOFTWARE DEVELOPER / FULL-STACK.',
    'FROM A BLANK REPO TO PRODUCTION — IDEA, SCHEMA, RELEASE.',
    'VIZQUO. QUPAY. HILO. MEDIUM BLOG. BLOCK SWAP. WALLET APP.',
    'ARROWS TO EXPLORE. ENTER TO OPEN.',
  ],
}

export type ArtKey = 'cloud' | 'together' | 'apps' | 'key' | 'display'

export type Section = {
  id: string
  label: string
  kicker: string
  headline: string
  route: string
  art: ArtKey
  caption: string[]
  detail: string[]
}

export const sections: Section[] = [
  {
    id: 'identity',
    label: 'IDENTITY',
    kicker: 'SECTION 01 / IDENTITY',
    headline: 'SOFTWARE DEVELOPER. FULL-STACK.',
    route: '[ 01 / IDEA -> SCHEMA -> RELEASE ]',
    art: 'display',
    caption: [
      'I TAKE PRODUCTS FROM A BLANK REPO TO PRODUCTION —',
      'THE IDEA, THE SCHEMA, THE RELEASE, AND THE FIXES AFTER.',
    ],
    detail: [
      'Software developer building scalable web applications with React, Node.js, TypeScript, and modern backend architectures.',
      'Creator of Vizquo, the local-first web design system inspector.',
      'I build systems: interfaces, payment rails, social platforms, publishing engines — and the tools that inspect them.',
    ],
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    kicker: 'SECTION 02 / PROJECTS',
    headline: 'SIX BUILDS. ONE HABIT: SHIP IT.',
    route: '[ 02 / BLANK REPO -> PRODUCTION ]',
    art: 'apps',
    caption: [
      'VIZQUO. QUPAY. HILO. MEDIUM BLOG.',
      'BLOCK SWAP. WALLET APP.',
    ],
    detail: [
      'A design-system inspector used by real designers, a digital wallet, a social platform, a publishing engine, a Web3 learning swap, and a wallet API.',
      'Every entry is linked to its live repository. Open the archive for the full record.',
    ],
  },
  {
    id: 'experience',
    label: 'EXPERIENCE',
    kicker: 'SECTION 03 / EXPERIENCE',
    headline: 'IBM. HEXCLAN. NDLI.',
    route: '[ 03 / INTERN -> FULL STACK -> LEAD ]',
    art: 'together',
    caption: [
      'GENAI INTERN AT IBM, AUG–OCT 2025.',
      'SECRETARY AT HEXCLAN, LIET SINCE SEPT 2025.',
    ],
    detail: [
      'Hands-on full-stack training at IBM (PBEL Program): API design, authentication mechanisms, database integration.',
      'Project-based full-stack work since 2024 — secure APIs with JWT auth, payment systems, blogs, wallets, and social platforms.',
      'Secretary of HexClan, the programming club at LIET: coding competitions and hackathons.',
    ],
  },
  {
    id: 'skills',
    label: 'SKILLS',
    kicker: 'SECTION 04 / SKILLS',
    headline: 'THE TOOLKIT.',
    route: '[ 04 / REACT / NODE / TYPESCRIPT ]',
    art: 'key',
    caption: [
      'REACT, NODE.JS, EXPRESS, TYPESCRIPT.',
      'MONGODB, POSTGRESQL, TAILWIND CSS, JWT.',
    ],
    detail: [
      'Frontend: React + TypeScript, accessible and fast.',
      'Backend: Node.js / Express, secure APIs with JWT.',
      'Data: MongoDB and PostgreSQL, modelled for the domain.',
    ],
  },
  {
    id: 'contact',
    label: 'CONTACT',
    kicker: 'SECTION 05 / CONTACT',
    headline: 'SIGNAL IN. SAY HELLO.',
    route: '[ 05 / EMAIL / LINKEDIN / GITHUB ]',
    art: 'cloud',
    caption: [
      profile.email,
      'LINKEDIN, GITHUB AND RESUME — ONE COMMAND AWAY.',
    ],
    detail: [
      'Email is the fastest line. LinkedIn and GitHub are one key away.',
      'The resume and all six repositories are linked from the archive.',
    ],
  },
]

export const menu = {
  nav: [
    { label: 'PROJECTS', to: '/projects' },
    { label: 'ABOUT', to: '/about' },
    { label: 'RESUME', to: '/resume' },
  ],
  title: 'PORTFOLIO / 5 SECTIONS',
  keyboardReady: 'KEYBOARD READY',
  keyboardHint: '↑↓←→ SELECT / ↵ OPEN',
  readSection: 'READ THIS SECTION',
  allShortcuts: 'ALL SHORTCUTS',
  colorLabel: 'COLOR',
  secret: 'SECRET SIGNAL',
}

export const prompt = {
  intro: [
    'ask the terminal anything.',
    'whoami / projects / experience / skills / contact',
  ],
  label: 'YOU',
  placeholder: 'type help, or projects — TAB completes',
  send: 'SEND',
  actions: [
    { label: 'PROJECTS', key: 'P' },
    { label: 'ABOUT', key: 'A' },
    { label: 'SHORTCUTS', key: '?' },
  ],
  sessionTitle: 'SESSION / TTY01',
  back: 'BACK TO SECTIONS',
  clear: 'CLEAR',
  emptyHint: 'NOTHING TO SEND. TYPE HELP TO LIST COMMANDS.',
}

export const commands: { name: string; usage?: string; text: string }[] = [
  { name: 'help', text: 'list commands' },
  { name: 'whoami', text: 'who prabhat is' },
  { name: 'projects', text: 'the six builds' },
  { name: 'experience', text: 'work and leadership' },
  { name: 'skills', text: 'the toolkit' },
  { name: 'contact', text: 'email, linkedin, github' },
  { name: 'copy', usage: 'copy [email|github|linkedin]', text: 'copy a detail' },
  { name: 'resume', text: 'print-ready resume' },
  { name: 'now', text: 'current status' },
  { name: 'color', usage: 'color [orange|amber|green]', text: 'change the phosphor' },
  { name: 'fx', usage: 'fx [on|off]', text: 'scanlines and flicker' },
  { name: 'open', usage: 'open [page|project]', text: 'go to a page or case file' },
  { name: 'shortcuts', text: 'show every key' },
  { name: 'signal', text: '???' },
  { name: 'clear', text: 'clear the session' },
]

export const now = [
  'BUILDING AND MAINTAINING VIZQUO.',
  'SECRETARY AT HEXCLAN (PROGRAMMING CLUB), LIET.',
  'EXECUTIVE MEMBER AT THE NDLI CLUB.',
]

export const signal = {
  title: 'INCOMING SIGNAL',
  morse: '-.- . . .--. / ... .... .. .--. .--. .. -. --.',
  plain: 'KEEP SHIPPING.',
  note: 'THE LIGHT ON THE BACK OF THE TUBE IS ALWAYS ON. SO IS THE BUILD.',
}

export type Shortcut = { keys: string[]; label: string; scope: 'ANYWHERE' | 'HOME' | 'PROMPT' }

export const shortcuts: Shortcut[] = [
  { keys: ['↑', '↓'], label: 'SELECT A SECTION', scope: 'HOME' },
  { keys: ['1', '-', '5'], label: 'JUMP TO A SECTION', scope: 'HOME' },
  { keys: ['↵'], label: 'OPEN THE SELECTED SECTION', scope: 'HOME' },
  { keys: ['U'], label: 'READ THIS SECTION', scope: 'HOME' },
  { keys: ['/'], label: 'FOCUS THE PROMPT', scope: 'HOME' },
  { keys: ['↑', '↓'], label: 'RECALL EARLIER COMMANDS', scope: 'PROMPT' },
  { keys: ['TAB'], label: 'COMPLETE A COMMAND', scope: 'PROMPT' },
  { keys: ['ESC'], label: 'LEAVE THE PROMPT', scope: 'PROMPT' },
  { keys: ['H'], label: 'HOME', scope: 'ANYWHERE' },
  { keys: ['P'], label: 'PROJECTS', scope: 'ANYWHERE' },
  { keys: ['A'], label: 'ABOUT', scope: 'ANYWHERE' },
  { keys: ['R'], label: 'RESUME', scope: 'ANYWHERE' },
  { keys: ['C'], label: 'CYCLE COLOR', scope: 'ANYWHERE' },
  { keys: ['F'], label: 'SCANLINES + FLICKER ON/OFF', scope: 'ANYWHERE' },
  { keys: ['K'], label: 'SECRET SIGNAL', scope: 'ANYWHERE' },
  { keys: ['?'], label: 'THIS LIST', scope: 'ANYWHERE' },
  { keys: ['ESC'], label: 'CLOSE AN OVERLAY', scope: 'ANYWHERE' },
]

export type Phosphor = 'orange' | 'amber' | 'green'
export const phosphors: { id: Phosphor; label: string }[] = [
  { id: 'orange', label: 'ORANGE' },
  { id: 'amber', label: 'AMBER' },
  { id: 'green', label: 'GREEN' },
]

export type ProjectStatus = 'active' | 'complete' | 'learning'

export const statusLabels: Record<ProjectStatus, string> = {
  active: 'ACTIVE',
  complete: 'COMPLETE',
  learning: 'LEARNING',
}

export type Project = {
  id: string
  number: string
  title: string
  summary: string
  role: string
  year: string
  category: string
  stack: string[]
  demo?: string
  repository: string
  status: ProjectStatus
  highlights: string[]
  /** Extra build facts from the project's own README. */
  notes?: string[]
}

export const projects: Project[] = [
  {
    id: 'vizquo',
    number: '01',
    title: 'Vizquo',
    summary:
      'Open-source browser extension that inspects any webpage and extracts its design system — CSS, tokens, assets, responsive behavior, and audits — 100% local, with confidence labels on every value.',
    role: 'Creator / Maintainer',
    year: '2026',
    category: 'DEVELOPER TOOL · BROWSER EXTENSION',
    stack: ['TypeScript', 'Chrome MV3', 'Firefox MV3', 'Vitest', 'Playwright'],
    demo: 'https://webdclassified.github.io/vizquo/landing/',
    repository: 'https://github.com/WebDclassified/vizquo',
    status: 'active',
    notes: [
      'One codebase, seven desktop browsers, Chrome and Firefox MV3 builds.',
      'Code generation: any element to React, Vue, Svelte, HTML or Tailwind; tokens to CSS, SCSS, Tailwind, JSON, TS, Figma Tokens and Style Dictionary.',
      'Local-first: scans stay in the browser — no account, no tracking, MIT licensed.',
    ],
    highlights: [
      'Element inspector: computed styles, cascade & specificity, variable chains, box model, DOM tree',
      'Design DNA: color roles, typographic hierarchy, spacing/radius/shadow scales, design-consistency score',
      'Asset extraction with SVG inspector and one-click bulk ZIP export',
      'Audits: WCAG contrast with exact luminance math, performance, accessibility findings',
      'Responsive Time Machine via real iframe emulation; Designer ⇄ Engineer modes',
      'Validation gate: strict tsc → Biome lint → 400+ unit tests → Playwright E2E',
    ],
  },
  {
    id: 'qupay',
    number: '02',
    title: 'Qupay',
    summary:
      'Secure digital wallet application with user authentication, balance management, and transactions.',
    role: 'Developer',
    year: '2024',
    category: 'DIGITAL WALLET · PAYMENT SYSTEM',
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'JWT'],
    demo: 'https://qupay.vercel.app',
    repository: 'https://github.com/WebDclassified/qupay',
    status: 'complete',
    highlights: [
      'Split architecture: dedicated backend (API) and frontend (client) packages',
      'JWT-based authentication with protected routes',
      'Database schemas for users, accounts, and balances',
    ],
  },
  {
    id: 'hilo',
    number: '03',
    title: 'Hilo',
    summary: 'Social platform where users can post, interact, and communicate in real time.',
    role: 'Developer',
    year: '2024',
    category: 'SOCIAL PLATFORM · MICROBLOGGING',
    stack: ['React', 'Vite', 'Chakra UI', 'Node.js', 'Express', 'MongoDB'],
    repository: 'https://github.com/WebDclassified/hilo',
    status: 'complete',
    notes: [
      'Two apps in one repo: an Express + Mongoose backend and a React + Vite + Chakra UI client.',
      'Image storage on Cloudinary, with every credential passed through environment variables.',
    ],
    highlights: [
      'User authentication: signup, login, logout',
      'Posting and sharing content — text and images (Cloudinary storage)',
      'Likes, replies, and a feed of posts from followed users',
      'Follow/unfollow and profile pages showing a user’s posts',
      'Structured backend: controllers, middlewares, Mongoose models, route layer',
    ],
  },
  {
    id: 'medium-blog',
    number: '04',
    title: 'Medium Blog Platform',
    summary: 'Modern blogging platform allowing users to create, publish, and read blogs.',
    role: 'Developer',
    year: '2024',
    category: 'PUBLISHING PLATFORM',
    stack: ['React', 'Hono', 'Node.js', 'PostgreSQL', 'TypeScript', 'JWT'],
    demo: 'https://medium-blog-black.vercel.app/home',
    repository: 'https://github.com/WebDclassified/medium-blog',
    status: 'complete',
    notes: ['A Hono backend and PostgreSQL relational schema behind a React client deployed on Vercel.'],
    highlights: [
      'Shared validation package published to npm (@pt2024/medium-common) — one source of truth for input types',
      'Signup/sign-in flows with JWT authentication and authorization',
      'Relational schema for users and blog content on PostgreSQL',
      'Create, publish, and read flows on a deployed frontend',
    ],
  },
  {
    id: 'block-swap',
    number: '05',
    title: 'Block Swap',
    summary: 'Blockchain-inspired swapping interface for learning decentralized concepts.',
    role: 'Developer',
    year: '2024',
    category: 'WEB3 · LEARNING INTERFACE',
    stack: ['React', 'Web3', 'JavaScript'],
    repository: 'https://github.com/WebDclassified/block-swap',
    status: 'learning',
    highlights: [
      'Token-swapping interface for exchanging crypto assets',
      'Component reusability and clean UX on React',
    ],
  },
  {
    id: 'wallet-app',
    number: '06',
    title: 'Wallet App',
    summary: 'Backend-focused wallet system to manage users and financial transactions.',
    role: 'Developer',
    year: '2024',
    category: 'BACKEND SYSTEM · WALLET API',
    stack: ['Node.js', 'Express', 'MongoDB'],
    repository: 'https://github.com/WebDclassified/wallet-app',
    status: 'complete',
    highlights: [
      'Signup and sign-in flows',
      'User dashboard',
      'Send-money flow for financial transactions',
    ],
  },
]

export type ExperienceEntry = {
  title: string
  org: string
  period: string
  points: string[]
}

export const experience: ExperienceEntry[] = [
  {
    title: 'GenAI Intern',
    org: 'IBM (PBEL Program)',
    period: 'Aug 2025 – Oct 2025',
    points: [
      'Hands-on training in full-stack web development and industry best practices',
      'Practical knowledge of API design, authentication mechanisms, and database integration',
      'Debugging, problem-solving, and collaborative development through guided projects',
    ],
  },
  {
    title: 'Full Stack Developer',
    org: 'Project-Based',
    period: '2024 – Present',
    points: [
      'Built multiple end-to-end web applications using MERN stack, TypeScript, and PostgreSQL',
      'Designed secure and scalable backend APIs with JWT-based authentication',
      'Developed responsive, accessible, and interactive UIs using React and Tailwind CSS',
      'Worked on payment systems, blogs, wallets, and social platforms',
    ],
  },
]

export const leadership: ExperienceEntry[] = [
  {
    title: 'Secretary',
    org: 'HexClan (Programming Club), LIET',
    period: 'Sept 2025 – Present',
    points: [
      'Organized and managed on-campus coding competitions and hackathons',
      'Coordinated teams, judges, and participants',
      'Promoted competitive programming and web development culture among students',
    ],
  },
  {
    title: 'Executive Member',
    org: 'National Digital Library of India (NDLI) Club',
    period: '2024 – Present',
    points: [
      'Supported academic and technical initiatives within the student community',
      'Encouraged use of digital learning resources and peer-to-peer collaboration',
    ],
  },
]

export const skills: string[] = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'JWT',
  'Web3',
  'C++',
  'SQLite',
  'Git / GitHub',
  'HTML / CSS',
]

export const caseStudy = {
  kicker: 'CASE FILE',
  build: 'IN THE BUILD',
  stack: 'STACK',
  record: 'RECORD',
  next: 'READ NEXT',
  allProjects: '< ALL PROJECTS',
}

export const resumePage = {
  kicker: 'FILE / RESUME',
  title: 'PRABHAT TEOTIA.',
  intro: 'Software developer, full-stack. React, Node.js, TypeScript, and the databases under them. The printable version of this page is the resume.',
  print: 'PRINT / SAVE AS PDF',
  download: 'DRIVE COPY',
  note: 'PRINTING USES THE BROWSER DIALOG — CHOOSE SAVE AS PDF. NO TRACKERS, NO ACCOUNT.',
}

export const notFound = {
  code: 'ERR 404',
  title: 'NO CARRIER',
  text: 'THE LINE WENT QUIET. THAT PAGE IS NOT ON THIS TERMINAL.',
}
