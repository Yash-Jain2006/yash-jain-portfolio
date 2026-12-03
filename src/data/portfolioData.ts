export interface FlagshipProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  engagementType: string;
  timeline: string;
  domainLabel: string;
  liveUrl: string;
  githubUrl?: string;
  deviceType: 'browser' | 'mobile-pwa';
  image: string;
  secondaryImage?: string;
  accentColor: 'cyan' | 'amber' | 'emerald' | 'indigo';
  summary: string;
  ceoImpactHeadline: string;
  ceoImpactPoints: string[];
  engineeringHighlights: string[];
  architectureFlow: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
}

export interface LabProject {
  id: string;
  title: string;
  category: 'Cloud & SaaS' | 'Full-Stack Web' | 'Hackathons & AI';
  tagline: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  highlightBadge: string;
  image?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  subOrganization?: string;
  period: string;
  mode: string;
  category: 'Cloud Engineering' | 'Open Source';
  highlights: string[];
  skills: string[];
  verifiedBadge?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verification: string;
  focusAreas: string[];
  accent: 'amber' | 'cyan' | 'indigo' | 'emerald';
}

export interface SkillGroup {
  category: string;
  badge: string;
  description: string;
  items: { name: string; context: string; level: 'Core' | 'Production' | 'Working' }[];
}

export const PROFILE = {
  name: 'Yash Jain',
  roleTitle: 'Cloud & Full-Stack Product Engineer',
  executiveTagline:
    'Shipping cloud-ready web platforms, client revenue systems, and resilient PWAs — backed by AWS & GCP infrastructure fluency.',
  subHeadline:
    'B.Tech CSE (Batch 2028) · Medicaps University, Indore · AWS & Oracle Certified',
  location: 'Indore, Madhya Pradesh, India',
  coordinates: '22.7196° N, 75.8577° E',
  timezone: 'IST · GMT+5:30',
  phone: '+91 6394084256',
  phoneRaw: '+916394084256',
  whatsappUrl:
    'https://wa.me/916394084256?text=Hi%20Yash%2C%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20regarding%20an%20opportunity.',
  email: 'yeashjain2006@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yash-jain2006',
  linkedinHandle: 'in/yash-jain2006',
  github: 'https://github.com/Yash-Jain2006',
  githubHandle: '@Yash-Jain2006',
  resumeUrl: '/Yash_Jain_Resume.pdf',
  resumePreviewImage: '/assets/resume-page-1.webp',
  avatar: '/assets/yash-avatar.jpg',
  availability: 'Open to Cloud, SWE & Full-Stack Internships + Client Builds',
  cgpa: '8.09 / 10',
  batch: '2024 — 2028',
};

export const HERO_METRICS = [
  {
    value: '3 Live',
    label: 'Custom-Domain Production Systems',
    detail: 'skilmatrix.site · anteenaeximp.com · rakshasutra.in',
  },
  {
    value: '10.4K+',
    label: 'Active Users & Students Reached',
    detail: '33.3K+ views across deployed platforms',
  },
  {
    value: '552+',
    label: 'GitHub Contributions (Last Year)',
    detail: '33 public repos · GSSoC ’25 Contributor',
  },
  {
    value: '4 Stints',
    label: 'Cloud & Open-Source Programs',
    detail: 'AWS Academy · GCP · Smarted · GSSoC',
  },
];

