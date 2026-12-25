import React, { Component, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';

const PROFILE = {
  firstName: 'Aleena',
  fullName: 'Aleena Thankachan',
  email: 'aleenathankachan118@gmail.com',
  phone: '+91-7306889739',
  linkedInHandle: 'aleenathankachan118',
  linkedInUrl: 'https://www.linkedin.com/in/aleenathankachan118',
  location: 'Kochi',
  locationFull: 'Kochi, India',
  languages: ['English', 'Malayalam'],
  interests: [
    'Gym',
    'Sports',
    'Hiking',
    'Rap & Music',
    'Fashion',
    'Tech Fashion',
    'Design',
    'Coding',
  ],
};

const MAIL_SUBJECT = 'Hello Aleena - Connecting from your portfolio';
const MAILTO_URL = `mailto:${PROFILE.email}?subject=${encodeURIComponent(MAIL_SUBJECT)}`;
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(MAIL_SUBJECT)}`;
const PHONE_HREF = `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`;

const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap';

if (typeof document !== 'undefined') {
  if (!document.querySelector('link[data-portfolio-fonts="preconnect-api"]')) {
    const pc1 = document.createElement('link');
    pc1.rel = 'preconnect';
    pc1.href = 'https://fonts.googleapis.com';
    pc1.setAttribute('data-portfolio-fonts', 'preconnect-api');
    document.head.appendChild(pc1);
  }
  if (!document.querySelector('link[data-portfolio-fonts="preconnect-static"]')) {
    const pc2 = document.createElement('link');
    pc2.rel = 'preconnect';
    pc2.href = 'https://fonts.gstatic.com';
    pc2.crossOrigin = 'anonymous';
    pc2.setAttribute('data-portfolio-fonts', 'preconnect-static');
    document.head.appendChild(pc2);
  }
  if (!document.querySelector('link[data-portfolio-fonts="stylesheet"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = GOOGLE_FONTS_HREF;
    link.setAttribute('data-portfolio-fonts', 'stylesheet');
    document.head.appendChild(link);
  }
}

const img2Sources = ['/img/img2.jpeg', '/img/img2.jpg', '/img/img2.png'];
const img3Sources = ['/img/img3.png', '/img/img3.jpeg', '/img/img3.jpg'];

const NAV_ITEMS = [
  { id: 'lore', label: 'Lore' },
  { id: 'craft', label: 'Craft' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Work' },
  { id: 'certs', label: 'Certs' },
  { id: 'beyond', label: 'Beyond' },
];

const CAPABILITIES = [
  {
    id: 'delivery',
    num: '01',
    title: 'Stakeholder &',
    accent: 'delivery ops',
    summary:
      'Turning scattered tasks, cross-team messages, and tight timelines into calm, predictable execution.',
    tags: [
      'Project Coordination',
      'Event Logistics',
      'Cross-Team Alignment',
      'Process Documentation',
      'Status Tracking',
      'Issue Escalation',
      'Schedule Management',
    ],
  },
  {
    id: 'analysis',
    num: '02',
    title: 'Systems &',
    accent: 'business analysis',
    summary:
      'Auditing workflows, validating CRM records, and spotting data gaps before they turn into bottlenecks.',
    tags: [
      'CRM Systems',
      'Workflow Mapping',
      'Data Validation',
      'Requirement Analysis',
      'Reporting & Metrics',
      'Google Analytics',
      'MS Excel',
      'MS Office',
    ],
  },
  {
    id: 'support',
    num: '03',
    title: 'Reliability &',
    accent: 'tech support',
    summary:
      'Hands-on debugging, structured root-cause analysis, and clear communication when things break under pressure.',
    tags: [
      'Testing & Debugging',
      'Root-Cause Analysis',
      'REST API Troubleshooting',
      'Database Inspection',
      'Incident Resolution',
      'User Support',
      'Operational Accuracy',
    ],
  },
  {
    id: 'engineering',
    num: '04',
    title: 'Engineering &',
    accent: 'devops pipeline',
    summary:
      'Building responsive web apps end to end while keeping source control and delivery pipelines clean and repeatable.',
    tags: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'Python',
      'Flask',
      'MongoDB',
      'MySQL',
      'HTML & CSS',
      'Flutter Basics',
      'Git',
      'GitHub',
      'Jenkins',
      'CI/CD Pipelines',
    ],
  },
];

const EXPERIENCE = [
  {
    id: 'speridian',
    role: 'Process Consultant',
    org: 'Speridian Technologies',
    location: 'Kochi',
    period: 'June 2026 – November 2026',
    tag: 'CRM & OPERATIONS',
    summary: 'Kept business applications, CRM records, and multi-step operational workflows clean and audit-ready.',
    bullets: [
      'Worked with CRM systems and business applications, maintaining accurate records and validating information.',
      'Analyzed workflows, identified data inconsistencies, and coordinated issue resolution across stakeholders.',
      'Maintained process documentation and operational accuracy through consistent data validation and workflow monitoring.',
    ],
  },
  {
    id: 'spectrum',
    role: 'MERN Stack Intern',
    org: 'Spectrum Softtech Solutions',
    location: 'Kochi',
    period: 'May 2025 – June 2025',
    tag: 'FULL-STACK',
    summary: 'Built, tested, and debugged production web application features across frontend, backend, and database layers.',
    bullets: [
      'Developed and debugged web application features, resolving technical issues and improving application functionality.',
      'Worked with React, JavaScript, Node.js, Express.js, and MongoDB to support application development.',
    ],
  },
];

const LEADERSHIP = {
  role: 'Event Coordinator',
  org: 'Thejomaya',
  tag: 'LEADERSHIP',
  summary:
    'Led team coordination, managed event logistics, and ensured smooth end-to-end event execution.',
  highlights: [
    'Aligned volunteer and organizing teams around clear run-of-show timelines.',
    'Handled scheduling, venue logistics, and on-ground troubleshooting during live execution.',
    'Kept communication flowing smoothly so every segment stayed on schedule.',
  ],
};

const EDUCATION = [
  {
    id: 'bca',
    institution: 'Saintgits College of Applied Sciences',
    degree: 'Bachelor of Computer Application (BCA)',
    period: '2023 – 2026',
    note: 'Foundation in software engineering, database systems, web technologies, and applied research.',
  },
  {
    id: 'plus2',
    institution: 'St George Higher Secondary School',
    degree: '+2 Computer Science',
    period: '2022 – 2023',
    note: 'Core computer science, programming logic, and mathematics.',
  },
  {
    id: 'tenth',
    institution: "Sacred Heart's GHS",
    degree: '10th Science',
    period: '2020 – 2021',
    note: 'General sciences and foundational academics.',
  },
];

const PROJECTS = [
  {
    id: 'drezn',
    category: 'ai',
    label: 'AI & Full-Stack',
    index: '01',
    title: 'DREZN',
    subtitle: 'AI Fashion Intelligence Platform',
    year: 'Main Project',
    summary:
      'One of my main projects — a full-stack AI fashion platform combining a designing canvas, AI design generation, fashion archetype insights, current market-value checks, and study modules.',
    highlights: [
      'Built an interactive designing canvas paired with AI to generate concepts and insights from user inputs.',
      'Added fashion archetype analysis and current market-value estimation for created designs.',
      'Included designing study modules to support creative learning right inside the platform.',
      'Refined output relevance and usability through iterative full-stack testing.',
    ],
    stack: ['LLMs', 'React', 'Python', 'Flask', 'Design Canvas', 'UI/UX'],
  },
  {
    id: 'orphanage',
    category: 'web',
    label: 'Web App',
    index: '02',
    title: 'Orphanage Management',
    subtitle: 'Centralized Records & Workflow System',
    year: 'Project',
    summary:
      'A structured web application built to replace fragmented manual records with organized database workflows and fast access.',
    highlights: [
      'Built a web-based system to manage records and streamline daily administrative workflows.',
      'Improved data handling, accuracy, and usability through normalized relational database design.',
      'Focused on clear navigation so day-to-day users could update and verify records effortlessly.',
    ],
    stack: ['Web App', 'MySQL', 'Structured DB', 'Workflows', 'UI/UX'],
  },
  {
    id: 'icdeadm',
    category: 'research',
    label: 'Research',
    index: '03',
    title: 'SAR vs Optical Mapping',
    subtitle: 'Published Paper · ICDEADM 2026',
    year: '2026',
    paperTitle:
      'Comparative Analysis of SAR and Optical Imagery for Disaster Mapping Using Machine Learning and a Decision Framework',
    summary:
      'Peer-reviewed research comparing radar and optical satellite imagery through machine learning models to guide disaster-response mapping.',
    highlights: [
      'Authored and published at ICDEADM 2026.',
      'Compared SAR radar and optical satellite imagery strengths across challenging visibility and terrain conditions.',
      'Structured a practical machine-learning decision framework supporting disaster mapping workflows.',
    ],
    stack: ['Machine Learning', 'SAR Imagery', 'Optical Imagery', 'Decision Framework', 'ICDEADM 2026'],
  },
];

const CERTIFICATIONS = [
  {
    id: 'g-analytics',
    emblem: 'google',
    category: 'analytics',
    categoryLabel: 'Analytics',
    title: 'Google Analytics Certification',
    issuer: 'Google',
    date: 'BCA ’23–’26',
    credentialId: '',
    detail:
      'Validated understanding of digital measurement, event tracking, audience insights, and performance reporting workflows.',
  },
  {
    id: 'deep-learning',
    emblem: 'simplilearn',
    category: 'ai',
    categoryLabel: 'AI & ML',
    title: 'Deep Learning',
    issuer: 'Simplilearn · SkillUP',
    date: '10 Aug 2025',
    credentialId: '8764458',
    detail:
      'Covered neural network architectures, training fundamentals, and applied deep learning concepts.',
  },
  {
    id: 'flutter-intro',
    emblem: 'simplilearn',
    category: 'dev',
    categoryLabel: 'Development',
    title: 'Introduction to Flutter Course',
    issuer: 'Simplilearn · SkillUP',
    date: '16 Aug 2025',
    credentialId: '8797236',
    detail:
      'Introduced cross-platform mobile UI building blocks, widget trees, and state basics with Flutter.',
  },
  {
    id: 'flutter-workshop',
    emblem: 'spectrum',
    category: 'dev',
    categoryLabel: 'Development',
    title: 'Workshop on Flutter App Development',
    issuer: 'Spectrum Softtech Solutions Pvt. Ltd., Kochi',
    date: '15 Mar 2025',
    credentialId: 'Spec/Koc/Workshop_on_Flutter_App_Development/03/2025',
    detail:
      'Hands-on participation certificate for the Flutter App Development workshop conducted on 13 March 2025 in Kochi, signed by the Chief Technology Officer.',
  },
  {
    id: 'prompt-eng',
    emblem: 'vanderbilt',
    category: 'ai',
    categoryLabel: 'AI & ML',
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Vanderbilt University · Coursera',
    date: '31 Oct 2023',
    credentialId: '',
    detail:
      'Completed the Vanderbilt University course taught by Dr. Jules White, covering structured prompting patterns and iterative LLM refinement.',
  },
  {
    id: 'pytorch-pneumonia',
    emblem: 'coursera',
    category: 'ai',
    categoryLabel: 'AI & ML',
    title: 'Pneumonia Classification using PyTorch',
    issuer: 'Coursera Project Network',
    date: '20 Oct 2023',
    credentialId: '',
    detail:
      'Guided computer vision project taught by Parth Dhameliya applying PyTorch image classification pipelines to medical imaging.',
  },
];

const STRIP_ITEMS = [
  { id: 'gym', title: 'Gym & Sports', sub: 'discipline · stamina', tilt: '-rotate-2' },
  { id: 'hiking', title: 'Hiking', sub: 'forest trails · reset', tilt: 'rotate-1' },
  { id: 'music', title: 'Rap & Music', sub: 'bars · heavy beats', tilt: '-rotate-1' },
  { id: 'fashion', title: 'Tech Fashion', sub: 'clean fits · craft', tilt: 'rotate-2' },
];

const MARQUEE_WORDS = [
  'SYSTEMS',
  'DELIVERY',
  'DEVOPS',
  'ANALYTICS',
  'WORKFLOWS',
  'AI',
  'DESIGN',
  'COORDINATION',
];

class PortfolioErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {}

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5] text-[#171314] p-6">
          <div className="max-w-md text-center space-y-4">
            <h1 className="text-2xl font-extrabold uppercase tracking-tight">Something tripped</h1>
            <p className="text-sm opacity-75">
              Hit reload below to bring the portfolio right back up.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-[#8B0F23] text-white text-sm font-bold cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const Icon = {
  Sun: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  ),
  Moon: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
    </svg>
  ),
  Menu: ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  Close: ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  Plus: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  ArrowUpRight: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  ),
  ArrowUp: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  ),
  Mail: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  Phone: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.11 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  ),
  Copy: ({ className = 'w-3.5 h-3.5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  LinkedIn: ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.34V10.1H5.93v7.24h2.41ZM7.14 9.11a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm10.2 8.23v-3.97c0-2.12-1.13-3.1-2.64-3.1a2.28 2.28 0 0 0-2.06 1.14h-.03V10.1h-2.31v7.24h2.4v-3.58c0-.94.18-1.86 1.35-1.86s1.17 1.07 1.17 1.92v3.52h2.12Z" />
    </svg>
  ),
  Flip: ({ className = 'w-3.5 h-3.5' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
      <path d="M8 16H3v5" />
    </svg>
  ),
};

function EditorialPortraitPlaceholder({ variant = 'toon', darkMode = false }) {
  const accent = darkMode ? '#FF5E7E' : '#8B0F23';
  if (variant === 'irl') {
    return (
      <svg viewBox="0 0 320 380" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="320" height="380" fill={darkMode ? '#1A1318' : '#2C1B17'} />
        <rect x="0" y="0" width="94" height="380" fill={darkMode ? '#271E24' : '#7B4028'} />
        <rect x="0" y="0" width="44" height="380" fill="#F4EDE5" opacity="0.9" />
        <circle cx="176" cy="160" r="64" fill="#E6B28D" />
        <path d="M108 175c0-48 28-86 68-86s68 38 68 86c-8-14-14-26-22-40-10-16-24-22-46-22s-36 6-46 22c-8 14-14 26-22 40Z" fill="#1B191B" />
        <path d="M112 190c-6 26-4 46 6 58 8-12 12-26 14-42M240 190c6 26 4 46-6 58-8-12-12-26-14-42" fill="#1B191B" />
        <circle cx="154" cy="158" r="5" fill="#1D1614" />
        <circle cx="198" cy="158" r="5" fill="#1D1614" />
        <path d="M161 186q15 11 30 0" stroke="#7A2932" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M116 380v-96c0-26 22-42 60-42s60 16 60 42v96Z" fill="#D21C34" />
        <rect x="116" y="274" width="120" height="10" fill="#FFFFFF" opacity="0.9" />
        <rect x="116" y="302" width="120" height="10" fill="#FFFFFF" opacity="0.9" />
        <rect x="116" y="330" width="120" height="10" fill="#FFFFFF" opacity="0.9" />
        <rect x="116" y="358" width="120" height="10" fill="#FFFFFF" opacity="0.9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 380" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="320" height="380" fill={darkMode ? '#1A1318' : '#F3EAD9'} />
      <circle cx="256" cy="84" r="14" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.6" />
      <path d="M58 96l10 18-10 18-10-18Z" fill={accent} opacity="0.45" />
      <path d="M74 218c-6-58 26-126 86-126s92 68 86 126c14 14 10 38-8 50-12 8-22 10-32 14H114c-10-4-20-6-32-14-18-12-22-36-8-50Z" fill="#181619" />
      <path d="M126 244h68v56h-68z" fill="#E3A87D" />
      <ellipse cx="160" cy="176" rx="58" ry="68" fill="#E3A87D" stroke="#181619" strokeWidth="4" />
      <path d="M100 162c6-42 36-62 60-62s54 20 60 62c-16-22-34-34-44-36-8 14-12 24-16 32-4-8-8-18-16-32-10 2-28 14-44 36Z" fill="#181619" />
      <path d="M132 162q10-6 18 0M170 162q10-6 18 0" stroke="#181619" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="141" cy="176" r="5" fill="#181619" />
      <circle cx="179" cy="176" r="5" fill="#181619" />
      <path d="M144 208q16 12 32 0" stroke="#7A2932" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M62 380c4-64 38-96 98-96s94 32 98 96Z" fill="#201E22" stroke="#181619" strokeWidth="4" />
    </svg>
  );
}

function SmartPhoto({
  sources,
  alt,
  className = '',
  style = {},
  fallbackVariant = 'toon',
  darkMode = false,
}) {
  const sourcesKey = sources.join('|');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [sourcesKey]);

  const currentSrc = sources[index];

  if (!currentSrc) {
    return (
      <div className={className} style={style}>
        <EditorialPortraitPlaceholder variant={fallbackVariant} darkMode={darkMode} />
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      onError={() => setIndex((prev) => prev + 1)}
    />
  );
}

function HeroDoodles({ color }) {
  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 64 64" className="hidden sm:block absolute left-[5%] top-[16%] w-10 md:w-12 opacity-80 hero-float" style={{ color }}>
        <path d="M32 6l6 20 20 6-20 6-6 20-6-20-20-6 20-6Z" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 64 64" className="hidden md:block absolute left-[10%] bottom-[16%] w-12 opacity-70 hero-float-delay" style={{ color }}>
        <rect x="8" y="14" width="48" height="36" rx="10" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <path d="M24 26l-7 6 7 6M40 26l7 6-7 6M34 23l-4 18" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 64 64" className="hidden sm:block absolute left-[22%] bottom-[8%] w-9 opacity-65 hero-float" style={{ color }}>
        <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="3.2" />
        <circle cx="24" cy="27" r="2.8" fill="currentColor" />
        <circle cx="40" cy="27" r="2.8" fill="currentColor" />
        <path d="M22 39q10 10 20 0" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 64 64" className="hidden sm:block absolute right-[6%] top-[18%] w-11 opacity-75 hero-float-delay" style={{ color }}>
        <path d="M12 18h40v24a4 4 0 0 1-4 4H26l-10 8v-8h-4a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
        <circle cx="24" cy="32" r="2.5" fill="currentColor" />
        <circle cx="32" cy="32" r="2.5" fill="currentColor" />
        <circle cx="40" cy="32" r="2.5" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 64 64" className="hidden md:block absolute right-[12%] bottom-[16%] w-11 opacity-80 hero-float" style={{ color }}>
        <path d="M32 8l3.5 14.5L50 26l-14.5 3.5L32 44l-3.5-14.5L14 26l14.5-3.5Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 64 64" className="hidden lg:block absolute right-[24%] top-[12%] w-8 opacity-60 hero-float-delay" style={{ color }}>
        <path d="M32 52S12 38 12 24a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 14-20 28-20 28Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function WorkArtPlate({ id, darkMode }) {
  const uid = useId().replace(/:/g, '');
  if (id === 'drezn') {
    const bgId = `drezn-bg-${uid}`;
    const chartId = `drezn-chart-${uid}`;
    const accent = darkMode ? '#FF5E7E' : '#E03E58';
    return (
      <svg viewBox="0 0 560 360" className="w-full h-full block" role="img" aria-label="DREZN AI fashion design canvas graphic">
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={darkMode ? '#14111B' : '#1E1418'} />
            <stop offset="100%" stopColor={darkMode ? '#29101D' : '#3E0D19'} />
          </linearGradient>
          <linearGradient id={chartId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="560" height="360" fill={`url(#${bgId})`} />
        <g opacity="0.1" stroke="#FAF8F5" strokeWidth="1">
          <path d="M0 60h560M0 120h560M0 180h560M0 240h560M0 300h560M80 0v360M160 0v360M240 0v360M320 0v360M400 0v360M480 0v360" />
        </g>

        <rect x="34" y="34" width="276" height="256" rx="16" fill="#FAF8F5" fillOpacity="0.06" stroke="#FAF8F5" strokeOpacity="0.22" strokeWidth="1.2" />
        <line x1="34" y1="62" x2="310" y2="62" stroke="#FAF8F5" strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="52" cy="48" r="3.5" fill={accent} />
        <circle cx="65" cy="48" r="3.5" fill="#F2C69B" opacity="0.8" />
        <circle cx="78" cy="48" r="3.5" fill="#FAF8F5" opacity="0.35" />
        <text x="294" y="51" textAnchor="end" fill="#FAF8F5" opacity="0.65" fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
          DESIGN CANVAS
        </text>

        <g stroke="#FAF8F5" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 4">
          <line x1="172" y1="76" x2="172" y2="274" />
          <line x1="68" y1="138" x2="276" y2="138" />
          <line x1="94" y1="218" x2="250" y2="218" />
        </g>
        <path
          d="M148 96L172 106L196 96L238 118L222 152L204 146L212 246L132 246L140 146L122 152L106 118Z"
          fill="#FAF8F5"
          fillOpacity="0.11"
          stroke="#FAF8F5"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M148 96L172 158L196 96" fill="none" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="172" y1="158" x2="172" y2="246" stroke="#FAF8F5" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="4 4" />
        <path d="M138 190h20M186 190h20" stroke="#FAF8F5" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="172" cy="158" r="4" fill={accent} />
        <circle cx="106" cy="118" r="3" fill="#FAF8F5" />
        <circle cx="238" cy="118" r="3" fill="#FAF8F5" />
        <rect x="52" y="256" width="12" height="12" rx="3" fill="#FAF8F5" />
        <rect x="69" y="256" width="12" height="12" rx="3" fill={accent} />
        <rect x="86" y="256" width="12" height="12" rx="3" fill="#3A2F35" stroke="#FAF8F5" strokeOpacity="0.4" />
        <rect x="206" y="254" width="86" height="18" rx="9" fill={accent} />
        <text x="249" y="266" textAnchor="middle" fill="#FAF8F5" fontSize="8.5" fontWeight="700" letterSpacing="1.2" fontFamily="JetBrains Mono, monospace">
          AI GENERATE
        </text>

        <rect x="330" y="34" width="196" height="74" rx="14" fill="#FAF8F5" fillOpacity="0.07" stroke="#FAF8F5" strokeOpacity="0.18" strokeWidth="1" />
        <text x="348" y="57" fill={accent} fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
          FASHION ARCHETYPE
        </text>
        <text x="348" y="76" fill="#FAF8F5" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Modern Minimalist
        </text>
        <rect x="348" y="88" width="160" height="5" rx="2.5" fill="#FAF8F5" fillOpacity="0.14" />
        <rect x="348" y="88" width="118" height="5" rx="2.5" fill={accent} />

        <rect x="330" y="122" width="196" height="90" rx="14" fill="#FAF8F5" fillOpacity="0.07" stroke="#FAF8F5" strokeOpacity="0.18" strokeWidth="1" />
        <text x="348" y="145" fill="#F2C69B" fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
          MARKET VALUE
        </text>
        <path d="M348 194L382 184L414 188L450 168L482 172L508 152L508 198L348 198Z" fill={`url(#${chartId})`} />
        <path d="M348 194L382 184L414 188L450 168L482 172L508 152" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="508" cy="152" r="4.2" fill="#FAF8F5" stroke={accent} strokeWidth="2" />

        <rect x="330" y="226" width="196" height="64" rx="14" fill="#FAF8F5" fillOpacity="0.07" stroke="#FAF8F5" strokeOpacity="0.18" strokeWidth="1" />
        <text x="348" y="249" fill="#FAF8F5" opacity="0.72" fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
          STUDY MODULES
        </text>
        <rect x="348" y="261" width="46" height="14" rx="7" fill="#FAF8F5" fillOpacity="0.16" />
        <rect x="401" y="261" width="54" height="14" rx="7" fill={accent} fillOpacity="0.85" />
        <rect x="462" y="261" width="46" height="14" rx="7" fill="#FAF8F5" fillOpacity="0.16" />

        <text x="34" y="330" fill="#FAF8F5" fontSize="24" fontWeight="800" letterSpacing="6" fontFamily="Syne, sans-serif">
          DREZN
        </text>
        <text x="526" y="328" textAnchor="end" fill="#FAF8F5" opacity="0.65" fontSize="10" fontWeight="600" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
          AI · CANVAS · INSIGHTS
        </text>
      </svg>
    );
  }
  if (id === 'orphanage') {
    const bgId = `orph-bg-${uid}`;
    const cardBg = darkMode ? '#241F2C' : '#FAF8F5';
    const rowMuted = darkMode ? '#433B50' : '#DDD2C2';
    const ink = darkMode ? '#FAF8F5' : '#241B19';
    const accent = darkMode ? '#FF5E7E' : '#8B0F23';
    return (
      <svg viewBox="0 0 560 360" className="w-full h-full block" role="img" aria-label="Orphanage Management System relational workflow graphic">
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={darkMode ? '#1A1622' : '#F4ECE0'} />
            <stop offset="100%" stopColor={darkMode ? '#110E17' : '#E3D4C0'} />
          </linearGradient>
        </defs>
        <rect width="560" height="360" fill={`url(#${bgId})`} />
        <circle cx="496" cy="54" r="96" fill={accent} opacity={darkMode ? '0.18' : '0.1'} />

        <rect x="40" y="54" width="144" height="236" rx="20" fill={cardBg} stroke={rowMuted} strokeWidth="1.2" />
        <circle cx="112" cy="126" r="38" fill={accent} fillOpacity="0.12" />
        <path d="M84 134L112 108L140 134V162H84Z" fill="none" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
        <path d="M104 162V144a8 8 0 0 1 16 0v18" fill={accent} />
        <rect x="64" y="190" width="96" height="10" rx="5" fill={ink} fillOpacity="0.82" />
        <rect x="74" y="210" width="76" height="8" rx="4" fill={rowMuted} />
        <rect x="64" y="236" width="44" height="28" rx="8" fill={accent} fillOpacity="0.16" />
        <rect x="116" y="236" width="44" height="28" rx="8" fill={accent} />

        <path d="M294 146V182M452 146V166H386V182M184 132H224" fill="none" stroke={accent} strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="224" y="54" width="142" height="92" rx="14" fill={cardBg} stroke={rowMuted} strokeWidth="1.2" />
        <text x="242" y="79" fill={accent} fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
          PROFILES
        </text>
        <rect x="242" y="92" width="104" height="8" rx="4" fill={rowMuted} />
        <rect x="242" y="108" width="84" height="8" rx="4" fill={rowMuted} />
        <circle cx="342" cy="124" r="5" fill={accent} />

        <rect x="386" y="54" width="134" height="92" rx="14" fill={cardBg} stroke={rowMuted} strokeWidth="1.2" />
        <text x="404" y="79" fill={accent} fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
          WORKFLOWS
        </text>
        <rect x="404" y="92" width="96" height="8" rx="4" fill={rowMuted} />
        <rect x="404" y="108" width="70" height="8" rx="4" fill={accent} fillOpacity="0.72" />
        <rect x="404" y="124" width="88" height="8" rx="4" fill={rowMuted} />

        <rect x="224" y="182" width="296" height="108" rx="14" fill={cardBg} stroke={rowMuted} strokeWidth="1.2" />
        <text x="244" y="208" fill={accent} fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
          CENTRALIZED RECORDS · MYSQL
        </text>
        <rect x="244" y="222" width="256" height="14" rx="5" fill={darkMode ? '#332C3E' : '#EFE7DB'} />
        <rect x="252" y="226" width="84" height="6" rx="3" fill={ink} fillOpacity="0.7" />
        <rect x="438" y="226" width="52" height="6" rx="3" fill={accent} />
        <rect x="244" y="244" width="256" height="14" rx="5" fill={darkMode ? '#332C3E' : '#EFE7DB'} />
        <rect x="252" y="248" width="108" height="6" rx="3" fill={rowMuted} />
        <rect x="448" y="248" width="42" height="6" rx="3" fill={ink} fillOpacity="0.45" />
        <rect x="244" y="266" width="256" height="12" rx="5" fill={darkMode ? '#332C3E' : '#EFE7DB'} />

        <text x="40" y="330" fill={ink} fontSize="14" fontWeight="800" letterSpacing="2.2" fontFamily="Syne, sans-serif">
          ORPHANAGE MGMT
        </text>
        <text x="520" y="328" textAnchor="end" fill={ink} opacity="0.6" fontSize="10" fontWeight="600" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
          RECORDS · WORKFLOWS · DB
        </text>
      </svg>
    );
  }
  const bgId = `sar-bg-${uid}`;
  const leftClip = `sar-left-${uid}`;
  const rightClip = `sar-right-${uid}`;
  return (
    <svg viewBox="0 0 560 360" className="w-full h-full block" role="img" aria-label="SAR and Optical Satellite Imagery graphic">
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A131C" />
          <stop offset="100%" stopColor="#162636" />
        </linearGradient>
        <clipPath id={leftClip}>
          <rect x="0" y="0" width="280" height="360" />
        </clipPath>
        <clipPath id={rightClip}>
          <rect x="280" y="0" width="280" height="360" />
        </clipPath>
      </defs>
      <rect width="560" height="360" fill={`url(#${bgId})`} />

      <g clipPath={`url(#${leftClip})`}>
        <g opacity="0.14" stroke="#6CE5C5" strokeWidth="0.9">
          <path d="M0 90h280M0 180h280M0 270h280M70 0v360M140 0v360M210 0v360" />
        </g>
        <circle cx="280" cy="180" r="168" fill="none" stroke="#6CE5C5" strokeWidth="1" opacity="0.22" />
        <circle cx="280" cy="180" r="120" fill="none" stroke="#6CE5C5" strokeWidth="1.2" opacity="0.34" />
        <circle cx="280" cy="180" r="72" fill="none" stroke="#6CE5C5" strokeWidth="1.4" opacity="0.52" />
        <path d="M280 180L148 94A156 156 0 0 0 124 180Z" fill="#6CE5C5" opacity="0.16" />
        <path d="M20 228Q96 196 164 226T280 202" fill="none" stroke="#6CE5C5" strokeWidth="1.8" opacity="0.72" />
        <path d="M20 258Q108 228 184 256T280 236" fill="none" stroke="#6CE5C5" strokeWidth="1.3" opacity="0.45" />
      </g>

      <g clipPath={`url(#${rightClip})`}>
        <rect x="280" y="0" width="280" height="360" fill="#172A2B" />
        <path d="M280 96Q360 120 432 82T560 116V360H280Z" fill="#213D3A" />
        <path d="M280 206Q350 182 414 218T560 184V360H280Z" fill="#1A2C34" />
        <path d="M280 156Q356 178 408 156T560 182" fill="none" stroke="#53B7D4" strokeWidth="18" opacity="0.45" />
        <path d="M280 156Q356 178 408 156T560 182" fill="none" stroke="#A7E8F2" strokeWidth="2.5" opacity="0.55" />
        <path d="M352 108l42-16 26 24-38 22Z" fill="#8B0F23" fillOpacity="0.42" stroke="#FF7A94" strokeWidth="1.2" />
        <path d="M448 226l52-18 22 30-46 20Z" fill="#D98B5F" fillOpacity="0.32" stroke="#F5C77E" strokeWidth="1.1" />
      </g>

      <path d="M62 84Q280 16 498 84" fill="none" stroke="#FAF8F5" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="5 6" />
      <g transform="translate(270 40)">
        <rect x="4" y="2" width="12" height="8" rx="2" fill="#FAF8F5" />
        <rect x="-10" y="3" width="11" height="6" rx="1" fill="#6CE5C5" />
        <rect x="19" y="3" width="11" height="6" rx="1" fill="#6CE5C5" />
      </g>

      <line x1="280" y1="0" x2="280" y2="300" stroke="#FAF8F5" strokeOpacity="0.6" strokeWidth="1.4" />
      <path d="M280 172l8 8-8 8-8-8Z" fill="#FAF8F5" />

      <rect x="28" y="26" width="124" height="26" rx="13" fill="#6CE5C5" />
      <text x="90" y="43" textAnchor="middle" fill="#0B131C" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        ICDEADM 2026
      </text>
      <text x="260" y="286" textAnchor="end" fill="#6CE5C5" fontSize="10" fontWeight="700" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
        SAR RADAR
      </text>
      <text x="300" y="286" fill="#FAF8F5" fontSize="10" fontWeight="700" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
        OPTICAL
      </text>
      <rect x="0" y="302" width="560" height="58" fill="#080F17" fillOpacity="0.9" />
      <text x="280" y="336" textAnchor="middle" fill="#FAF8F5" fontSize="11.5" fontWeight="700" letterSpacing="3.4" fontFamily="JetBrains Mono, monospace">
        DISASTER MAPPING · ML FRAMEWORK
      </text>
    </svg>
  );
}

