export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Pranay Ghavghave',
  uppercaseName: 'PRANAY GHAVGHAVE',
  subtitle: 'B.Tech CSE Student | Developer | AI Enthusiast',
  headline: 'Building Intelligent Digital Experiences.',
  intro:
    'Computer Science & Engineering student passionate about Web Development, Artificial Intelligence and modern software technologies.',
  aboutParagraphs: [
    'I am a Computer Science & Engineering undergraduate focused on crafting resilient web applications, exploring applied artificial intelligence, and engineering software with precision and clarity.',
    'Currently pursuing my B.Tech at the Faculty of Engineering & Technology, Datta Meghe Institute of Higher Education & Research (DMIHER), Sawangi, Wardha, I bridge foundational systems thinking with modern full-stack architectures and security-conscious design.',
  ],
  education: {
    degree: 'B.Tech Computer Science & Engineering',
    shortDegree: 'B.Tech CSE',
    institute:
      'Faculty of Engineering & Technology,Adani Institute of Higher Education and Research (Deemed to be University). Sawangi (Meghe), Wardha - 442107, Maharashtra, India ',
    shortInstitute: 'DMIHER, Sawangi, Wardha',
    duration: '2024–2028',
  },
  interests: [
    'Web Development',
    'Artificial Intelligence',
    'Full-Stack Development',
    'Cybersecurity',
  ],
  contact: {
    email: 'pranayghavghave@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pranay-ghavghave',
    github: 'https://github.com/Pra-2514',
    finalHeading: "LET'S BUILD SOMETHING EXTRAORDINARY.",
  },
};

export const SKILL_GROUPS = [
  {
    id: 'programming',
    category: 'Programming',
    subtitle: 'Core Languages & Logic',
    accent: 'from-red-500/80 to-orange-500/60',
    items: [
      { name: 'C', role: 'Systems & Foundations', glyph: '01' },
      { name: 'C++', role: 'Algorithms & OOP', glyph: '02' },
      { name: 'JavaScript', role: 'Web & Async Runtime', glyph: '03' },
    ],
  },
  {
    id: 'web',
    category: 'Web Development',
    subtitle: 'Interfaces & Server Architecture',
    accent: 'from-orange-500/80 to-red-500/60',
    items: [
      { name: 'HTML', role: 'Semantic Markup', glyph: '04' },
      { name: 'CSS', role: 'Responsive Styling', glyph: '05' },
      { name: 'React', role: 'Component UI', glyph: '06' },
      { name: 'Node.js', role: 'Backend Runtime', glyph: '07' },
      { name: 'PHP', role: 'Server-Side Web', glyph: '08' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    subtitle: 'Persistence & Structured Data',
    accent: 'from-red-600/80 to-amber-500/60',
    items: [
      { name: 'MongoDB', role: 'Document Store', glyph: '09' },
      { name: 'MySQL', role: 'Relational SQL', glyph: '10' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    subtitle: 'Workflow & Version Control',
    accent: 'from-zinc-400/80 to-red-500/60',
    items: [
      { name: 'Git', role: 'Version Control', glyph: '11' },
      { name: 'GitHub', role: 'Collaboration & Hosting', glyph: '12' },
      { name: 'VS Code', role: 'Development Environment', glyph: '13' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'self-portfolio',
    index: '01',
    title: 'Self Portfolio',
    tagline: 'Cinematic Katana-Inspired Developer Showcase',
    description:
      'A personal developer portfolio engineered with a procedural katana-drawing opening sequence, synthesized Web Audio resonance, fluid Framer Motion transitions, and a refined dark editorial layout.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Web Audio API'],
    githubUrl: 'https://github.com/Pra-2514',
    demoUrl: '#home',
    demoLabel: 'Live Experience',
    theme: 'crimson',
  },
  {
    id: 'newsnest',
    index: '02',
    title: 'NewsNest',
    tagline: 'Curated Digital News Platform',
    description:
      'A streamlined news aggregation web application built to deliver structured headlines, topic-driven discovery, and a distraction-free reading workflow across devices.',
    technologies: ['JavaScript', 'React', 'HTML', 'CSS', 'Node.js'],
    githubUrl: 'https://github.com/Pra-2514',
    demoUrl: null,
    theme: 'ember',
  },
  {
    id: 'agentic-gdt',
    index: '03',
    title: 'Agentic AI-Based Engineering Drawing Understanding and GD&T Recognition',
    tagline: 'YOLOv8 + OCR + Vision-Language Models',
    description:
      'An agentic multimodal intelligence pipeline integrating YOLOv8 symbol detection, OCR text extraction, and Vision-Language Models to parse complex engineering blueprints and interpret Geometric Dimensioning & Tolerancing (GD&T) specifications.',
    technologies: ['YOLOv8', 'OCR', 'Vision-Language Models', 'Agentic AI'],
    githubUrl: 'https://github.com/Pra-2514',
    demoUrl: null,
    theme: 'steel',
  },
  {
    id: 'cloud-healthcare-dlp',
    index: '04',
    title: 'Cloud Healthcare Data Leakage Prevention (DLP)',
    tagline: 'Sensitive Medical Data Protection Architecture',
    description:
      'A cybersecurity-focused solution designed to monitor, detect, and prevent unauthorized exposure or exfiltration of sensitive healthcare records across cloud-hosted environments.',
    technologies: ['Cybersecurity', 'Cloud DLP', 'Access Control', 'MySQL'],
    githubUrl: 'https://github.com/Pra-2514',
    demoUrl: null,
    theme: 'amber',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'techfest-iitb',
    period: '2026',
    title: 'College Ambassador – Techfest, IIT Bombay',
    organization: 'Techfest, IIT Bombay',
    type: 'Leadership & Representation',
    description:
      'Represented Techfest, IIT Bombay as College Ambassador, facilitating outreach, student engagement, and technical event coordination on campus.',
  },
  {
    id: 'hedera-hcf',
    period: 'August 2026',
    title: 'Hedera Certified Foundation (HCF)',
    organization: 'Hedera',
    type: 'Certification',
    description:
      'Earned the Hedera Certified Foundation (HCF) credential, demonstrating foundational proficiency in distributed ledger concepts and the Hedera ecosystem.',
  },
];