export const CLOUD_ARCHITECTURE_LAYERS = [
  {
    id: 'edge',
    step: '01',
    title: 'Client & Progressive Web Edge',
    summary: 'Accessible, low-latency responsive interfaces & installable PWAs built for real users under real-world network constraints.',
    services: [
      'Progressive Web Apps (PWA)',
      'React & Modern JavaScript / TypeScript',
      'WCAG Screen-Reader & Font Scaling',
      'Map-Centric Geolocation UX',
      'SEO & Core Web Vitals Optimization',
    ],
    proof: 'Applied in Raksha Sutra (emergency SOS PWA) & Anteena Eximp (SEO export portal).',
  },
  {
    id: 'app',
    step: '02',
    title: 'Full-Stack Business & API Layer',
    summary: 'End-to-end application logic turning business workflows—quotations, atomic reservations, RBAC—into dependable software.',
    services: [
      'Python & Node.js / Express APIs',
      'Automated Email & Lead Pipelines',
      'Admin Operations Dashboards',
      'Anti-Race-Condition Reservation Logic',
      'Role-Based Access Control (RBAC)',
    ],
    proof: 'Applied in Anteena Eximp (B2B inquiry desk), BookNest (atomic FIFO waitlist) & SKiL MATRiX.',
  },
  {
    id: 'cloud',
    step: '03',
    title: 'AWS & GCP Cloud Infrastructure',
    summary: 'Hands-on cloud compute, least-privilege IAM governance, isolated VPC networking, and elastic storage architecture.',
    services: [
      'AWS EC2 Compute & Auto-Scaling',
      'AWS S3 Bucket Policies & Storage',
      'AWS IAM Least-Privilege Access',
      'VPC Subnetting & Cloud Networking',
      'GCP Compute Instances & Cloud Storage',
    ],
    proof: 'Verified via AWS Academy Cloud Foundations (AICTE), Codec GCP Internship & Etherea Cloud.',
  },
  {
    id: 'data',
    step: '04',
    title: 'Data Persistence & Analytics',
    summary: 'Structured relational schemas, cloud-hosted document stores, and executive-ready data visualization for informed decisions.',
    services: [
      'SQL / MySQL & Supabase (PL/pgSQL)',
      'Firebase & MongoDB Atlas',
      'Real-Time Analytics & CGPA Engines',
      'Deloitte & Tata Data Visualization',
      'Git / GitHub PR & CI Workflows',
    ],
    proof: 'Applied across SKiL MATRiX (5,000+ indexed notes), BookNest & Deloitte / Tata simulations.',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'skilmatrix',
    number: '01',
    title: 'SKiL MATRiX NOTES',
    subtitle: 'All-in-One Academic Intelligence & AI Study Ecosystem',
    engagementType: 'Production Team Platform · Live Ecosystem',
    timeline: 'Jan 2026 – Present',
    domainLabel: 'skilmatrix.site',
    liveUrl: 'https://skilmatrix.site',
    deviceType: 'browser',
    image: '/assets/skilmatrix.jpg',
    secondaryImage: '/assets/skilmatrix-hero.png',
    accentColor: 'cyan',
    summary:
      'A full-scale production academic platform serving university engineering students with 5,000+ curated syllabus-aligned notes, AI-powered study coaches, attendance analytics, coding practice, and CGPA forecasting.',
    ceoImpactHeadline: 'High-retention EdTech product with live user traction & freemium monetization tiers.',
    ceoImpactPoints: [
      'Scaled organically to 33.3K+ resource views and 10.4K+ students across engineering branches.',
      'Designed multi-tier product packaging (Free Tier, CodeTantra Hub, Scholar Plan) demonstrating real SaaS monetization thinking.',
      'Unified 12 fragmented student workflows (notes, PYQs, attendance target tracking, AI model papers) into one sticky daily hub.',
    ],
    engineeringHighlights: [
      'Engineered responsive frontend modules, backend API integrations, and cloud-hosted PDF/resource delivery pipelines.',
      'Built branch- and semester-aware filtering across 5,000+ verified academic documents with real-time view counters and rankings.',
      'Integrated Google OAuth student review walls, CGPA analytics calculators, study planners, and productivity focus timers.',
    ],
    architectureFlow: [
      'Student Client (Responsive Web)',
      'Google Auth & Tier Gate',
      'Cloud API & AI Tools Engine',
      'Indexed Resource CDN & Analytics DB',
    ],
    metrics: [
      { label: 'Platform Views', value: '33.3K+' },
      { label: 'Students Reached', value: '10.4K+' },
      { label: 'Curated Notes', value: '5,000+' },
      { label: 'Integrated Tools', value: '12 Modules' },
    ],
    techStack: [
      'Modern Web Stack',
      'Cloud Hosting & Storage',
      'Firebase / Google Auth',
      'AI Study Workflows',
      'Real-Time Analytics',
      'Responsive UI',
    ],
  },
  {
    id: 'anteena-eximp',
    number: '02',
    title: 'ANTEENA EXIMP',
    subtitle: 'Global B2B Agricultural Export & Trade Operations Platform',
    engagementType: 'Freelance Client Project · Commercial B2B',
    timeline: '03 Jul 2026 – 25 Jul 2026',
    domainLabel: 'anteenaeximp.com',
    liveUrl: 'https://anteenaeximp.com',
    deviceType: 'browser',
    image: '/assets/anteena.webp',
    secondaryImage: '/assets/anteena-detail.webp',
    accentColor: 'amber',
    summary:
      'End-to-end commercial B2B export web platform engineered for an Indian agricultural exporter trading dehydrated powders, chia seeds, and spices globally — complete with buyer quotation funnels, CMS catalog management, and admin lead tracking.',
    ceoImpactHeadline: 'Turned traditional offline export inquiries into a 24/7 international B2B lead machine.',
    ceoImpactPoints: [
      'Delivered from requirements to custom-domain production in 3 weeks for a live commercial export client.',
      'Structured specification-first product pages (grades, bulk packing, MOQs, Incoterms) that build instant trust with international procurement buyers.',
      'Automated buyer inquiry alerts, WhatsApp trade-desk routing, and centralized admin lead tracking so zero high-value RFQs slip through.',
    ],
    engineeringHighlights: [
      'Architected dynamic specification-led product catalogs backed by cloud CMS storage (Supabase object storage + optimized WebP delivery).',
      'Implemented end-to-end Request-a-Quote (RFQ) workflows with automated email notification pipelines and structured inquiry capture.',
      'Built an internal admin operations dashboard for catalog updates and buyer lead status tracking, alongside SEO-indexed trade insight guides.',
    ],
    architectureFlow: [
      'Global Buyer SEO Landing',
      'Spec Catalog & RFQ Funnel',
      'Automated Email + WhatsApp Trigger',
      'Supabase Cloud CMS & Admin Lead Desk',
    ],
    metrics: [
      { label: 'Delivery Cycle', value: '22 Days' },
      { label: 'Target Market', value: 'Global B2B' },
      { label: 'Lead Capture', value: 'Automated RFQ' },
      { label: 'Architecture', value: 'SEO + Cloud CMS' },
    ],
    techStack: [
      'Next.js / React',
      'Supabase Storage & DB',
      'Automated Email Ops',
      'Admin Lead Dashboard',
      'Technical SEO',
      'Responsive UI',
    ],
  },
  {
    id: 'raksha-sutra',
    number: '03',
    title: 'RAKSHA SUTRA',
    subtitle: 'Mission-Critical Personal Safety Progressive Web App (PWA)',
    engagementType: 'Client Project · Civic & Personal Safety PWA',
    timeline: '05 Aug 2026 – 15 Sep 2026',
    domainLabel: 'rakshasutra.in',
    liveUrl: 'https://rakshasutra.in',
    deviceType: 'mobile-pwa',
    image: '/assets/rakshasutra.jpg',
    accentColor: 'indigo',
    summary:
      'A high-reliability personal-safety Progressive Web App empowering citizens and community responders ("Rakshaks") with one-tap emergency SOS dispatch, live GPS journey sharing, safe-zone discovery, and inclusive accessibility.',
    ceoImpactHeadline: 'Zero-friction mobile safety UX without app-store download barriers — accessible under stress.',
    ceoImpactPoints: [
      'Shipped as an installable Progressive Web App (PWA) on rakshasutra.in so users gain instant emergency protection without waiting on app store installs.',
      'Engineered dual-role community network ("Get Protected" + "Become a Rakshak") to foster hyperlocal safety response.',
      'Prioritized inclusive accessibility (full screen-reader semantics + dynamic font scaling) ensuring reliability for elderly and visually impaired users.',
    ],
    engineeringHighlights: [
      'Built low-latency emergency SOS trigger workflows paired with live GPS coordinate locking and real-time journey link sharing.',
      'Developed a responsive, map-centric interface for nearby safe-place discovery and crowdsourced community safety reporting.',
      'Audited interaction targets, high-contrast visual states, ARIA live regions, and dynamic typography scaling for high-stress emergency usability.',
    ],
    architectureFlow: [
      'Installable Mobile PWA',
      'One-Tap SOS & GPS Lock',
      'Map Safe-Zone & Journey Stream',
      'Community Rakshak Alert Network',
    ],
    metrics: [
      { label: 'App Format', value: 'Native-Feel PWA' },
      { label: 'Core Trigger', value: '1-Tap SOS' },
      { label: 'Accessibility', value: 'Screen-Reader Ready' },
      { label: 'Geo Layer', value: 'Live GPS Tracking' },
    ],
    techStack: [
      'Progressive Web App (PWA)',
      'Geolocation & Maps UI',
      'Real-Time Journey Sharing',
      'WCAG Accessibility',
      'Multilingual Support',
      'Cloud Deployment',
    ],
  },
  {
    id: 'shantinath',
    number: '04',
    title: 'Shantinath Traders',
    subtitle: 'Digital Hardware, Paint & Building Supplies Storefront',
    engagementType: 'Retail Commerce · Live Client Web Platform',
    timeline: '08 Nov 2026 – 12 Nov 2026',
    domainLabel: 'shop-omega-ecru.vercel.app',
    liveUrl: 'https://shop-omega-ecru.vercel.app',
    githubUrl: 'https://github.com/Yash-Jain2006/Shantinath-Traders',
    deviceType: 'browser',
    image: '/assets/shantinath.webp',
    accentColor: 'amber',
    summary:
      'A fast, mobile-first retail storefront built for Shantinath Traders (70+ years of trusted retail in Sadar Bazar, Jhansi) digitizing 500+ genuine hardware, paint, plumbing, and tool items with an Admin portal and direct WhatsApp quote conversion.',
    ceoImpactHeadline: 'Brought a 70-year brick-and-mortar Jhansi retail brand online with 500+ cataloged SKUs & instant WhatsApp quote routing.',
    ceoImpactPoints: [
      'Digitized 500+ genuine branded items across Tools, Paints, Hardware, Locks, and Plumbing for a trusted Sadar Bazar neighborhood retail store.',
      'Integrated zero-friction "Ask on WhatsApp" and "Get a Quote" conversion flows alongside an Admin management portal to turn online discovery into walk-ins and orders.',
      'Engineered lightweight React 19 + Vite asset delivery on Vercel CDN for sub-second load times over everyday 4G mobile networks.',
    ],
    engineeringHighlights: [
      'Built modular category filtering, featured product showcase cards, Admin catalog controls, and responsive retail navigation in React 19 and Vite.',
      'Implemented automated product catalog structuring and Python backend/utility workflows for clean inventory maintenance.',
      'Configured production deployment on Vercel global edge network with bilingual brand lockup and mobile-first conversion CTAs.',
    ],
    architectureFlow: [
      'Vercel Global Edge CDN',
      'React 19 Storefront & Admin UI',
      '500+ SKU Catalog Engine',
      'WhatsApp Direct Quote & Order Pipeline',
    ],
    metrics: [
      { label: 'Client Heritage', value: '70+ Yrs · Jhansi' },
      { label: 'Catalog Size', value: '500+ Genuine SKUs' },
      { label: 'Frontend Stack', value: 'React 19 + Vite' },
      { label: 'Lead Channel', value: 'WhatsApp + Quote CTA' },
    ],
    techStack: [
      'React 19',
      'Vite',
      'JavaScript / CSS3',
      'Python Utilities',
      'WhatsApp Business CTA',
      'Vercel Edge CDN',
    ],
  },
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'booknest',
    title: 'BookNest — Atomic Library Engine',
    category: 'Full-Stack Web',
    tagline: 'Institutional book discovery with anti-race-condition reservations & FIFO queues.',
    description:
      'Built in React.js, Node.js/Express, and Supabase (PL/pgSQL). Features multi-facet ISBN/title search, floor-and-shelf copy tracking, atomic reservation locks that eliminate race conditions, and automated 48-hour FIFO waitlists.',
    techStack: ['React.js', 'Node.js', 'Express', 'Supabase', 'PL/pgSQL'],
    liveUrl: 'https://booknestlms.netlify.app/',
    githubUrl: 'https://github.com/Yash-Jain2006/BookNest',
    highlightBadge: 'Concurrency-Safe DB',
  },
  {
    id: 'etherea',
    title: 'Etherea — Cloud Auto-Scaling E-Commerce',
    category: 'Cloud & SaaS',
    tagline: 'AWS cloud-native e-commerce architecture built for elastic traffic spikes.',
    description:
      'Microservice-oriented shopping platform demonstrating AWS cloud deployment automation, Docker containerization, real-time caching, auto-scaling groups, cart/order pipelines, and admin operations.',
    techStack: ['AWS Cloud', 'Docker', 'Python', 'JavaScript', 'Auto-Scaling'],
    githubUrl: 'https://github.com/Yash-Jain2006/Etherea-Scalable-E-Commerce-Platform',
    highlightBadge: 'AWS Microservices',
  },
  {
    id: 'shantinath',
    title: 'Shantinath Traders — Retail Commerce Hub',
    category: 'Full-Stack Web',
    tagline: 'Production local-commerce catalog & WhatsApp inquiry system for a 70-year retail brand.',
    description:
      'Full-stack React 19 + Vite + Python platform digitizing 500+ genuine hardware, paint, and tool SKUs for a trusted Sadar Bazar store in Jhansi with smart shopping lists and instant counter inquiry routing.',
    techStack: ['React 19', 'Vite', 'Python', 'Responsive B2C UX', 'Vercel'],
    liveUrl: 'https://shop-omega-ecru.vercel.app',
    githubUrl: 'https://github.com/Yash-Jain2006/Shantinath-Traders',
    highlightBadge: 'Real Business Digitization',
    image: '/assets/shantinath.webp',
  },
  {
    id: 'educloud',
    title: 'EduCloud — Cloud Student Management SaaS',
    category: 'Cloud & SaaS',
    tagline: 'End-to-end AWS-hosted academic SaaS with RBAC & cloud file storage.',
    description:
      'Full-stack cloud SaaS managing student onboarding, course enrollments, role-based access control (Student vs Admin portals), cloud document uploads, and persistent database integration on AWS.',
    techStack: ['AWS Services', 'Python', 'Dockerfile', 'RBAC Auth', 'Cloud Storage'],
    githubUrl: 'https://github.com/Yash-Jain2006/cloud-student-management-system',
    highlightBadge: 'Cloud SaaS + RBAC',
  },
  {
    id: 'staffsync',
    title: 'StaffSync — Enterprise HRM Platform',
    category: 'Cloud & SaaS',
    tagline: 'Full-featured MERN stack Human Resource & workforce operations suite.',
    description:
      'Enterprise-ready HR management system engineered with Node.js v20, Express v4, React 18, and MongoDB Atlas — streamlining employee records, attendance workflows, and organizational administration.',
    techStack: ['MongoDB Atlas', 'Express.js', 'React 18', 'Node.js v20', 'Vite'],
    githubUrl: 'https://github.com/Yash-Jain2006/StaffSync',
    highlightBadge: 'Enterprise MERN',
  },
  {
    id: 'paryakim',
    title: 'ParyaKIM — Smart India Hackathon (SIH)',
    category: 'Hackathons & AI',
    tagline: 'Immersive cultural & AR monastery discovery platform for Sikkim tourism.',
    description:
      'Built for Smart India Hackathon to promote cultural heritage across 200+ sacred sites in Sikkim — featuring interactive monastery exploration, 6-step AI-guided itinerary planning, and festival discovery.',
    techStack: ['TypeScript', 'React', 'Interactive UI', 'AI Itinerary UX', 'Vercel'],
    liveUrl: 'https://paryakim.vercel.app',
    githubUrl: 'https://github.com/Yash-Jain2006/SIH-Hackathon',
    highlightBadge: 'SIH Hackathon Build',
    image: '/assets/paryakim.webp',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'aws-eduskills',
    index: '01',
    role: 'Cloud Virtual Intern',
    organization: 'AWS Academy & EduSkills Foundation (AICTE)',
    period: 'Oct 2025 – Dec 2025',
    mode: 'Remote · AICTE Approved (10 Weeks)',
    category: 'Cloud Engineering',
    verifiedBadge: 'AWS Exam Verified',
    highlights: [
      'Provisioned Amazon EC2 compute, S3 security policies, IAM least-privilege roles, and custom VPC subnetting across a 10-week AICTE cloud residency.',
      'Earned the exam-verified AWS Academy Cloud Foundations credential covering elastic architecture, cloud security, and networking.',
    ],
    skills: ['AWS EC2', 'S3 Policies', 'IAM Security', 'VPC Subnetting', 'Cloud Foundations'],
  },
  {
    id: 'smarted',
    index: '02',
    role: 'Virtual Cloud Computing Trainee',
    organization: 'Smarted Innovations',
    subOrganization: 'Learn Space EdTech',
    period: 'Aug 2025 – Sep 2025',
    mode: 'Remote · Lab Residency',
    category: 'Cloud Engineering',
    highlights: [
      'Applied IaaS, PaaS, and SaaS deployment topologies to provision resilient cloud environments and virtualized workloads.',
      'Completed hands-on cloud labs covering application deployment, environment configuration, and live resource monitoring.',
    ],
    skills: ['IaaS / PaaS / SaaS', 'Cloud Deployment', 'Virtualization', 'Resource Ops'],
  },
  {
    id: 'gssoc',
    index: '03',
    role: 'Open-Source Contributor',
    organization: 'GirlScript Summer of Code (GSSoC ’25)',
    period: 'Jul 2025 – Sep 2025',
    mode: 'Remote · Open-Source Cohort',
    category: 'Open Source',
    verifiedBadge: 'Pull Shark ×2',
    highlights: [
      'Contributed to 5+ open-source software repositories through bug fixes, issue resolution, and pull requests using Git branching workflows.',
      'Collaborated asynchronously with mentors and maintainers through structured code reviews, issue triage, and GitHub CI processes.',
    ],
    skills: ['Git Branching', 'Pull Requests', 'Issue Triage', 'Code Reviews', 'CI Workflows'],
  },
  {
    id: 'codec-gcp',
    index: '04',
    role: 'Cloud Computing Intern',
    organization: 'Codec Technologies Pvt. Ltd.',
    period: 'Jul 2025 – Aug 2025',
    mode: 'Remote · Google Cloud Track',
    category: 'Cloud Engineering',
    highlights: [
      'Configured Google Cloud Platform (GCP) Compute Engine instances, Cloud Storage buckets, and virtual cloud networking.',
      'Evaluated multi-cloud deployment patterns, right-sizing strategies, and cloud resource lifecycle management.',
    ],
    skills: ['Google Cloud (GCP)', 'Compute Engine', 'Cloud Storage', 'Cloud Networking'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy · EduSkills Foundation',
    date: 'Dec 2025',
    verification: 'Exam-Verified Credential',
    focusAreas: ['EC2 & Compute', 'S3 Security', 'IAM Governance', 'VPC Architecture', 'Cloud Economics'],
    accent: 'amber',
  },
  {
    id: 'oracle-foundations',
    title: 'Oracle Certified Foundations Associate',
    issuer: 'Oracle University',
    date: 'Oct 2025',
    verification: 'Exam-Verified Credential',
    focusAreas: ['Cloud Core Concepts', 'OCI Architecture', 'Security & Identity', 'Database & Storage'],
    accent: 'cyan',
  },
  {
    id: 'deloitte-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Dec 2025',
    verification: 'Industry Case Simulation',
    focusAreas: ['Forensic Data Analysis', 'Structured Problem Solving', 'Client Insights', 'Excel & SQL'],
    accent: 'emerald',
  },
  {
    id: 'tata-dataviz',
    title: 'Data Visualization: Empowering Business with Effective Insights',
    issuer: 'Tata Group · Forage',
    date: 'Jan 2025',
    verification: 'Executive Analytics Credential',
    focusAreas: ['CEO/Leadership Dashboards', 'Visual Storytelling', 'KPI Framing', 'Business Decision Support'],
    accent: 'indigo',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Cloud & Infrastructure',
    badge: 'Core Specialty',
    description: 'Multi-cloud foundation across AWS, GCP, and Oracle ecosystems.',
    items: [
      { name: 'Amazon Web Services (AWS)', context: 'EC2, S3 Policies, IAM, VPC Subnetting', level: 'Core' },
      { name: 'Google Cloud Platform (GCP)', context: 'Compute Instances, Cloud Storage, Networking', level: 'Production' },
      { name: 'Oracle Cloud Foundations', context: 'Exam-Verified Associate Architecture', level: 'Working' },
      { name: 'Docker & Cloud Deployment', context: 'Containerized Web & Custom-Domain Hosting', level: 'Production' },
    ],
  },
  {
    category: 'Programming Languages',
    badge: 'Foundations',
    description: 'Clean algorithmic thinking paired with pragmatic scripting and web languages.',
    items: [
      { name: 'Python', context: 'Backend Scripting, Cloud SaaS, Data Processing', level: 'Core' },
      { name: 'C & C++', context: 'Systems, File Handling, Data Structures, Compilers', level: 'Core' },
      { name: 'SQL & PL/pgSQL', context: 'Relational Schemas, Joins, Atomic Locks', level: 'Core' },
      { name: 'JavaScript & TypeScript', context: 'Interactive Frontends, PWAs, Node APIs', level: 'Production' },
      { name: 'Java', context: 'Object-Oriented Programming Fundamentals', level: 'Working' },
    ],
  },
  {
    category: 'Full-Stack Web & Data',
    badge: 'Product Delivery',
    description: 'Technologies used to ship live client portals, PWAs, and SaaS dashboards.',
    items: [
      { name: 'HTML5, CSS3 & Tailwind CSS', context: 'Responsive, WCAG-Accessible Design Systems', level: 'Core' },
      { name: 'React.js / Next.js / Vite', context: 'Modern Component Architectures & SPAs', level: 'Production' },
      { name: 'Supabase, Firebase & MySQL', context: 'Cloud Auth, Object Storage & Realtime DBs', level: 'Production' },
      { name: 'Node.js, Express & MongoDB', context: 'REST APIs, Lead Automation & MERN Apps', level: 'Working' },
    ],
  },
  {
    category: 'Tools & Executive Readiness',
    badge: 'Team & Business',
    description: 'Workflows that make engineering reliable for teams, clients, and leadership.',
    items: [
      { name: 'Git, GitHub & Open-Source PRs', context: '552+ Contributions · GSSoC ’25 · Pull Shark ×2', level: 'Core' },
      { name: 'Data Visualization & MS Excel', context: 'Tata & Deloitte Certified Executive Reporting', level: 'Production' },
      { name: 'Client Communication & Etiquette', context: 'Direct Freelance Scoping & Stakeholder Updates', level: 'Core' },
      { name: 'Cross-Functional Teamwork', context: 'SIH, India Innovates & Production Team Sprints', level: 'Core' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering',
    institution: 'Medicaps University, Indore',
    period: '2024 – 2028',
    metricLabel: 'Current CGPA',
    metricValue: '8.09 / 10',
    note: 'Recorded through 4th Semester · Active builder in campus tech & hackathon ecosystems',
    primary: true,
  },
  {
    degree: 'Senior Secondary (12th Standard) — CBSE Board',
    institution: 'CKC Academy, Jhansi',
    period: '2024',
    metricLabel: 'Score',
    metricValue: '74%',
    note: 'Science & Mathematics Stream',
    primary: false,
  },
  {
    degree: 'Secondary School (10th Standard) — CBSE Board',
    institution: 'CKC Academy, Jhansi',
    period: '2022',
    metricLabel: 'Score',
    metricValue: '91%',
    note: 'Distinction across core STEM subjects',
    primary: false,
  },
];

export const GITHUB_HIGHLIGHTS = {
  username: 'Yash-Jain2006',
  contributionsLastYear: 552,
  publicRepos: 33,
  openSourceProgram: 'GSSoC ’25',
  badges: [
    {
      name: 'Pair Extraordinaire',
      logo: '/assets/gh-pair-extraordinaire.png',
      isNew: true,
      tierLabel: '',
      detail: 'Co-authored merged pull requests in collaborative engineering sprints',
    },
    {
      name: 'Pull Shark',
      logo: '/assets/gh-pull-shark.png',
      isNew: false,
      tierLabel: 'x2',
      detail: 'Merged multiple impactful pull requests across open-source repositories',
    },
    {
      name: 'Quickdraw',
      logo: '/assets/gh-quickdraw.png',
      isNew: false,
      tierLabel: '',
      detail: 'Closed issues & pull requests within 5 minutes of opening',
    },
  ],
};