function StripArt({ id }) {
  const uid = useId().replace(/:/g, '');
  if (id === 'gym') {
    const gId = `gym-g-${uid}`;
    return (
      <svg viewBox="0 0 220 260" className="w-full h-full block" aria-hidden="true">
        <defs>
          <radialGradient id={gId} cx="50%" cy="44%" r="58%">
            <stop offset="0%" stopColor="#9E1B32" />
            <stop offset="68%" stopColor="#350E16" />
            <stop offset="100%" stopColor="#160B0E" />
          </radialGradient>
        </defs>
        <rect width="220" height="260" fill={`url(#${gId})`} />
        <g stroke="#FAF8F5" strokeOpacity="0.16" strokeWidth="1">
          <circle cx="110" cy="116" r="82" fill="none" strokeDasharray="3 6" />
          <line x1="20" y1="20" x2="36" y2="20" />
          <line x1="20" y1="20" x2="20" y2="36" />
          <line x1="200" y1="20" x2="184" y2="20" />
          <line x1="200" y1="20" x2="200" y2="36" />
        </g>
        <circle cx="110" cy="116" r="56" fill="#1C1417" stroke="#FAF8F5" strokeOpacity="0.72" strokeWidth="2.5" />
        <circle cx="110" cy="116" r="42" fill="none" stroke="#FF7A94" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="6 4" />
        <circle cx="110" cy="116" r="14" fill="#FAF8F5" fillOpacity="0.16" stroke="#FAF8F5" strokeWidth="2" />
        <rect x="28" y="112" width="164" height="8" rx="4" fill="#FAF8F5" />
        <rect x="34" y="88" width="14" height="56" rx="4" fill="#FAF8F5" />
        <rect x="172" y="88" width="14" height="56" rx="4" fill="#FAF8F5" />
        <rect x="20" y="96" width="9" height="40" rx="3" fill="#FF7A94" />
        <rect x="191" y="96" width="9" height="40" rx="3" fill="#FF7A94" />
        <text x="110" y="218" textAnchor="middle" fill="#FAF8F5" fontSize="9.5" fontWeight="700" letterSpacing="2.8" fontFamily="JetBrains Mono, monospace">
          STRENGTH · SETS
        </text>
      </svg>
    );
  }
  if (id === 'hiking') {
    const skyId = `hike-sky-${uid}`;
    return (
      <svg viewBox="0 0 220 260" className="w-full h-full block" aria-hidden="true">
        <defs>
          <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D2E46" />
            <stop offset="46%" stopColor="#D97B66" />
            <stop offset="100%" stopColor="#F6D4A7" />
          </linearGradient>
        </defs>
        <rect width="220" height="260" fill={`url(#${skyId})`} />
        <circle cx="146" cy="92" r="32" fill="#FFE6B8" opacity="0.92" />
        <path d="M50 64q6-6 12 0q6-6 12 0M84 48q5-5 10 0q5-5 10 0M114 58q4-4 8 0q4-4 8 0" fill="none" stroke="#4D2434" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
        <path d="M0 156L48 118L98 148L152 108L220 152V260H0Z" fill="#7B4352" />
        <path d="M0 174L64 134L124 170L178 128L220 164V260H0Z" fill="#46323C" />
        <path d="M0 198L74 156L146 196L220 160V260H0Z" fill="#21352F" />
        <path d="M22 194l7-20 7 20zM40 202l6-16 6 16zM170 194l7-18 7 18zM188 188l8-22 8 22z" fill="#14211D" />
        <path d="M88 260q12-28 28-44t22-28" fill="none" stroke="#F6D4A7" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
        <text x="110" y="242" textAnchor="middle" fill="#FAF8F5" fontSize="9" fontWeight="700" letterSpacing="2.8" fontFamily="JetBrains Mono, monospace">
          TRAILS · RESET
        </text>
      </svg>
    );
  }
  if (id === 'music') {
    const bgId = `music-bg-${uid}`;
    return (
      <svg viewBox="0 0 220 260" className="w-full h-full block" aria-hidden="true">
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#141122" />
            <stop offset="100%" stopColor="#3B0F23" />
          </linearGradient>
        </defs>
        <rect width="220" height="260" fill={`url(#${bgId})`} />
        <rect x="24" y="34" width="172" height="148" rx="16" fill="#FAF8F5" fillOpacity="0.06" stroke="#FAF8F5" strokeOpacity="0.16" />
        <circle cx="98" cy="108" r="56" fill="#100D16" stroke="#2D2638" strokeWidth="3" />
        <circle cx="98" cy="108" r="44" fill="none" stroke="#FAF8F5" strokeOpacity="0.12" strokeWidth="1.2" />
        <circle cx="98" cy="108" r="32" fill="none" stroke="#FAF8F5" strokeOpacity="0.12" strokeWidth="1.2" />
        <circle cx="98" cy="108" r="18" fill="#8B0F23" />
        <circle cx="98" cy="108" r="4.5" fill="#FAF8F5" />
        <circle cx="170" cy="60" r="8" fill="#FAF8F5" fillOpacity="0.22" stroke="#FAF8F5" strokeWidth="1.5" />
        <path d="M170 60L148 124L136 132" fill="none" stroke="#FF7A94" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="#FF7A94">
          <rect x="52" y="206" width="5" height="14" rx="2.5" opacity="0.7" />
          <rect x="64" y="196" width="5" height="24" rx="2.5" />
          <rect x="76" y="202" width="5" height="18" rx="2.5" opacity="0.85" />
          <rect x="88" y="190" width="5" height="30" rx="2.5" />
          <rect x="100" y="198" width="5" height="22" rx="2.5" />
          <rect x="112" y="192" width="5" height="28" rx="2.5" opacity="0.9" />
          <rect x="124" y="204" width="5" height="16" rx="2.5" />
          <rect x="136" y="195" width="5" height="25" rx="2.5" />
          <rect x="148" y="202" width="5" height="18" rx="2.5" opacity="0.8" />
          <rect x="160" y="208" width="5" height="12" rx="2.5" opacity="0.65" />
        </g>
        <text x="110" y="242" textAnchor="middle" fill="#FAF8F5" fontSize="9" fontWeight="700" letterSpacing="2.8" fontFamily="JetBrains Mono, monospace">
          ON REPEAT
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 260" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="260" fill="#EFEAE2" />
      <g opacity="0.18" stroke="#171314" strokeWidth="0.8">
        <path d="M0 44h220M0 88h220M0 132h220M0 176h220M0 220h220M44 0v260M88 0v260M132 0v260M176 0v260" />
      </g>
      <path d="M74 52L110 66L146 52L182 86L160 112L146 98V184H74V98L60 112L38 86Z" fill="#171314" />
      <path d="M88 58L110 88L132 58" fill="none" stroke="#FAF8F5" strokeWidth="2.4" />
      <line x1="110" y1="88" x2="110" y2="184" stroke="#8B0F23" strokeWidth="2.6" />
      <rect x="86" y="114" width="16" height="22" rx="2" fill="none" stroke="#FAF8F5" strokeOpacity="0.65" strokeWidth="1.2" />
      <rect x="118" y="114" width="16" height="22" rx="2" fill="none" stroke="#FAF8F5" strokeOpacity="0.65" strokeWidth="1.2" />
      <line x1="40" y1="202" x2="180" y2="202" stroke="#8B0F23" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
      <rect x="26" y="214" width="14" height="14" rx="3" fill="#171314" />
      <rect x="44" y="214" width="14" height="14" rx="3" fill="#8B0F23" />
      <rect x="62" y="214" width="14" height="14" rx="3" fill="#FAF8F5" stroke="#171314" strokeOpacity="0.25" />
      <text x="194" y="225" textAnchor="end" fill="#171314" fontSize="9" fontWeight="700" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
        ATELIER
      </text>
    </svg>
  );
}

function CertEmblem({ type, darkMode = false }) {
  const bg = darkMode ? '#1F1B29' : '#FAF8F5';
  const soft = darkMode ? '#292434' : '#ECE3D6';
  const ink = darkMode ? '#F6F2EE' : '#171314';
  const accent = darkMode ? '#FF5E7E' : '#8B0F23';
  const mid = darkMode ? '#9C94A3' : '#7D6E68';
  const ring = darkMode ? 'rgba(255,255,255,0.16)' : 'rgba(23,19,20,0.14)';

  if (type === 'google') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill={bg} stroke={ring} strokeWidth="1.2" />
        <rect x="11" y="22" width="4.5" height="8" rx="2" fill={mid} />
        <rect x="17.7" y="16" width="4.5" height="14" rx="2" fill={accent} />
        <rect x="24.5" y="10" width="4.5" height="20" rx="2" fill={ink} />
      </svg>
    );
  }
  if (type === 'simplilearn') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill={darkMode ? '#261E2B' : '#171314'} stroke={ring} strokeWidth="1" />
        <circle cx="20" cy="20" r="12" fill="none" stroke={accent} strokeWidth="2.2" strokeDasharray="4.5 3" />
        <path d="M15 20l3.5 3.5L26 16" fill="none" stroke="#FAF8F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'spectrum') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill={soft} stroke={ring} strokeWidth="1.2" />
        <path d="M14 20h12M20 12v16" stroke={ink} strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="14" cy="20" r="3.8" fill={ink} />
        <circle cx="26" cy="20" r="3.8" fill={accent} />
        <circle cx="20" cy="12" r="2.8" fill={accent} />
        <circle cx="20" cy="28" r="2.8" fill={ink} />
      </svg>
    );
  }
  if (type === 'vanderbilt') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill={darkMode ? '#261E2B' : '#171314'} stroke={ring} strokeWidth="1" />
        <path d="M11 12l9 18 9-18h-4.8L20 21.6 15.8 12Z" fill={darkMode ? '#FF5E7E' : '#E7CFAF'} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill={accent} stroke={ring} strokeWidth="1" />
      <rect x="11" y="13" width="18" height="14" rx="3" fill="none" stroke={darkMode ? '#14080C' : '#FAF8F5'} strokeWidth="2" />
      <path d="M15 20h10M20 16v8" stroke={darkMode ? '#14080C' : '#FAF8F5'} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PortfolioApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clockText, setClockText] = useState('KOCHI · --:--');
  const [activeSection, setActiveSection] = useState('home');

  const [stickerFlipped, setStickerFlipped] = useState(false);
  const [stickerAura, setStickerAura] = useState('halftone');

  const [openCapability, setOpenCapability] = useState('delivery');
  const [openExpId, setOpenExpId] = useState('speridian');

  const [workFilter, setWorkFilter] = useState('all');
  const [selectedWork, setSelectedWork] = useState(null);

  const [certFilter, setCertFilter] = useState('all');
  const [openCertId, setOpenCertId] = useState('g-analytics');

  const [vinylSpinning, setVinylSpinning] = useState(false);

  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const cursorDotRef = useRef(null);
  const cursorPillRef = useRef(null);
  const pointerPosRef = useRef({ tx: -200, ty: -200, cx: -200, cy: -200, active: false });
  const rafIdRef = useRef(0);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2300);
  }, []);

  const handleCopy = useCallback(
    async (value, label) => {
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement('textarea');
          temp.value = value;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        const msg =
          label === 'Email'
            ? 'mail copied — slide in ✦'
            : label === 'Phone'
              ? 'digits copied ☎'
              : `${label} copied ✦`;
        showToast(msg);
      } catch (err) {
        showToast(`Could not copy ${label.toLowerCase()}`);
      }
    },
    [showToast]
  );

  const copyForRedirect = useCallback(
    (value, message) => {
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(value).catch(() => {});
      }
      showToast(message);
    },
    [showToast]
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  useEffect(() => {
    const formatKochiTime = () => {
      const now = new Date();
      const time = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      setClockText(`KOCHI · ${time}`);
    };
    formatKochiTime();
    const now = new Date();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 40;
    let intervalId = null;
    const timeoutId = setTimeout(() => {
      formatKochiTime();
      intervalId = setInterval(formatKochiTime, 60000);
    }, msUntilNextMinute);
    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.scroll-rise').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const riseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            riseObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
    );
    document.querySelectorAll('.scroll-rise').forEach((el) => riseObserver.observe(el));

    const sectionIds = ['home', ...NAV_ITEMS.map((item) => item.id), 'contact'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    );
    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) sectionObserver.observe(node);
    });

    return () => {
      riseObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!selectedWork) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedWork]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHasFinePointer(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  useEffect(() => {
    if (!hasFinePointer) return;
    const state = pointerPosRef.current;

    const tick = () => {
      rafIdRef.current = 0;
      const dx = state.tx - state.cx;
      const dy = state.ty - state.cy;
      state.cx += dx * 0.45;
      state.cy += dy * 0.45;
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0)`;
      }
      if (cursorPillRef.current) {
        cursorPillRef.current.style.transform = `translate3d(${state.cx + 16}px, ${state.cy + 16}px, 0)`;
      }
      if (Math.abs(dx) > 0.6 || Math.abs(dy) > 0.6) {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    const onMove = (e) => {
      state.tx = e.clientX;
      state.ty = e.clientY;
      if (!state.active) {
        state.active = true;
        state.cx = e.clientX;
        state.cy = e.clientY;
      }
      if (!rafIdRef.current) rafIdRef.current = requestAnimationFrame(tick);
    };

    const onOver = (e) => {
      const target = e.target?.closest?.('[data-cursor]');
      const next = target ? target.getAttribute('data-cursor') || '' : '';
      setCursorLabel((prev) => (prev === next ? prev : next));
    };

    const onLeave = () => {
      setCursorLabel('');
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = 'translate3d(-200px, -200px, 0)';
      }
      if (cursorPillRef.current) {
        cursorPillRef.current.style.transform = 'translate3d(-200px, -200px, 0)';
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    };
  }, [hasFinePointer]);

  const jumpTo = (id) => {
    const wasMenuOpen = menuOpen;
    setMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (wasMenuOpen) {
      requestAnimationFrame(scroll);
    } else {
      scroll();
    }
  };

  const t = darkMode
    ? {
        frame: '#050507',
        canvas: '#0C0C12',
        wash: '#14131D',
        ink: '#F6F2EE',
        muted: '#ABA4B0',
        accent: '#FF5E7E',
        accentText: '#14080C',
        hairline: 'rgba(255,255,255,0.12)',
        navBg: '#0C0C12',
      }
    : {
        frame: '#8B0F23',
        canvas: '#FAF8F5',
        wash: '#F2ECE3',
        ink: '#171314',
        muted: '#5F5552',
        accent: '#8B0F23',
        accentText: '#FFFFFF',
        hairline: 'rgba(23,19,20,0.14)',
        navBg: '#FAF8F5',
      };

  const filteredProjects = useMemo(
    () => (workFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === workFilter)),
    [workFilter]
  );

  const filteredCerts = useMemo(
    () => (certFilter === 'all' ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.category === certFilter)),
    [certFilter]
  );

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip p-2 sm:p-3.5 md:p-5 transition-colors duration-300 ${hasFinePointer ? 'custom-cursor-active' : ''}`}
      style={{ backgroundColor: t.frame }}
    >
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .font-display {
          font-family: 'Syne', sans-serif;
        }
        .font-editorial {
          font-family: 'Instrument Serif', serif;
        }
        .font-title {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .font-body {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .font-mono-label {
          font-family: 'JetBrains Mono', monospace;
        }
        .grain-light {
          background-image: radial-gradient(rgba(23,19,20,0.035) 1px, transparent 0);
          background-size: 20px 20px;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalPop {
          from { opacity: 0; transform: translateY(14px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .hero-float {
          animation: floatSlow 5.8s ease-in-out infinite;
          will-change: transform;
        }
        .hero-float-delay {
          animation: floatSlow 7.2s ease-in-out 1.1s infinite;
          will-change: transform;
        }
        .spin-seal {
          animation: spinSlow 24s linear infinite;
          will-change: transform;
        }
        .vinyl-spin {
          animation: spinSlow 5.6s linear infinite;
          will-change: transform;
        }
        .marquee-track {
          animation: marqueeScroll 28s linear infinite;
          will-change: transform;
        }
        .pulse-dot {
          animation: pulseDot 2s ease-in-out infinite;
        }
        .fade-in {
          animation: fadeIn 0.2s ease-out both;
        }
        .modal-pop {
          animation: modalPop 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .scroll-rise {
          opacity: 0;
          transform: translate3d(0, 18px, 0);
          transition: opacity 0.55s ease-out, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .scroll-rise.is-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
        .flip-scene {
          perspective: 1100px;
        }
        .flip-inner {
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.62s cubic-bezier(0.34, 1.3, 0.64, 1);
          will-change: transform;
        }
        .flip-inner.is-flipped {
          transform: rotateY(180deg);
        }
        .flip-face {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .flip-back {
          position: absolute;
          inset: 0;
          transform: rotateY(180deg);
        }
        .sticker-tilt {
          transform: rotate(-3deg);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .sticker-tilt:hover {
          transform: rotate(0.5deg) translateY(-4px);
        }
        .sticker-blob {
          border-radius: 28px;
        }
        .custom-cursor-active,
        .custom-cursor-active * {
          cursor: none !important;
        }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .hero-float, .hero-float-delay, .spin-seal, .vinyl-spin, .marquee-track, .pulse-dot {
            animation: none !important;
          }
          .scroll-rise {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {hasFinePointer && (
        <>
          <div
            ref={cursorDotRef}
            className="pointer-events-none fixed left-0 top-0 z-[90]"
            style={{ transform: 'translate3d(-200px, -200px, 0)' }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 28 28" className="w-6 h-6 -translate-x-1 -translate-y-1">
              <path
                d="M4 3l18 9-8.5 2.5L11 23Z"
                fill={darkMode ? '#FF5E7E' : '#8B0F23'}
                stroke="#FAF8F5"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M21 3l1.1 2.9L25 7l-2.9 1.1L21 11l-1.1-2.9L17 7l2.9-1.1Z"
                fill={darkMode ? '#FAF8F5' : '#171314'}
              />
            </svg>
          </div>
          <div
            ref={cursorPillRef}
            className={`pointer-events-none fixed left-0 top-0 z-[89] px-3 py-1.5 rounded-full font-mono-label text-[10px] font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-opacity duration-150 ${
              cursorLabel ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundColor: darkMode ? '#FF5E7E' : '#171314',
              color: darkMode ? '#14080C' : '#FAF8F5',
              transform: 'translate3d(-200px, -200px, 0)',
            }}
            aria-hidden="true"
          >
            {cursorLabel}
          </div>
        </>
      )}

      <div
        className={`relative max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[34px] overflow-x-clip font-body transition-colors duration-300 ${
          darkMode ? '' : 'grain-light'
        }`}
        style={{ backgroundColor: t.canvas, color: t.ink }}
      >
        <header
          className="sticky top-0 z-40 px-4 sm:px-8 h-16 flex items-center justify-between gap-3 border-b"
          style={{ backgroundColor: t.navBg, borderColor: t.hairline }}
        >
          <button
            type="button"
            onClick={() => jumpTo('home')}
            data-cursor="back up ↑"
            className="flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full pulse-dot" style={{ backgroundColor: t.accent }} />
            <span className="font-mono-label text-[11px] font-bold tracking-[0.1em]" style={{ color: t.accent }}>
              {clockText}
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  data-cursor={`jump · ${item.label.toLowerCase()}`}
                  className="text-xs font-semibold tracking-wide transition-opacity cursor-pointer"
                  style={{
                    color: active ? t.accent : t.muted,
                    opacity: active ? 1 : 0.85,
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={MAILTO_URL}
              onClick={() => copyForRedirect(PROFILE.email, 'opening mail · copied too ✦')}
              data-cursor="open mail ↗"
              className="hidden xl:inline-block font-mono-label text-[11px] font-medium hover:underline underline-offset-4"
              style={{ color: t.accent }}
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              data-cursor={darkMode ? 'light zine ☀' : 'dark mode ☾'}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full border flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              style={{ borderColor: t.hairline, color: t.accent }}
            >
              {darkMode ? <Icon.Sun className="w-4 h-4" /> : <Icon.Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
              style={{ borderColor: t.hairline, color: t.ink }}
            >
              {menuOpen ? <Icon.Close className="w-4 h-4" /> : <Icon.Menu className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {menuOpen && (
          <div
            className="lg:hidden sticky top-16 z-30 px-5 py-4 border-b flex flex-wrap gap-2 fade-in"
            style={{ backgroundColor: t.navBg, borderColor: t.hairline }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="px-4 py-2 rounded-full text-xs font-bold border cursor-pointer"
                style={{
                  borderColor: activeSection === item.id ? t.accent : t.hairline,
                  backgroundColor: activeSection === item.id ? t.accent : 'transparent',
                  color: activeSection === item.id ? t.accentText : t.ink,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <section
          id="home"
          className="relative scroll-mt-20 min-h-[82vh] px-5 sm:px-10 py-14 sm:py-20 flex flex-col items-center justify-center overflow-hidden"
        >
          <HeroDoodles color={t.accent} />

          <div className="relative z-10 max-w-5xl w-full flex flex-col items-center text-center">
            <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.28em] mb-6" style={{ color: t.muted }}>
              KOCHI, INDIA · PORTFOLIO &amp; STORY
            </p>

            <h1
              className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[clamp(3rem,10.5vw,8.4rem)]"
              style={{ color: t.accent }}
            >
              I&apos;M ALEENA
            </h1>

            <div className="relative my-9 sm:my-11 w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
              <svg viewBox="0 0 180 180" className="absolute inset-0 w-full h-full spin-seal" aria-hidden="true">
                <defs>
                  <path
                    id="sealRing"
                    d="M 90, 90 m -68, 0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0"
                  />
                </defs>
                <text fill={t.accent} fontSize="10.8" fontWeight="700" letterSpacing="2.9" fontFamily="JetBrains Mono, monospace">
                  <textPath href="#sealRing" textLength="412" lengthAdjust="spacing">
                    • SYSTEMS • IDEAS • PEOPLE • CRAFT • DATA •
                  </textPath>
                </text>
              </svg>
              <span
                className="font-display font-extrabold text-3xl sm:text-[2.5rem] leading-none tracking-[-0.04em] select-none"
                style={{ color: t.ink }}
              >
                AT
              </span>
            </div>

            <div className="flex flex-col items-center gap-2 mb-9">
              <span
                className="px-4 py-1.5 rounded-sm font-mono-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em]"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                BCA GRADUATE · SOFTWARE, DATA &amp; OPS
              </span>
              <span
                className="px-4 py-1.5 rounded-sm font-mono-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em]"
                style={{ backgroundColor: t.ink, color: t.canvas }}
              >
                WORKFLOWS · AI · COORDINATION &amp; DESIGN
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => jumpTo('work')}
                data-cursor="see builds ↗"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                style={{ backgroundColor: t.accent, color: t.accentText }}
              >
                <span>Explore Work</span>
                <Icon.ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpTo('contact')}
                data-cursor="say hi ✦"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold border transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                style={{ borderColor: t.hairline, color: t.ink }}
              >
                <span>Say Hello</span>
              </button>
            </div>
          </div>
        </section>

        <div className="overflow-hidden border-y py-3.5" style={{ borderColor: t.hairline, backgroundColor: t.wash }}>
          <div className="flex w-max marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                {MARQUEE_WORDS.map((word) => (
                  <span key={`${dup}-${word}`} className="flex items-center gap-8">
                    <span
                      className="font-display font-extrabold text-sm sm:text-base tracking-[0.16em]"
                      style={{ color: t.accent }}
                    >
                      {word}
                    </span>
                    <span className="font-editorial italic text-xl leading-none opacity-60">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="lore" className="scroll-mt-20 px-6 sm:px-12 md:px-16 lg:px-20 py-20 sm:py-28 scroll-rise">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-7">
              <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.26em]" style={{ color: t.accent }}>
                01 — STORY
              </p>
              <h2 className="leading-[0.94]">
                <span className="font-display font-extrabold uppercase text-[clamp(2.4rem,5.4vw,4.3rem)] tracking-[-0.04em]">
                  THE{' '}
                </span>
                <span className="font-editorial italic text-[clamp(2.9rem,6.4vw,5.2rem)] font-normal" style={{ color: t.accent }}>
                  lore
                </span>
              </h2>
              <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: t.ink }}>
                I like being the person who sees both the <em className="font-editorial text-2xl">big picture</em> and the tiny detail that keeps everything running. With a foundation in computer applications, web engineering, and process analysis, I bridge technical builds and real-world workflows without losing track of people or clarity.
              </p>
              <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: t.muted }}>
                Whether that means validating CRM data inside business applications, coordinating teams so an event executes smoothly, debugging a stubborn feature across a stack, or tightening a CI/CD pipeline with Git, GitHub, and Jenkins — I thrive where organization meets problem-solving.
              </p>

              <div className="pt-6 border-t grid grid-cols-3 gap-5 max-w-xl" style={{ borderColor: t.hairline }}>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl" style={{ color: t.accent }}>
                    06
                  </p>
                  <p className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em] mt-1" style={{ color: t.muted }}>
                    Certs Verified
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl" style={{ color: t.accent }}>
                    03
                  </p>
                  <p className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em] mt-1" style={{ color: t.muted }}>
                    Builds &amp; Paper
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl" style={{ color: t.accent }}>
                    02
                  </p>
                  <p className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em] mt-1" style={{ color: t.muted }}>
                    Tech Roles
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[290px] sm:max-w-[310px] sticker-tilt">
                {stickerAura === 'halftone' && (
                  <div
                    className="pointer-events-none absolute -inset-4 sticker-blob opacity-55"
                    style={{
                      backgroundImage: `radial-gradient(${t.accent} 1.4px, transparent 1.4px)`,
                      backgroundSize: '12px 12px',
                    }}
                  />
                )}
                {stickerAura === 'glow' && (
                  <div
                    className="pointer-events-none absolute -inset-4 sticker-blob opacity-28"
                    style={{
                      background: `radial-gradient(circle at 50% 42%, ${t.accent}, transparent 72%)`,
                    }}
                  />
                )}

                <span
                  className="pointer-events-none absolute -top-2.5 left-4 z-20 px-3 py-1 rounded-full font-mono-label text-[9px] font-bold uppercase tracking-[0.16em] -rotate-6"
                  style={{
                    backgroundColor: darkMode ? '#FAF8F5' : '#171314',
                    color: darkMode ? '#14080C' : '#FAF8F5',
                  }}
                  aria-hidden="true"
                >
                  {stickerFlipped ? 'IRL · MODE' : 'TOON · MODE'}
                </span>

                <svg
                  viewBox="0 0 40 40"
                  className="pointer-events-none absolute -top-3 -right-3 z-20 w-9 h-9"
                  style={{ color: t.accent }}
                  aria-hidden="true"
                >
                  <path d="M20 2l3.8 14.2L38 20l-14.2 3.8L20 38l-3.8-14.2L2 20l14.2-3.8Z" fill="currentColor" />
                </svg>

                <button
                  type="button"
                  onClick={() => setStickerFlipped((prev) => !prev)}
                  data-cursor={stickerFlipped ? 'toon mode ✦' : 'flip to irl ✧'}
                  className="flip-scene block w-full text-left cursor-pointer active:scale-[0.985] transition-transform duration-150"
                  aria-label="Flip between cartoon portrait and real photo"
                >
                  <div className={`flip-inner ${stickerFlipped ? 'is-flipped' : ''}`}>
                    <div
                      className="flip-face rounded-[28px] overflow-hidden border-[5px] border-white relative aspect-[1/1.06]"
                      style={{
                        backgroundColor: darkMode ? '#1A1318' : '#F3EAD9',
                        boxShadow: '0 14px 28px rgba(0,0,0,0.14)',
                      }}
                    >
                      <SmartPhoto
                        sources={img3Sources}
                        alt="Aleena illustrated cartoon portrait"
                        fallbackVariant="toon"
                        darkMode={darkMode}
                        eager
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: '50% 18%',
                        }}
                      />
                      <span
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full font-mono-label text-[9px] font-bold uppercase tracking-[0.16em]"
                        style={{ backgroundColor: t.accent, color: t.accentText }}
                      >
                        TOON · KOCHI
                      </span>
                    </div>

                    <div
                      className="flip-face flip-back rounded-[28px] overflow-hidden border-[5px] border-white bg-white p-2 flex flex-col"
                      style={{ boxShadow: '0 14px 28px rgba(0,0,0,0.14)' }}
                    >
                      <div className="relative flex-1 rounded-[20px] overflow-hidden bg-[#2C1B17]">
                        <SmartPhoto
                          sources={img2Sources}
                          alt="Aleena real life cafe portrait"
                          fallbackVariant="irl"
                          darkMode={darkMode}
                          eager
                          className="w-full h-full object-cover"
                          style={{
                            objectPosition: '50% 35%',
                          }}
                        />
                        <span
                          className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full font-mono-label text-[9px] font-bold uppercase tracking-[0.16em]"
                          style={{ backgroundColor: '#171314', color: '#FAF8F5' }}
                        >
                          aleena · irl
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setStickerFlipped((prev) => !prev)}
                  data-cursor={stickerFlipped ? 'toon mode ✦' : 'flip to irl ✧'}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.1em] cursor-pointer transition-transform active:scale-95"
                  style={{ backgroundColor: t.accent, color: t.accentText }}
                >
                  <Icon.Flip className="w-3.5 h-3.5" />
                  <span>{stickerFlipped ? 'back to toon ✦' : 'flip to irl ✧'}</span>
                </button>
                {['halftone', 'glow', 'clean'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setStickerAura(mode)}
                    data-cursor={`${mode} vibe`}
                    className="px-3 py-2 rounded-full font-mono-label text-[10px] font-bold uppercase tracking-[0.12em] border cursor-pointer transition-colors"
                    style={{
                      borderColor: stickerAura === mode ? t.ink : t.hairline,
                      backgroundColor: stickerAura === mode ? t.ink : 'transparent',
                      color: stickerAura === mode ? t.canvas : t.muted,
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="craft"
          className="scroll-mt-20 px-6 sm:px-12 md:px-16 lg:px-20 py-20 sm:py-24 scroll-rise rounded-[32px] sm:rounded-[44px] mx-2 sm:mx-4"
          style={{ backgroundColor: t.wash }}
        >
          <div className="max-w-5xl mx-auto">
            <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.26em] mb-3" style={{ color: t.accent }}>
              02 — CAPABILITIES
            </p>
            <h2 className="leading-[0.94] mb-12">
              <span className="font-display font-extrabold uppercase text-[clamp(2.3rem,5vw,4rem)] tracking-[-0.04em]">
                WHAT I{' '}
              </span>
              <span className="font-editorial italic text-[clamp(2.9rem,6vw,4.9rem)] font-normal" style={{ color: t.accent }}>
                bring
              </span>
            </h2>

            <div className="border-t" style={{ borderColor: t.hairline }}>
              {CAPABILITIES.map((cap) => {
                const isOpen = openCapability === cap.id;
                return (
                  <div key={cap.id} className="border-b" style={{ borderColor: t.hairline }}>
                    <button
                      type="button"
                      onClick={() => setOpenCapability(isOpen ? '' : cap.id)}
                      data-cursor={isOpen ? 'fold −' : 'expand +'}
                      className="w-full py-6 sm:py-7 grid grid-cols-12 gap-4 items-center text-left cursor-pointer group"
                    >
                      <span className="col-span-2 sm:col-span-1 font-mono-label text-xs font-bold" style={{ color: t.accent }}>
                        {cap.num}
                      </span>
                      <span className="col-span-8 sm:col-span-10 leading-[1.12]">
                        <span className="font-title font-extrabold text-xl sm:text-3xl tracking-[-0.025em]">
                          {cap.title}{' '}
                        </span>
                        <span className="font-editorial italic text-[1.7rem] sm:text-[2.4rem] font-normal" style={{ color: t.accent }}>
                          {cap.accent}
                        </span>
                      </span>
                      <span className="col-span-2 sm:col-span-1 flex justify-end">
                        <span
                          className="w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-200"
                          style={{
                            borderColor: isOpen ? t.accent : t.hairline,
                            color: isOpen ? t.accent : t.muted,
                            transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                          }}
                        >
                          <Icon.Plus className="w-4 h-4" />
                        </span>
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-7 grid grid-cols-12 gap-4 fade-in">
                        <div className="hidden sm:block sm:col-span-1" />
                        <div className="col-span-12 sm:col-span-11 space-y-5">
                          <p className="text-sm sm:text-base max-w-2xl leading-relaxed" style={{ color: t.muted }}>
                            {cap.summary}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {cap.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3.5 py-1.5 rounded-full text-xs font-semibold border"
                                style={{ borderColor: t.hairline, color: t.ink }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 px-6 sm:px-12 md:px-16 lg:px-20 py-20 sm:py-28 scroll-rise">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.26em] mb-3" style={{ color: t.accent }}>
              03 — WORK &amp; LEADERSHIP
            </p>
            <h2 className="leading-[0.94] mb-12">
              <span className="font-display font-extrabold uppercase text-[clamp(2.3rem,5vw,4rem)] tracking-[-0.04em]">
                THE{' '}
              </span>
              <span className="font-editorial italic text-[clamp(2.9rem,6vw,4.9rem)] font-normal" style={{ color: t.accent }}>
                experience
              </span>
            </h2>

            <div className="border-t" style={{ borderColor: t.hairline }}>
              {EXPERIENCE.map((item) => {
                const isOpen = openExpId === item.id;
                return (
                  <div key={item.id} className="border-b" style={{ borderColor: t.hairline }}>
                    <button
                      type="button"
                      onClick={() => setOpenExpId(isOpen ? '' : item.id)}
                      data-cursor={isOpen ? 'fold −' : 'read role +'}
                      className="w-full py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start text-left cursor-pointer"
                    >
                      <div className="md:col-span-4 space-y-1.5">
                        <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: t.accent }}>
                          {item.period}
                        </p>
                        <p className="font-mono-label text-[10px] uppercase tracking-[0.18em]" style={{ color: t.muted }}>
                          {item.tag} · {item.location.toUpperCase()}
                        </p>
                      </div>
                      <div className="md:col-span-7 space-y-1.5">
                        <h3 className="font-title font-extrabold text-xl sm:text-2xl tracking-[-0.02em]">
                          {item.role}
                        </h3>
                        <p className="text-sm font-semibold" style={{ color: t.muted }}>
                          {item.org}
                        </p>
                      </div>
                      <div className="hidden md:flex md:col-span-1 justify-end pt-1">
                        <span
                          className="w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-200"
                          style={{
                            borderColor: isOpen ? t.accent : t.hairline,
                            color: isOpen ? t.accent : t.muted,
                            transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                          }}
                        >
                          <Icon.Plus className="w-4 h-4" />
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="pb-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 fade-in">
                        <div className="hidden md:block md:col-span-4" />
                        <div className="md:col-span-8 space-y-4">
                          <p className="text-sm sm:text-base leading-relaxed" style={{ color: t.ink }}>
                            {item.summary}
                          </p>
                          <ul className="space-y-2.5">
                            {item.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex gap-3 text-sm leading-relaxed" style={{ color: t.muted }}>
                                <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: t.accent }} />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-14 pt-10 border-t grid grid-cols-1 md:grid-cols-12 gap-6 items-start" style={{ borderColor: t.hairline }}>
              <div className="md:col-span-4 space-y-1.5">
                <span
                  className="inline-block px-3 py-1 rounded-full font-mono-label text-[10px] font-bold uppercase tracking-[0.16em]"
                  style={{ backgroundColor: t.accent, color: t.accentText }}
                >
                  {LEADERSHIP.tag}
                </span>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] pt-1" style={{ color: t.muted }}>
                  RESPONSIBILITY
                </p>
              </div>
              <div className="md:col-span-8 space-y-4">
                <div>
                  <h3 className="font-title font-extrabold text-xl sm:text-2xl tracking-[-0.02em]">
                    {LEADERSHIP.role}, <span className="font-editorial italic text-[1.85rem] font-normal" style={{ color: t.accent }}>{LEADERSHIP.org}</span>
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed mt-2" style={{ color: t.ink }}>
                    {LEADERSHIP.summary}
                  </p>
                </div>
                <ul className="space-y-2">
                  {LEADERSHIP.highlights.map((line, idx) => (
                    <li key={idx} className="flex gap-3 text-sm leading-relaxed" style={{ color: t.muted }}>
                      <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: t.accent }} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          id="education"
          className="scroll-mt-20 px-6 sm:px-12 md:px-16 lg:px-20 py-20 sm:py-24 scroll-rise rounded-[32px] sm:rounded-[44px] mx-2 sm:mx-4"
          style={{ backgroundColor: t.wash }}
        >
          <div className="max-w-5xl mx-auto">
            <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.26em] mb-3" style={{ color: t.accent }}>
              04 — EDUCATION
            </p>
            <h2 className="leading-[0.94] mb-14">
              <span className="font-display font-extrabold uppercase text-[clamp(2.3rem,5vw,4rem)] tracking-[-0.04em]">
                ACADEMIC{' '}
              </span>
              <span className="font-editorial italic text-[clamp(2.9rem,6vw,4.9rem)] font-normal" style={{ color: t.accent }}>
                roots
              </span>
            </h2>

            <div className="relative pl-8 sm:pl-12">
              <div
                className="absolute left-[7px] sm:left-[9px] top-3 bottom-3 w-[1.5px]"
                style={{ backgroundColor: t.hairline }}
              />
              <div className="space-y-12">
                {EDUCATION.map((edu, index) => (
                  <div key={edu.id} className="relative">
                    <span
                      className="absolute -left-8 sm:-left-12 top-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center"
                      style={{
                        borderColor: t.accent,
                        backgroundColor: index === 0 ? t.accent : t.wash,
                      }}
                    >
                      {index === 0 && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.18em] mb-1.5" style={{ color: t.accent }}>
                      {edu.period}
                    </p>
                    <h3 className="font-title font-extrabold text-xl sm:text-2xl tracking-[-0.02em]">
                      {edu.institution}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold mt-1" style={{ color: t.ink }}>
                      {edu.degree}
                    </p>
                    <p className="text-sm leading-relaxed mt-1.5 max-w-xl" style={{ color: t.muted }}>
                      {edu.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 pt-8 border-t flex flex-wrap items-center gap-3" style={{ borderColor: t.hairline }}>
              <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.22em] mr-2" style={{ color: t.muted }}>
                LANGUAGES
              </span>
              {PROFILE.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-1.5 rounded-full text-xs font-bold border"
                  style={{ borderColor: t.hairline, color: t.ink }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          id="work"
          className="scroll-mt-20 px-6 sm:px-12 md:px-16 lg:px-20 py-20 sm:py-28 scroll-rise"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <div>
                <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.26em] mb-3" style={{ color: t.accent }}>
                  05 — PROJECTS &amp; PAPER
                </p>
                <h2 className="leading-[0.94]">
                  <span className="font-display font-extrabold uppercase text-[clamp(2.3rem,5vw,4rem)] tracking-[-0.04em]">
                    SELECTED{' '}
                  </span>
                  <span className="font-editorial italic text-[clamp(2.9rem,6vw,4.9rem)] font-normal" style={{ color: t.accent }}>
                    work
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'ai', label: 'AI & Full-Stack' },
                  { key: 'web', label: 'Web App' },
                  { key: 'research', label: 'Research' },
                ].map((tab) => {
                  const active = workFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setWorkFilter(tab.key)}
                      data-cursor={`filter · ${tab.label.toLowerCase()}`}
                      className="px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer"
                      style={{
                        borderColor: active ? t.accent : t.hairline,
                        backgroundColor: active ? t.accent : 'transparent',
                        color: active ? t.accentText : t.muted,
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-16 sm:space-y-24">
              {filteredProjects.map((item, idx) => (
                <article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedWork(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedWork(item);
                    }
                  }}
                  data-cursor="peep work ↗"
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center cursor-pointer focus:outline-none"
                >
                  <div
                    className={`lg:col-span-6 rounded-[26px] overflow-hidden aspect-[14/9] transition-transform duration-300 group-hover:scale-[1.018] ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <WorkArtPlate id={item.id} darkMode={darkMode} />
                  </div>

                  <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 font-mono-label text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: t.accent }}>
                      <span>{item.index}</span>
                      <span className="opacity-40">/</span>
                      <span>{item.label}</span>
                      <span className="opacity-40">·</span>
                      <span style={{ color: t.muted }}>{item.year}</span>
                    </div>
                    <h3 className="font-title font-extrabold text-2xl sm:text-4xl tracking-[-0.03em] leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-editorial italic text-xl sm:text-2xl" style={{ color: t.accent }}>
                      {item.subtitle}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: t.muted }}>
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full font-mono-label text-[10px] font-semibold uppercase tracking-[0.08em] border"
                          style={{ borderColor: t.hairline, color: t.ink }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: t.accent }}>
                      <span>Read full breakdown</span>
                      <Icon.ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="certs"
          className="scroll-mt-20 px-6 sm:px-12 md:px-16 lg:px-20 py-20 sm:py-24 scroll-rise rounded-[32px] sm:rounded-[44px] mx-2 sm:mx-4"
          style={{ backgroundColor: t.wash }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.26em] mb-3" style={{ color: t.accent }}>
                  06 — CERTIFICATIONS
                </p>
                <h2 className="leading-[0.94]">
                  <span className="font-display font-extrabold uppercase text-[clamp(2.3rem,5vw,4rem)] tracking-[-0.04em]">
                    VERIFIED{' '}
                  </span>
                  <span className="font-editorial italic text-[clamp(2.9rem,6vw,4.9rem)] font-normal" style={{ color: t.accent }}>
                    credentials
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: 'All (6)' },
                  { key: 'ai', label: 'AI & ML' },
                  { key: 'analytics', label: 'Analytics' },
                  { key: 'dev', label: 'Development' },
                ].map((tab) => {
                  const active = certFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setCertFilter(tab.key)}
                      data-cursor={`filter · ${tab.label.toLowerCase()}`}
                      className="px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer"
                      style={{
                        borderColor: active ? t.accent : t.hairline,
                        backgroundColor: active ? t.accent : 'transparent',
                        color: active ? t.accentText : t.muted,
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t" style={{ borderColor: t.hairline }}>
              {filteredCerts.map((cert) => {
                const isOpen = openCertId === cert.id;
                return (
                  <div key={cert.id} className="border-b" style={{ borderColor: t.hairline }}>
                    <button
                      type="button"
                      onClick={() => setOpenCertId(isOpen ? '' : cert.id)}
                      data-cursor={isOpen ? 'fold −' : 'inspect cert +'}
                      className="w-full py-5 sm:py-6 flex items-center gap-4 text-left cursor-pointer"
                    >
                      <CertEmblem type={cert.emblem} darkMode={darkMode} />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-title font-bold text-base sm:text-lg leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs sm:text-sm mt-0.5 truncate" style={{ color: t.muted }}>
                          {cert.issuer}
                        </p>
                      </div>
                      <div className="hidden sm:flex flex-col items-end shrink-0 gap-1">
                        <span className="font-mono-label text-[11px] font-bold" style={{ color: t.accent }}>
                          {cert.date}
                        </span>
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.14em]" style={{ color: t.muted }}>
                          {cert.categoryLabel}
                        </span>
                      </div>
                      <span
                        className="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-200"
                        style={{
                          borderColor: isOpen ? t.accent : t.hairline,
                          color: isOpen ? t.accent : t.muted,
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        }}
                      >
                        <Icon.Plus className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-6 pl-0 sm:pl-14 space-y-3 fade-in">
                        <p className="sm:hidden font-mono-label text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: t.accent }}>
                          {cert.date} · {cert.categoryLabel}
                        </p>
                        <p className="text-sm leading-relaxed max-w-2xl" style={{ color: t.muted }}>
                          {cert.detail}
                        </p>
                        {cert.credentialId && (
                          <button
                            type="button"
                            onClick={() => handleCopy(cert.credentialId, 'Certificate ID')}
                            data-cursor="copy id ✦"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border font-mono-label text-[11px] cursor-pointer hover:opacity-80 transition max-w-full"
                            style={{ borderColor: t.hairline, color: t.ink }}
                          >
                            <Icon.Copy className="w-3.5 h-3.5 shrink-0" />
                            <span className="break-all text-left">ID: {cert.credentialId}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="beyond"
          className="scroll-mt-20 px-6 sm:px-12 md:px-16 lg:px-20 py-20 sm:py-28 scroll-rise overflow-hidden"
        >
          <div className="max-w-6xl mx-auto">
            <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.26em] mb-3" style={{ color: t.accent }}>
              07 — OFF-HOURS
            </p>
            <h2 className="leading-[0.94] mb-12">
              <span className="font-display font-extrabold uppercase text-[clamp(2.3rem,5vw,4rem)] tracking-[-0.04em]">
                OFF THE{' '}
              </span>
              <span className="font-editorial italic text-[clamp(2.9rem,6vw,4.9rem)] font-normal" style={{ color: t.accent }}>
                clock
              </span>
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 mb-16">
              {STRIP_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white p-2.5 pb-4 rounded-[14px] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${item.tilt}`}
                  style={{ boxShadow: '0 14px 28px rgba(0,0,0,0.12)' }}
                >
                  <div className="rounded-[8px] overflow-hidden aspect-[11/13]">
                    <StripArt id={item.id} />
                  </div>
                  <div className="pt-3 px-1 text-[#171314]">
                    <p className="font-title font-bold text-sm leading-tight">{item.title}</p>
                    <p className="font-editorial italic text-base text-[#5F5552] leading-tight mt-0.5">
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div
                  className="rounded-[24px] overflow-hidden bg-white text-[#171314] max-w-md mx-auto lg:mx-0"
                  style={{ boxShadow: '0 16px 34px rgba(0,0,0,0.12)' }}
                >
                  <div
                    className="px-5 py-3 flex items-center justify-between text-white font-mono-label text-[11px] font-bold uppercase tracking-[0.16em]"
                    style={{ backgroundColor: '#8B0F23' }}
                  >
                    <span>ALEENA ✦ PASS</span>
                    <span>KOCHI</span>
                  </div>
                  <div className="p-5 flex gap-4 items-center">
                    <div className="w-24 h-28 rounded-[14px] overflow-hidden bg-[#2C1B17] shrink-0">
                      <SmartPhoto
                        sources={img2Sources}
                        alt="Aleena pass portrait"
                        fallbackVariant="irl"
                        darkMode={false}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: '50% 48%',
                          transform: 'scale(1.38)',
                          transformOrigin: '50% 56%',
                        }}
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <div>
                        <p className="font-title font-extrabold text-lg leading-tight truncate">
                          {PROFILE.fullName}
                        </p>
                        <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#5F5552]">
                          BCA · KL-BCA-KOCHI
                        </p>
                      </div>
                      <p className="font-editorial italic text-lg text-[#8B0F23] leading-none">
                        always building
                      </p>
                      <div className="pt-2 mt-1 border-t border-[#171314]/10 flex items-center justify-between gap-2">
                        <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#171314]">
                          Software · AI · Ops
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono-label text-[9px] font-bold uppercase tracking-[0.14em] text-[#8B0F23] shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#8B0F23] pulse-dot" />
                          Active
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div
                  className="relative rounded-[20px] overflow-hidden max-w-sm mx-auto bg-white p-2"
                  style={{ boxShadow: '0 16px 34px rgba(0,0,0,0.12)' }}
                >
                  <div className="relative rounded-[14px] overflow-hidden aspect-[16/10]">
                    <svg viewBox="0 0 360 225" className="w-full h-full block" role="img" aria-label="Kerala backwaters postcard">
                      <defs>
                        <linearGradient id="keralaSky" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8B0F23" />
                          <stop offset="55%" stopColor="#D96B52" />
                          <stop offset="100%" stopColor="#F5C77E" />
                        </linearGradient>
                      </defs>
                      <rect width="360" height="225" fill="url(#keralaSky)" />
                      <circle cx="242" cy="110" r="38" fill="#FFE6A8" opacity="0.92" />
                      <path d="M0 148Q92 122 184 146T360 132V156H0Z" fill="#5D2430" opacity="0.55" />
                      <rect y="148" width="360" height="77" fill="#1D2E36" />
                      <path d="M214 156h56M224 164h36M232 172h20" stroke="#FFE6A8" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M0 162q45 8 90 0t90 0t90 0t90 0" fill="none" stroke="#F5C77E" strokeWidth="1.6" opacity="0.4" />
                      <path d="M262 146q16-10 34 0l-6 6h-22Z" fill="#181214" />
                      <path d="M270 140q9-8 18 0" fill="none" stroke="#181214" strokeWidth="2" />
                      <path d="M52 225q12-74-8-140" fill="none" stroke="#181214" strokeWidth="9" strokeLinecap="round" />
                      <path d="M44 85c-24-4-34 8-38 22M44 85c-22-18-10-32 4-36M44 85c22-16 38-6 42 8M44 85c24 2 34 18 28 32M44 85c-4-22 12-36 22-38" fill="none" stroke="#181214" strokeWidth="5.5" strokeLinecap="round" />
                      <text x="190" y="200" textAnchor="middle" fill="#FAF8F5" fontSize="42" fontStyle="italic" fontFamily="Instrument Serif, serif">
                        Kerala
                      </text>
                    </svg>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white text-[#8B0F23] font-mono-label text-[10px] font-bold tracking-[0.14em]">
                      KOCHI ✈
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setVinylSpinning((prev) => !prev)}
                  data-cursor={vinylSpinning ? 'pause vibe ❚❚' : 'spin it ♫'}
                  className="relative flex items-center cursor-pointer active:scale-95 transition-transform"
                  aria-label="Toggle rap and hip-hop vinyl spin"
                >
                  <div
                    className={`-ml-12 w-28 h-28 rounded-full bg-[#111013] border-4 border-[#27242A] relative flex items-center justify-center shrink-0 overflow-hidden ${
                      vinylSpinning ? 'vinyl-spin' : ''
                    }`}
                  >
                    <div
                      className="absolute inset-0 rounded-full opacity-35"
                      style={{
                        background:
                          'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.45) 28deg, transparent 62deg, transparent 180deg, rgba(255,255,255,0.4) 210deg, transparent 245deg)',
                      }}
                    />
                    <div className="w-20 h-20 rounded-full border border-white/15 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full border border-dashed border-white/25 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-[#8B0F23] relative flex items-center justify-center">
                          <span className="absolute top-1.5 font-mono-label text-[6px] font-bold text-white/90 tracking-wider">
                            AT
                          </span>
                          <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-white/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#FAF8F5]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
                <p className="mt-3 font-mono-label text-[10px] uppercase tracking-[0.18em]" style={{ color: t.muted }}>
                  {vinylSpinning ? 'tap to pause ❚❚' : 'tap to spin ♫'}
                </p>
              </div>
            </div>

            <div className="mt-14 pt-8 border-t flex flex-wrap items-center gap-2.5" style={{ borderColor: t.hairline }}>
              <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.22em] mr-2" style={{ color: t.accent }}>
                INTO
              </span>
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors"
                  style={{ borderColor: t.hairline, color: t.ink }}
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-20 px-3 sm:px-6 pb-6 scroll-rise">
          <div
            className="rounded-[30px] sm:rounded-[44px] px-5 sm:px-12 py-16 sm:py-24 text-center"
            style={{ backgroundColor: darkMode ? '#1A0E15' : t.accent, color: '#FFFFFF' }}
          >
            <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.28em] opacity-80 mb-4">
              KOCHI, INDIA · OPEN TO CONVERSATIONS
            </p>
            <h2 className="leading-[0.9] mb-6">
              <span className="font-display font-extrabold uppercase text-[clamp(2.8rem,8vw,6rem)] tracking-[-0.04em]">
                SAY{' '}
              </span>
              <span className="font-editorial italic text-[clamp(3.3rem,9vw,7rem)] font-normal">
                hello
              </span>
            </h2>
            <p className="text-sm sm:text-base max-w-lg mx-auto opacity-85 mb-10">
              Always down to talk projects, ideas, opportunities, or trail playlists.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-stretch rounded-full bg-white text-[#171314] transition-transform duration-200 hover:-translate-y-0.5 max-w-full overflow-hidden">
                <a
                  href={MAILTO_URL}
                  onClick={() => copyForRedirect(PROFILE.email, 'opening mail · copied too ✦')}
                  data-cursor="open mail ↗"
                  className="inline-flex items-center gap-2.5 pl-5 sm:pl-6 pr-3.5 py-3.5 text-[11px] sm:text-sm font-bold hover:bg-black/5 transition-colors min-w-0"
                >
                  <Icon.Mail className="w-4 h-4 shrink-0" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'Email')}
                  data-cursor="copy mail ✦"
                  aria-label="Copy email address"
                  className="px-3.5 border-l border-black/10 flex items-center justify-center hover:bg-black/5 active:scale-95 transition cursor-pointer shrink-0"
                >
                  <Icon.Copy className="w-3.5 h-3.5 opacity-65" />
                </button>
              </div>

              <div className="inline-flex items-stretch rounded-full border border-white/40 text-white transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden">
                <a
                  href={PHONE_HREF}
                  onClick={() => copyForRedirect(PROFILE.phone, 'dialing · number copied ☎')}
                  data-cursor="call now ☎"
                  className="inline-flex items-center gap-2.5 pl-5 sm:pl-6 pr-3.5 py-3.5 text-xs sm:text-sm font-bold hover:bg-white/10 transition-colors"
                >
                  <Icon.Phone className="w-4 h-4 shrink-0" />
                  <span className="font-mono-label whitespace-nowrap">{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'Phone')}
                  data-cursor="grab digits ☎"
                  aria-label="Copy phone number"
                  className="px-3.5 border-l border-white/25 flex items-center justify-center hover:bg-white/10 active:scale-95 transition cursor-pointer shrink-0"
                >
                  <Icon.Copy className="w-3.5 h-3.5 opacity-75" />
                </button>
              </div>

              <a
                href={PROFILE.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="connect ↗"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold border border-white/40 text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/10"
              >
                <Icon.LinkedIn className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
                <Icon.ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" />
              </a>
            </div>

            <div className="mt-5 flex items-center justify-center">
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open gmail ↗"
                className="inline-flex items-center gap-1.5 font-mono-label text-[11px] font-semibold text-white/85 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition"
              >
                <span>No mail app? Compose in Gmail</span>
                <Icon.ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div
            className="px-3 sm:px-6 sm:pr-16 pt-6 pb-12 sm:pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{ color: t.muted }}
          >
            <p className="font-mono-label text-center sm:text-left">
              © {new Date().getFullYear()} {PROFILE.fullName.toUpperCase()} · {PROFILE.locationFull.toUpperCase()}
            </p>
            <button
              type="button"
              onClick={() => jumpTo('home')}
              data-cursor="top ↑"
              className="inline-flex items-center gap-1.5 font-bold cursor-pointer hover:opacity-75 transition"
              style={{ color: t.accent }}
            >
              <span>Back to Top</span>
              <Icon.ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>
      </div>

      {selectedWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 fade-in"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] p-5 sm:p-7 modal-pop"
            style={{ backgroundColor: t.canvas, color: t.ink }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="font-mono-label text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: t.accent }}>
                  {selectedWork.index} · {selectedWork.label} · {selectedWork.year}
                </p>
                <h3 className="font-title font-extrabold text-2xl sm:text-3xl tracking-[-0.025em] mt-1">
                  {selectedWork.title}
                </h3>
                <p className="font-editorial italic text-xl" style={{ color: t.accent }}>
                  {selectedWork.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                data-cursor="close ×"
                aria-label="Close project details"
                className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0 cursor-pointer"
                style={{ borderColor: t.hairline, color: t.ink }}
              >
                <Icon.Close className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-[20px] overflow-hidden aspect-[14/9] mb-6">
              <WorkArtPlate id={selectedWork.id} darkMode={darkMode} />
            </div>

            {selectedWork.paperTitle && (
              <div className="p-4 rounded-[16px] border mb-5" style={{ borderColor: t.hairline, backgroundColor: t.wash }}>
                <p className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] mb-1" style={{ color: t.accent }}>
                  PUBLISHED PAPER TITLE
                </p>
                <p className="text-sm font-semibold leading-relaxed">&ldquo;{selectedWork.paperTitle}&rdquo;</p>
              </div>
            )}

            <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: t.muted }}>
              {selectedWork.summary}
            </p>

            <ul className="space-y-2.5 mb-6">
              {selectedWork.highlights.map((line, idx) => (
                <li key={idx} className="flex gap-3 text-sm leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: t.accent }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-4 border-t" style={{ borderColor: t.hairline }}>
              {selectedWork.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full font-mono-label text-[10px] font-semibold uppercase tracking-[0.08em] border"
                  style={{ borderColor: t.hairline }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] px-5 py-2.5 rounded-full font-mono-label text-[11px] font-bold uppercase tracking-[0.12em] fade-in"
          style={{
            backgroundColor: darkMode ? '#FF5E7E' : '#171314',
            color: darkMode ? '#14080C' : '#FAF8F5',
            boxShadow: '0 10px 24px rgba(0,0,0,0.22)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <PortfolioErrorBoundary>
      <PortfolioApp />
    </PortfolioErrorBoundary>
  );
}