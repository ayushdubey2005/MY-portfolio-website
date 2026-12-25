export const PROFILE = {
  brand: 'ayush.systems',
  name: 'Ayush Dubey',
  firstName: 'Ayush',
  lastName: 'Dubey',
  role: 'Full Stack & AI Systems Engineer',
  availability: 'Open to Software Engineering Roles · 2025 Graduate',
  location: 'Gorakhpur, Uttar Pradesh, India',
  phone: '+91 9369431705',
  phoneHref: 'tel:+919369431705',
  whatsappHref:
    'https://wa.me/919369431705?text=Hi%20Ayush%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.',
  email: 'ayushdubey1967@gmail.com',
  emailHref: 'mailto:ayushdubey1967@gmail.com',
  linkedin: 'https://linkedin.com/in/ayush-dubey-361134263',
  github: 'https://github.com/ayushdubey2005',
  summary:
    'Full Stack Developer with hands-on experience in React.js, Node.js, and REST APIs. Built and deployed production-ready web applications integrating AI automation capabilities, JWT authentication, and cloud infrastructure on AWS. Proficient in architecture and CI/CD pipelines via GitHub Actions.',
  education: {
    degree: 'B.Tech — Computer Science',
    institution: 'Ajay Kumar Garg Engineering College',
    year: '2025',
  },
}

export const METRICS = [
  {
    value: '35%',
    label: 'API Latency Reduced',
    detail: 'Debouncing & rate limiting on Gemini API',
  },
  {
    value: '40%',
    label: 'Faster Page Loads',
    detail: 'Route lazy loading & Vite code splitting',
  },
  {
    value: '<2s',
    label: 'UI Response Time',
    detail: 'Processing 50+ resume datasets smoothly',
  },
  {
    value: '10+',
    label: 'Modular Components',
    detail: 'DRY React architecture · 25% less redundancy',
  },
]

export const CAPABILITIES = [
  {
    id: 'CAP-01',
    title: 'AI & LLM Integration',
    description:
      'Production Gen AI workflows powered by Google Gemini API — NLP parsing, skill-gap intelligence, automated ATS generation, with rate limiting and robust error recovery.',
    stack: ['Gemini API', 'NLP Pipelines', 'Prompt Architecture', 'Debouncing'],
  },
  {
    id: 'CAP-02',
    title: 'Full Stack Web Systems',
    description:
      'End-to-end React.js and Node.js applications engineered for speed, modular DRY components, responsive cross-browser precision, and clean separation of concerns.',
    stack: ['React.js', 'Node.js', 'Express.js', 'Vite', 'ES6+'],
  },
  {
    id: 'CAP-03',
    title: 'API Security & Auth',
    description:
      'Hardened RESTful API design featuring JWT authentication with token blacklisting, structured validation, sub-200ms responses, and scalable data modeling.',
    stack: ['REST APIs', 'JWT Auth', 'MongoDB', 'MySQL', 'SQL'],
  },
  {
    id: 'CAP-04',
    title: 'Cloud & CI/CD Pipelines',
    description:
      'Automated Vite production builds, AWS cloud deployment workflows, GitHub Actions CI/CD pipelines, and performance profiling with Chrome DevTools.',
    stack: ['AWS', 'GitHub Actions', 'Git & GitHub', 'Chrome DevTools'],
  },
]

