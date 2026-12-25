import { TechIconKey } from '../components/TechIcon';

export type StackCategory =
  | 'All'
  | 'Frontend & Mobile'
  | 'Backend & Core'
  | 'DevOps, Cloud & DB'
  | 'AI & Machine Learning'
  | 'Developer Tools';

export type StackProficiency = 'Core' | 'Exploring';

export type ProjectCategory = 'All' | 'Applied AI' | 'Full-Stack' | 'Systems & Bot';

export interface TechStackItem {
  id: string;
  name: string;
  icon: TechIconKey;
  category: Exclude<StackCategory, 'All'>;
  context: string;
  status: StackProficiency;
}

export interface ProjectTechPill {
  name: string;
  icon: TechIconKey;
  isPlaceholder?: boolean;
}

export interface ProjectTradeoff {
  decision: string;
  alternative: string;
  rationale: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  roleTag: string;
  year: string;
  featuredFlagship?: boolean;
  categories: Exclude<ProjectCategory, 'All'>[];
  primaryCategoryLabel: string;
  summary: string;
  isPlaceholderContent: boolean;
  imageSlots: string[];
  techStack: ProjectTechPill[];
  githubUrl: string;
  githubLabel: string;
  caseStudy: {
    problem: string;
    constraints: string[];
    architectureNodes: {
      stage: string;
      title: string;
      spec: string;
    }[];
    architectureSummary: string;
    tradeoffs: ProjectTradeoff[];
    outcomes: ProjectMetric[];
  };
}

export interface ExperienceItem {
  period: string;
  location: string;
  role: string;
  organization: string;
  productHighlight?: string;
  domainTag: string;
  kind?: 'work' | 'leadership' | 'education';
  descriptionPlaceholder: string;
  bullets: string[];
  imagePlaceholders?: string[];
  techStack: ProjectTechPill[];
  githubUrl?: string;
  githubLabel?: string;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  handle: 'Olsen Cafino',
  name: 'Olsen Nathaniel Cafino',
  age: 22,
  role: 'Software Developer',
  status: 'BUILDING REAL-WORLD FULL-STACK & AI SOLUTIONS',
  overview: '22-year-old Software Developer driven by crafting practical software solutions from real-world problems.',
  bornLocation: 'Mandaue City, Cebu (Born)',
  secondHome: 'Negros Oriental (Second Home)',
  locationShort: 'Cebu & Negros Oriental, PH',
  school: 'Foundation University',
  degree: 'BSIT Student (Bachelor of Science in Information Technology)',
  leadershipSummary: 'Secretary · Executive Council of Student Leaders (ECSL) · 1-year term',
  honors: ['President Awardee (2023–2024)', "Dean's Awardee (2024–Current)"],
  portraitUrl: '/images/olsen-halfbody.png',
  resumePdfUrl: '/Olsen_Nathaniel_Cafino_CV.pdf',
  email: 'olsennathaniel456@gmail.com',
  github: 'https://github.com/Nathingcaf',
  gitlab: 'https://gitlab.com/',
  linkedin: 'https://www.linkedin.com/in/olsen-nathaniel-cafino-a79823454/',
};

export const STACK_CATEGORIES: StackCategory[] = [
  'All',
  'Frontend & Mobile',
  'Backend & Core',
  'DevOps, Cloud & DB',
  'AI & Machine Learning',
  'Developer Tools',
];