export const SYSTEMS = [
  {
    code: 'SYS-01',
    category: 'AI Systems',
    year: '2025',
    title: 'AI-Powered Job Strategy App',
    subtitle: 'Full-stack career intelligence & automated ATS resume engine',
    repoUrl: 'https://github.com/ayushdubey2005/AI-powered-Job-Strategy-App.git',
    summary:
      'Architected and deployed a production-ready full-stack Gen AI application integrating resume parsing, skill-gap analysis, and automated ATS-optimized document generation powered by Google Gemini API.',
    metrics: [
      { value: '35%', label: 'Latency Cut' },
      { value: '50+', label: 'Resume Datasets' },
      { value: '<2s', label: 'UI Response' },
      { value: '10m→s', label: 'Review Automated' },
    ],
    architecture: [
      'Secure JWT-based authentication system with token blacklisting to prevent replay attacks and handle clean session revocation.',
      'Google Gemini API integration guarded with structured error handling, request debouncing, and rate limiting to regulate API latency by 35%.',
      'Client-side performance optimization using React hooks, memoization, and re-render prevention to process 50+ resume datasets under 2s.',
      'NLP-driven resume analysis pipeline converting complex intelligence reviews (previously 10+ minutes manually) into instant actionable recommendations.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'REST API', 'Google Gemini API', 'JWT Auth', 'NLP'],
    accentLabel: 'FLAGSHIP GEN-AI BUILD',
  },
  {
    code: 'SYS-02',
    category: 'Web Apps',
    year: '2024',
    title: 'Foody Zone — Restaurant Platform',
    subtitle: 'High-performance responsive ordering & dining web experience',
    repoUrl: 'https://github.com/ayushdubey2005/Foody-zone.git',
    summary:
      'Engineered a responsive, pixel-perfect React.js restaurant web application using Vite and modern JavaScript ES6+, optimized for rapid load times, modular reusability, and zero rendering defects.',
    metrics: [
      { value: '40%', label: 'Load Time Cut' },
      { value: '10+', label: 'UI Components' },
      { value: '<200ms', label: 'API Response' },
      { value: '0', label: 'UI Render Bugs' },
    ],
    architecture: [
      'Implemented route-level lazy loading and Vite code splitting strategies to cut initial page load time by 40%.',
      'Translated Figma UI/UX wireframes into pixel-perfect JSX & CSS3 components verified across 4+ browsers via Chrome DevTools with zero UI rendering bugs.',
      'Architected 10+ modular, scalable React components applying DRY principles and separation of concerns, cutting redundant code by 25%.',
      'Configured Vite production build pipelines integrating 5+ RESTful API endpoints (<200ms response) and reducing build errors by 20% for smooth CI/CD.',
    ],
    stack: ['React.js', 'Vite', 'JavaScript ES6+', 'CSS3', 'REST APIs', 'Figma', 'CI/CD'],
    accentLabel: 'PERFORMANCE FRONTEND',
  },
]

export const SKILL_GROUPS = [
  {
    label: 'Languages',
    items: ['C++', 'JavaScript (ES6+)', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['HTML5', 'CSS3', 'React.js', 'Vite'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    label: 'Databases',
    items: ['MongoDB', 'MySQL'],
  },
  {
    label: 'AI & Core',
    items: ['Google Gemini API', 'NLP Resume Analysis', 'API Design & Integration', 'Debugging'],
  },
  {
    label: 'DevOps & Tools',
    items: ['Git', 'GitHub', 'GitHub Actions CI/CD', 'AWS', 'Chrome DevTools'],
  },
]

export const BUILD_NOTES = [
  {
    id: 'NOTE-01',
    tag: 'AI ENGINEERING',
    readTime: '3 MIN READ',
    title: 'Regulating Gemini API Latency with Debouncing & Rate Limits',
    excerpt:
      'How wrapping LLM inference calls with client-side debouncing, server-side rate limiting, and structured fallbacks cut API latency by 35%.',
    details: [
      'Prevent burst calls during rapid user input by pairing debounced React state triggers with strict request cancellation.',
      'Apply token-bucket rate limiting and exponential backoff on the Node.js layer before invoking Google Gemini endpoints.',
      'Pair JWT verification with an active token blacklist so revoked sessions never consume expensive AI inference quota.',
    ],
  },
  {
    id: 'NOTE-02',
    tag: 'FRONTEND PERF',
    readTime: '2 MIN READ',
    title: 'Keeping React Under 2s UI Response Across 50+ Datasets',
    excerpt:
      'Practical memoization, selective re-render guards, and Vite code splitting patterns that dropped initial load time by 40%.',
    details: [
      'Audit unnecessary component re-renders with Chrome DevTools Performance traces before introducing memoization.',
      'Isolate heavy views using React.lazy and Suspense so Vite emits smaller initial entry chunks for rapid first paint.',
      'Consolidate repeated UI primitives into DRY, reusable component contracts to shrink code redundancy by 25%.',
    ],
  },
  {
    id: 'NOTE-03',
    tag: 'DELIVERY & OPS',
    readTime: '2 MIN READ',
    title: 'Zero-Defect Cross-Browser UI & Vite CI/CD Readiness',
    excerpt:
      'Workflow habits from Figma wireframe handoff to GitHub Actions production builds with sub-200ms REST API wiring.',
    details: [
      'Validate responsive breakpoints, typography rhythm, and CSS layout integrity across 4+ desktop & mobile browsers.',
      'Standardize Vite production builds early so lint, bundling, and environment errors are eliminated before deployment (20% fewer build errors).',
      'Design clean REST endpoint contracts separating data fetching from presentation so AWS deployments stay predictable.',
    ],
  },
]

export const CERTIFICATIONS = [
  {
    id: 'CERT-01',
    title: 'MERN-Stack Web Development',
    issuer: 'CodeSoft',
    focus: 'Full-stack MongoDB, Express.js, React.js, and Node.js application architecture.',
  },
  {
    id: 'CERT-02',
    title: 'Data Visualization',
    issuer: 'Forage (TATA Group)',
    focus: 'Transforming complex datasets into clear executive insights and visual stories.',
  },
]