export const TECH_STACK: TechStackItem[] = [
  // 1. Frontend & Mobile (13)
  { id: 'html', name: 'HTML5', icon: 'html', category: 'Frontend & Mobile', context: 'Semantic Markup', status: 'Core' },
  { id: 'css', name: 'CSS3', icon: 'css', category: 'Frontend & Mobile', context: 'Layout & Styling', status: 'Core' },
  { id: 'javascript', name: 'JavaScript', icon: 'javascript', category: 'Frontend & Mobile', context: 'ES6+ & DOM', status: 'Core' },
  { id: 'bootstrap', name: 'Bootstrap CSS', icon: 'bootstrap', category: 'Frontend & Mobile', context: 'Responsive UI', status: 'Core' },
  { id: 'jquery', name: 'jQuery', icon: 'jquery', category: 'Frontend & Mobile', context: 'DOM Scripting', status: 'Core' },
  { id: 'ajax', name: 'AJAX', icon: 'ajax', category: 'Frontend & Mobile', context: 'Async Requests', status: 'Core' },
  { id: 'expo', name: 'Expo', icon: 'expo', category: 'Frontend & Mobile', context: 'Mobile Runtime', status: 'Core' },
  { id: 'tailwind', name: 'Tailwind CSS', icon: 'tailwind', category: 'Frontend & Mobile', context: 'Utility Tokens', status: 'Exploring' },
  { id: 'react', name: 'React', icon: 'react', category: 'Frontend & Mobile', context: 'Component UI', status: 'Exploring' },
  { id: 'reactnative', name: 'React Native', icon: 'reactnative', category: 'Frontend & Mobile', context: 'Cross-Platform Mobile', status: 'Exploring' },
  { id: 'typescript', name: 'TypeScript', icon: 'typescript', category: 'Frontend & Mobile', context: 'Static Typing', status: 'Exploring' },
  { id: 'nextjs', name: 'Next.js', icon: 'nextjs', category: 'Frontend & Mobile', context: 'Full-Stack React', status: 'Exploring' },
  { id: 'vite', name: 'Vite', icon: 'vite', category: 'Frontend & Mobile', context: 'Frontend Bundler', status: 'Exploring' },

  // 2. Backend & Core Languages (10)
  { id: 'nodejs', name: 'Node.js', icon: 'nodejs', category: 'Backend & Core', context: 'JS Server Runtime', status: 'Core' },
  { id: 'python', name: 'Python', icon: 'python', category: 'Backend & Core', context: 'Backend & AI Core', status: 'Core' },
  { id: 'php', name: 'PHP', icon: 'php', category: 'Backend & Core', context: 'Server Scripting', status: 'Core' },
  { id: 'codeigniter', name: 'CodeIgniter', icon: 'codeigniter', category: 'Backend & Core', context: 'PHP MVC Framework', status: 'Core' },
  { id: 'java', name: 'Java', icon: 'java', category: 'Backend & Core', context: 'OOP & Enterprise', status: 'Core' },
  { id: 'kotlin', name: 'Kotlin', icon: 'kotlin', category: 'Backend & Core', context: 'JVM & Android', status: 'Core' },
  { id: 'cpp', name: 'C++', icon: 'cpp', category: 'Backend & Core', context: 'Systems Programming', status: 'Core' },
  { id: 'fastapi', name: 'FastAPI', icon: 'fastapi', category: 'Backend & Core', context: 'Async Python API', status: 'Exploring' },
  { id: 'oauth', name: 'OAuth', icon: 'oauth', category: 'Backend & Core', context: 'Delegated Auth', status: 'Exploring' },
  { id: 'jwt', name: 'JWT', icon: 'jwt', category: 'Backend & Core', context: 'Stateless Tokens', status: 'Exploring' },

  // 3. DevOps, Cloud & Databases (6)
  { id: 'mysql', name: 'MySQL', icon: 'mysql', category: 'DevOps, Cloud & DB', context: 'Relational RDBMS', status: 'Core' },
  { id: 'sqlite', name: 'SQLite', icon: 'sqlite', category: 'DevOps, Cloud & DB', context: 'Embedded SQL', status: 'Core' },
  { id: 'docker', name: 'Docker', icon: 'docker', category: 'DevOps, Cloud & DB', context: 'Containerization', status: 'Core' },
  { id: 'vercel', name: 'Vercel', icon: 'vercel', category: 'DevOps, Cloud & DB', context: 'Cloud Edge Deploy', status: 'Core' },
  { id: 'firebase', name: 'Firebase', icon: 'firebase', category: 'DevOps, Cloud & DB', context: 'BaaS & Realtime DB', status: 'Exploring' },
  { id: 'postgresql', name: 'PostgreSQL', icon: 'postgresql', category: 'DevOps, Cloud & DB', context: 'Advanced SQL DB', status: 'Exploring' },

  // 4. AI & Machine Learning (6)
  { id: 'pytorch', name: 'PyTorch', icon: 'pytorch', category: 'AI & Machine Learning', context: 'Deep Learning', status: 'Core' },
  { id: 'yolov8', name: 'YOLOv8', icon: 'yolov8', category: 'AI & Machine Learning', context: 'Object Detection', status: 'Core' },
  { id: 'opencv', name: 'OpenCV', icon: 'opencv', category: 'AI & Machine Learning', context: 'Computer Vision', status: 'Core' },
  { id: 'pandas', name: 'Pandas', icon: 'pandas', category: 'AI & Machine Learning', context: 'Dataframes & ETL', status: 'Core' },
  { id: 'numpy', name: 'NumPy', icon: 'numpy', category: 'AI & Machine Learning', context: 'Tensor Math', status: 'Core' },
  { id: 'tensorflow', name: 'TensorFlow', icon: 'tensorflow', category: 'AI & Machine Learning', context: 'ML Pipelines', status: 'Exploring' },

  // 5. Developer, Design & Workflow Tools (12)
  { id: 'git', name: 'Git', icon: 'git', category: 'Developer Tools', context: 'Version Control', status: 'Core' },
  { id: 'github', name: 'GitHub', icon: 'github', category: 'Developer Tools', context: 'Repos & Collaboration', status: 'Core' },
  { id: 'vscode', name: 'VS Code', icon: 'vscode', category: 'Developer Tools', context: 'Primary Code Editor', status: 'Core' },
  { id: 'intellij', name: 'JetBrains IntelliJ', icon: 'intellij', category: 'Developer Tools', context: 'Java / Kotlin IDE', status: 'Core' },
  { id: 'pycharm', name: 'PyCharm', icon: 'pycharm', category: 'Developer Tools', context: 'Python & AI IDE', status: 'Core' },
  { id: 'postman', name: 'Postman', icon: 'postman', category: 'Developer Tools', context: 'API Testing', status: 'Core' },
  { id: 'bruno', name: 'Bruno', icon: 'bruno', category: 'Developer Tools', context: 'Git-Friendly API Client', status: 'Core' },
  { id: 'antigravity', name: 'Antigravity', icon: 'antigravity', category: 'Developer Tools', context: 'Agentic IDE', status: 'Core' },
  { id: 'figma', name: 'Figma', icon: 'figma', category: 'Developer Tools', context: 'UI/UX & Prototyping', status: 'Core' },
  { id: 'unity', name: 'Unity', icon: 'unity', category: 'Developer Tools', context: '3D & Interactive Engine', status: 'Core' },
  { id: 'blender', name: 'Blender', icon: 'blender', category: 'Developer Tools', context: '3D Modeling & Assets', status: 'Core' },
  { id: 'trello', name: 'Trello', icon: 'trello', category: 'Developer Tools', context: 'Sprint Boards', status: 'Core' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Applied AI',
  'Full-Stack',
  'Systems & Bot',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ovalens',
    code: 'PRJ-01',
    title: 'OvaLens',
    subtitle: 'Flagship Applied AI & Product Engineering System (DevIn)',
    roleTag: 'CO-FOUNDER · SYSTEMS & PRODUCT ENGINEER',
    year: '2025',
    featuredFlagship: true,
    categories: ['Applied AI', 'Full-Stack'],
    primaryCategoryLabel: 'Applied AI · Flagship',
    summary:
      '[Placeholder — Description] Add a concise 2–3 sentence overview of OvaLens: the real-world problem it addresses, how the computer vision / full-stack pipeline works in practice, and the target impact for end users.',
    isPlaceholderContent: true,
    imageSlots: [
      'OVALENS // MAIN INTERFACE SCREENSHOT',
      'DETECTION / INFERENCE VIEWPORT',
      'SYSTEM ARCHITECTURE DIAGRAM',
    ],
    techStack: [
      { name: 'Python [Placeholder]', icon: 'python', isPlaceholder: true },
      { name: 'YOLOv8 [Placeholder]', icon: 'yolov8', isPlaceholder: true },
      { name: 'OpenCV [Placeholder]', icon: 'opencv', isPlaceholder: true },
      { name: 'Expo / React [Placeholder]', icon: 'expo', isPlaceholder: true },
    ],
    githubUrl: 'https://github.com/',
    githubLabel: 'GitHub Repo [Placeholder]',
    caseStudy: {
      problem:
        '[Placeholder — Problem Statement] Describe the real-world domain challenge behind OvaLens, existing manual bottlenecks, and why an applied software/AI solution was needed.',
      constraints: [
        '[Placeholder] Constraint 01 — e.g., accuracy, field lighting, or mobile usability target',
        '[Placeholder] Constraint 02 — e.g., inference speed or low-bandwidth requirement',
        '[Placeholder] Constraint 03 — e.g., data privacy or deployment environment',
      ],
      architectureNodes: [
        {
          stage: 'STAGE 01 // INPUT',
          title: '[Placeholder] Capture Layer',
          spec: 'Image / client input specification',
        },
        {
          stage: 'STAGE 02 // AI ENGINE',
          title: '[Placeholder] Vision / ML Pipeline',
          spec: 'PyTorch / YOLOv8 / OpenCV processing',
        },
        {
          stage: 'STAGE 03 // BACKEND',
          title: '[Placeholder] API & Persistence',
          spec: 'Application server & database schema',
        },
        {
          stage: 'STAGE 04 // CLIENT UI',
          title: '[Placeholder] User Interface',
          spec: 'Actionable results & reporting view',
        },
      ],
      architectureSummary:
        '[Placeholder — Architecture Overview] Summarize how data flows from user capture through model inference, API validation, and database storage.',
      tradeoffs: [
        {
          decision: '[Placeholder] Key Technical Decision 01',
          alternative: 'Alternative approach considered',
          rationale:
            'Explain why you selected this architecture, model, or framework to balance speed, maintainability, and real-world reliability.',
        },
      ],
      outcomes: [
        {
          value: '[Metric 01]',
          label: 'Model / System Accuracy',
          detail: 'Replace with benchmark or validation figure',
        },
        {
          value: '[Metric 02]',
          label: 'Processing Latency',
          detail: 'Replace with average response / inference speed',
        },
        {
          value: '[Metric 03]',
          label: 'Real-World Impact',
          detail: 'Replace with user adoption or workflow milestone',
        },
      ],
    },
  },
  {
    id: 'quorum',
    code: 'PRJ-02',
    title: 'Quorum',
    subtitle: 'Student Council Election & Voter Management System',
    roleTag: 'FULL-STACK & DESKTOP SYSTEMS DEVELOPER',
    year: '2025',
    categories: ['Full-Stack'],
    primaryCategoryLabel: 'Full-Stack',
    summary:
      'A desktop election management platform built with Java Swing, JDBC, and MySQL under an MVC/DAO architecture. Features SHA-256 hashed authentication, admin voter verification, automatic date-driven election lifecycle tracking, role-based dashboards, ballot casting, and candidacy filing.',
    isPlaceholderContent: false,
    imageSlots: [
      '/images/Selected_Works/Quorum/01_quorum_login.png',
      '/images/Selected_Works/Quorum/02_quorum_dashboard.png',
      '/images/Selected_Works/Quorum/03_quorum_voting_and_apply.png',
    ],
    techStack: [
      { name: 'Java', icon: 'java' },
      { name: 'Java Swing', icon: 'javaswing' },
      { name: 'JDBC', icon: 'jdbc' },
      { name: 'MySQL', icon: 'mysql' },
    ],
    githubUrl: 'https://github.com/Nathingcaf',
    githubLabel: 'GitHub Repo',
    caseStudy: {
      problem:
        'Campus student council elections often rely on manual paper ballots, ad-hoc spreadsheets, and error-prone voter verification—slowing down tallying and weakening auditability.',
      constraints: [
        'Role-isolated access between student voters and election administrators',
        'Hashed credential storage and explicit admin account approval before voting',
        'Deterministic election states (Coming, Active, Ended) driven by LocalDate schedules',
      ],
      architectureNodes: [
        {
          stage: 'STAGE 01 // VIEW',
          title: 'Java Swing Civic UI',
          spec: 'Custom UITheme with Poppins typography & role-based dashboards',
        },
        {
          stage: 'STAGE 02 // CONTROLLER',
          title: 'MVC Controllers & Auth',
          spec: 'SHA-256 password hashing & ElectionStatus lifecycle validation',
        },
        {
          stage: 'STAGE 03 // DATA ACCESS',
          title: 'DAO + JDBC Layer',
          spec: 'Prepared statements via mysql-connector-j-9.3.0.jar',
        },
        {
          stage: 'STAGE 04 // STORAGE',
          title: 'MySQL Relational DB',
          spec: 'Normalized tables for accounts, elections, candidates & ballots',
        },
      ],
      architectureSummary:
        'Structured around strict MVC/DAO separation so UI screens communicate through controllers and parameterized JDBC queries, backed by MySQL and SHA-256 password hashing.',
      tradeoffs: [
        {
          decision: 'Date-Driven Lifecycle Utility',
          alternative: 'Manual status toggles by admins',
          rationale:
            'Computing Coming, Active, and Ended states directly from election dates eliminates forgotten state switches and prevents premature or late ballot casting.',
        },
      ],
      outcomes: [
        {
          value: 'SHA-256',
          label: 'Credential Security',
          detail: 'Hex-encoded password hashing in PasswordUtil.java',
        },
        {
          value: '3 States',
          label: 'Auto Lifecycle',
          detail: 'Coming, Active, and Ended computed via LocalDate',
        },
        {
          value: 'MVC/DAO',
          label: 'Architecture',
          detail: 'Clean separation across view, controller, model & util',
        },
      ],
    },
  },
  {
    id: 'kawayan-collective',
    code: 'PRJ-03',
    title: 'Kawayan Collective',
    subtitle: 'Full-Stack Web Platform & Digital Showcase',
    roleTag: 'FULL-STACK DEVELOPER',
    year: '2024',
    categories: ['Full-Stack'],
    primaryCategoryLabel: 'Full-Stack',
    summary:
      '[Placeholder — Description] Add a concise summary of Kawayan Collective: the organization or community it serves, core full-stack features built, and overall user experience.',
    isPlaceholderContent: true,
    imageSlots: ['KAWAYAN COLLECTIVE // LANDING & PLATFORM UI', 'DASHBOARD / CATALOG VIEW'],
    techStack: [
      { name: 'Frontend [Placeholder]', icon: 'javascript', isPlaceholder: true },
      { name: 'Backend [Placeholder]', icon: 'php', isPlaceholder: true },
      { name: 'Database [Placeholder]', icon: 'mysql', isPlaceholder: true },
    ],
    githubUrl: 'https://github.com/',
    githubLabel: 'GitHub Repo [Placeholder]',
    caseStudy: {
      problem:
        '[Placeholder — Problem Statement] Describe the digital presence, content management, or operational need behind Kawayan Collective.',
      constraints: [
        '[Placeholder] Responsive layout across mobile and desktop devices',
        '[Placeholder] Clean data modeling and maintainable backend structure',
      ],
      architectureNodes: [
        {
          stage: 'STAGE 01 // FRONTEND',
          title: '[Placeholder] Web Interface',
          spec: 'Responsive UI & interactive views',
        },
        {
          stage: 'STAGE 02 // BACKEND & DB',
          title: '[Placeholder] Application Server',
          spec: 'Server routing, auth & SQL persistence',
        },
      ],
      architectureSummary:
        '[Placeholder — Architecture Overview] Explain how the frontend communicates with backend controllers and relational storage.',
      tradeoffs: [
        {
          decision: '[Placeholder] Stack & Deployment Choice',
          alternative: 'Alternative platform',
          rationale:
            'Summarize why the chosen stack best fit the project timeline and maintainability goals.',
        },
      ],
      outcomes: [
        {
          value: '[Metric 01]',
          label: 'Core Modules Shipped',
          detail: 'Replace with key delivered features',
        },
        {
          value: '[Metric 02]',
          label: 'Performance / UX',
          detail: 'Replace with Lighthouse or load benchmark',
        },
        {
          value: '[Metric 03]',
          label: 'Stakeholder Outcome',
          detail: 'Replace with community / client feedback',
        },
      ],
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'PRESENT // CO-FOUNDER',
    location: 'Negros Oriental & Cebu, PH',
    role: 'Co-Founder & Systems & Product Engineer',
    organization: 'DevIn',
    productHighlight: 'OvaLens',
    domainTag: 'PRODUCT · SYSTEMS · APPLIED AI',
    kind: 'work',
    descriptionPlaceholder:
      '[Placeholder — Description] Add your core responsibilities at DevIn: co-founding vision, architecting OvaLens end-to-end, coordinating engineering milestones, and translating real-world user needs into shipped product features.',
    bullets: [
      '[Placeholder — Impact Bullet 01] Detail your systems engineering architecture and technical leadership on OvaLens.',
      '[Placeholder — Impact Bullet 02] Highlight model integration, full-stack pipeline reliability, or product validation milestones.',
    ],
    imagePlaceholders: [
      'DEVIN // OVALENS PRODUCT PREVIEW [IMAGE PLACEHOLDER 01]',
      'SYSTEM ARCHITECTURE / TEAM SNAPSHOT [IMAGE PLACEHOLDER 02]',
    ],
    techStack: [
      { name: 'Python [Placeholder]', icon: 'python', isPlaceholder: true },
      { name: 'PyTorch / YOLOv8 [Placeholder]', icon: 'yolov8', isPlaceholder: true },
      { name: 'OpenCV [Placeholder]', icon: 'opencv', isPlaceholder: true },
      { name: 'Full-Stack Web/Mobile [Placeholder]', icon: 'react', isPlaceholder: true },
      { name: 'Docker [Placeholder]', icon: 'docker', isPlaceholder: true },
    ],
    githubUrl: 'https://github.com/',
    githubLabel: 'GitHub Repo [Placeholder]',
    isPlaceholder: true,
  },
  {
    period: '1-YEAR TERM // LEADERSHIP',
    location: 'Foundation University · College of Computer Studies',
    role: 'Secretary, Executive Council of Student Leaders (ECSL)',
    organization: 'Executive Council of Student Leaders (ECSL)',
    domainTag: 'LEADERSHIP · OPERATIONS · CCS',
    kind: 'leadership',
    descriptionPlaceholder:
      "Directed administrative operations, official documentation, and internal communications for the College of Computer Studies' student organization, recognized by Foundation University.",
    bullets: [
      'Managed official council records, meeting minutes, and institutional correspondence for the College of Computer Studies.',
      'Coordinated internal communications and operational workflows across student leadership initiatives recognized by Foundation University.',
    ],
    techStack: [],
    isPlaceholder: false,
  },
  {
    period: 'UNDERGRADUATE // BSIT',
    location: 'Dumaguete City, Negros Oriental',
    role: 'Bachelor of Science in Information Technology (BSIT Student)',
    organization: 'Foundation University',
    domainTag: 'EDUCATION · HONORS · SOFTWARE ENGINEERING',
    kind: 'education',
    descriptionPlaceholder:
      'Pursuing a B.S. in Information Technology at Foundation University while building scalable full-stack applications and applied AI solutions grounded in real-world problems.',
    bullets: [
      'President Awardee (2023/2024) and Dean’s Awardee (2024–Current) for sustained academic excellence.',
      'Developing full-stack web, mobile, and applied computer vision software projects solving practical domain challenges.',
      'Actively expanding modern TypeScript, React/Next.js, FastAPI, cloud database, and ML engineering workflows.',
    ],
    techStack: [
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'PHP', icon: 'php' },
      { name: 'MySQL', icon: 'mysql' },
    ],
    isPlaceholder: false,
  },
];
