export const identity = {
  name: 'Akhil BG',
  fullName: 'Akhil Bhadran G',
  role: 'Senior Frontend Engineer & Product Builder',
  location: 'Trivandrum, India',
  availability: 'Open to Remote Opportunities',
  email: 'iamakhilbg@gmail.com',
  socials: {
    github: 'https://github.com/akhilbhadrangirija',
    linkedin: 'https://www.linkedin.com/in/akhilbg/',
  },
}

export type Project = {
  id: string
  title: string
  tag?: string
  metric?: string
  description: string
  responsibilities?: string[]
  href: string
  stack: string[]
  image?: string
  role?: string
  featured?: boolean
  source?: string
}

export const featuredProjects: Project[] = [
  {
    id: 'foundersarehiring',
    image: '/images/projects/foundersarehiring.jpg',
    role: 'Frontend Engineer',
    title: 'FoundersAreHiring',
    tag: 'Product Hunt Launch',
    metric: '~1,000 daily visitors',
    description:
      'A curated hiring platform connecting startup founders with candidates, with role-specific AI screening and built-in messaging.',
    responsibilities: [
      '~1.8s LCP on key pages',
      'AI screening workflows',
      'Built-in messaging',
      'Rendering & image delivery tuning',
    ],
    href: 'https://foundersarehiring.com/',
    stack: ['Next.js', 'React', 'TypeScript', 'AI Screening'],
  },
  {
    id: 'storybee',
    image: '/images/projects/storybee.jpg',
    role: 'Frontend Architecture Lead',
    title: 'StoryBee',
    tag: 'Product Hunt Launch',
    metric: '~10,000 monthly users',
    description:
      'An AI storytelling platform for generating illustrated stories and audio. I led the frontend architecture across creation and playback.',
    responsibilities: [
      'Frontend architecture lead',
      'Streaming, progressive UI',
      'First content in ~3 seconds',
      'OpenAI, Firebase & ElevenLabs',
    ],
    href: 'https://storybee.app/',
    stack: ['Next.js', 'React', 'OpenAI', 'Firebase', 'ElevenLabs'],
  },
  {
    id: 'pixlist',
    image: '/images/projects/pixlist.jpg',
    role: 'Full-stack Engineer',
    title: 'Pixlist',
    tag: 'Shopify App',
    description:
      'A Shopify app that generates AI product imagery for merchants, built on asynchronous jobs that survive worker restarts.',
    responsibilities: [
      'Persistent async job states',
      'Retry and recovery',
      'Shopify auth & Admin API',
      'Credentials encrypted with AWS KMS',
    ],
    href: 'https://pixlist.app/',
    stack: ['React', 'TypeScript', 'Node.js', 'Shopify Admin API', 'AWS'],
  },
  {
    id: 'swaiva',
    image: '/images/projects/swaiva.jpg',
    role: 'Mobile & AI Engineer',
    title: 'Swaiva',
    tag: 'Google Buildathon',
    description:
      'A privacy-first personal health memory app. It imports lab reports, extracts data on-device, and answers questions with cited sources.',
    responsibilities: [
      'Encrypted local-first storage',
      'On-device Gemma via LiteRT-LM',
      'ML Kit OCR & PII scrubbing',
      'Consent-gated, de-identified cloud AI',
    ],
    href: 'https://swaiva.com/',
    stack: ['Flutter', 'Riverpod', 'SQLite', 'Gemma', 'Gemini', 'Firebase'],
  },
  {
    id: 'forknfolio',
    image: '/images/projects/forknfolio.jpg',
    role: 'Solo Designer & Engineer',
    title: 'Forknfolio',
    tag: 'Independent SaaS',
    description:
      'A multi-tenant digital menu SaaS with separate customer, manager, waiter and API apps, designed and built solo.',
    responsibilities: [
      'QR table access & guest ordering',
      'Real-time orders over SSE',
      'Fastify + PostgreSQL + Drizzle',
      'Docker, Nginx & SSL on a VPS',
    ],
    href: 'https://forknfolio.com/',
    stack: ['Next.js', 'TypeScript', 'Fastify', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'rost',
    image: '/images/projects/rost.jpg',
    role: 'Designer & Engineer',
    title: 'røst.',
    tag: 'Café Website',
    description:
      'The website for røst., a specialty coffee café: a rotating coffee line-up with tasting notes, a grill menu, coffee omakase and desk bookings.',
    responsibilities: [
      'Live coffee line-up with origin details',
      'Real-time parking availability',
      'WhatsApp booking for omakase & desks',
      'Video hero and scroll motion',
    ],
    href: 'https://rostxldn.com/',
    stack: ['Next.js', 'React', 'TypeScript'],
  },
]

export const alsoBuilt = [
  {
    title: 'NFT Marketplace',
    metric: '100,000+ monthly unique visitors',
    description:
      'Built from scratch: Web3 wallet integrations, real-time listings over WebSockets and end-to-end transaction flows.',
    stack: ['Next.js', 'React', 'Web3', 'WebSockets'],
  },
]

export const additionalProjects: Project[] = [
  {
    id: 'crypto-dashboard',
    title: 'Crypto Dashboard UI',
    description: 'A comprehensive dashboard UI built with Next.js and Tailwind CSS.',
    stack: ['Next.js', 'Tailwind'],
    image: '/images/Dashboard.png',
    source: 'https://github.com/akhilbhadrangirija/admin-pannel/tree/master/trade-mask',
    href: 'https://github.com/akhilbhadrangirija/admin-pannel/tree/master/trade-mask',
  },
  {
    id: 'shoof',
    title: 'Shoof E-Commerce',
    description: 'A full stack MERN application for an ecommerce company.',
    stack: ['React', 'MongoDB', 'Express', 'Node'],
    image: '/images/shoofc.png',
    source: 'https://github.com/akhilbhadrangirija/shoof-ecommerce',
    href: 'https://github.com/akhilbhadrangirija/shoof-ecommerce',
  },
  {
    id: 'spotify',
    title: 'Spotify Profile',
    description:
      'A web app for visualizing personalised Spotify data, built with React and Express.',
    stack: ['React', 'Node', 'Express'],
    image: '/images/spotify.jpg',
    source: 'https://spotify-profile-visualize.herokuapp.com/',
    href: 'https://spotify-profile-visualize.herokuapp.com/',
  },
  {
    id: 'truckman',
    title: 'Truckman',
    description:
      'A modern static website for a food truck with multiple pages and an online menu.',
    stack: ['HTML', 'CSS', 'JS'],
    image: '/images/truckman.jpg',
    source: 'https://akhilbhadrangirija.github.io/Digitalmenu-Truck/',
    href: 'https://akhilbhadrangirija.github.io/Digitalmenu-Truck/',
  },
]

export const experience = [
  {
    company: 'Lightrains Technolabs',
    role: 'Senior Frontend Engineer',
    period: '2020 — Present',
    highlights: [
      'Led frontend architecture for a 7-person team, shipping 20+ features across three products',
      'Built 40+ reusable, accessible components, cutting feature time by ~25–30%',
      'Improved Core Web Vitals ~30%: LCP 3.4s → 2.4s, initial JS 620 KB → 430 KB',
      'Raised test coverage from ~35% to ~65%, with ~35–40% fewer regressions',
      'Set frontend standards and helped move releases from monthly to biweekly',
      'Resolved 15+ high-priority production issues and mentored two junior engineers',
    ],
  },
  {
    company: 'Freelance',
    role: 'Web Developer',
    period: '2019 — 2020',
    highlights: [
      'Delivered 15+ responsive websites and web apps for founders',
      'Integrated payments, auth, maps and third-party APIs across 10+ projects',
      'Managed production deployments on Vercel and Netlify',
    ],
  },
]

export const education = [
  {
    title: 'B.Tech in Mechanical Engineering',
    org: 'Kerala University',
    period: '2014 — 2018',
  },
  {
    title: 'Fundamentals of Building AI Agents',
    org: 'Coursera',
    href: 'https://coursera.org/share/1e9d2fe466fd961e90f96ad479f5bdaa',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      'React',
      'Next.js 15',
      'React Server Components',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'shadcn/ui',
    ],
  },
  {
    title: 'Architecture & Quality',
    skills: [
      'Design systems',
      'Headless / API-driven',
      'SSR · SSG · ISR',
      'Core Web Vitals',
      'Jest',
      'Vitest',
      'Cypress',
      'Playwright',
    ],
  },
  {
    title: 'Backend & Data',
    skills: [
      'Node.js',
      'Fastify',
      'PostgreSQL',
      'SQLite',
      'Drizzle ORM',
      'REST APIs',
      'WebSockets',
      'SSE',
    ],
  },
  {
    title: 'Cloud & AI',
    skills: ['AWS EC2 & KMS', 'Docker', 'Nginx', 'Vercel', 'OpenAI', 'Gemini', 'Gemma', 'LiteRT-LM'],
  },
  {
    title: 'Mobile',
    skills: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Android', 'Firebase'],
  },
]

export const designProcess = [
  'Discover',
  'Research',
  'Wireframe',
  'Prototype',
  'Develop',
  'Optimize',
  'Launch',
]

export const productHunt = [
  {
    name: 'FoundersAreHiring',
    href: 'https://foundersarehiring.com/',
    blurb: 'Curated hiring platform for startups',
  },
  {
    name: 'StoryBee',
    href: 'https://storybee.app/',
    blurb: 'AI-powered visual storytelling',
  },
]

export const timeline = [
  {
    period: '2020 — Now',
    title: 'Senior Frontend Engineer at Lightrains Technolabs',
    description:
      'Leading frontend architecture for a 7-person team: 20+ features across three products, 40+ reusable components and ~30% better Core Web Vitals.',
    mark: 'L',
  },
  {
    period: '2019 — 2020',
    title: 'Freelance Web Developer',
    description:
      'Delivered 15+ responsive websites and web apps for founders, with payments, auth, maps and third-party APIs.',
    mark: 'F',
  },
  {
    period: '2014 — 2018',
    title: 'B.Tech in Mechanical Engineering, Kerala University',
    description:
      'Trained as an engineer first: systems thinking I still bring to frontend architecture.',
    mark: 'K',
  },
  {
    period: 'Certificate',
    title: 'Fundamentals of Building AI Agents, Coursera',
    description: 'Agent design patterns, tool use and evaluation for LLM-powered products.',
    mark: 'C',
  },
]

export const services = [
  {
    title: 'Frontend Architecture',
    images: [
      { src: '/images/services/frontend-1.webp', alt: 'A monitor showing a dashboard layout on a dark desk lit by an orange lamp' },
      { src: '/images/services/frontend-2.webp', alt: 'Close-up of hands typing on a keyboard in orange light' },
    ],
    tags: ['Next.js & RSC', 'Design Systems', 'Core Web Vitals'],
    description:
      'I set up the foundations teams build on: component libraries, rendering strategy, testing and performance budgets that keep products fast as they grow.',
  },
  {
    title: 'AI Product Engineering',
    images: [
      { src: '/images/services/ai-1.webp', alt: 'A laptop showing an AI interface beside a notebook of flow diagrams' },
      { src: '/images/services/ai-2.webp', alt: 'A phone on a dark table glowing with an orange gradient' },
    ],
    tags: ['LLM Workflows', 'Streaming UI', 'On-device Models'],
    description:
      'From streaming story generation to on-device health models, I turn AI capabilities into interfaces people actually trust and enjoy.',
  },
  {
    title: 'Full-stack Product Builds',
    images: [
      { src: '/images/services/fullstack-1.webp', alt: 'A laptop and a small home server on a desk at night' },
      { src: '/images/services/fullstack-2.webp', alt: 'A hand-drawn system architecture diagram with a pen' },
    ],
    tags: ['Fastify & Postgres', 'Flutter', 'Docker & AWS'],
    description:
      'When a product needs one person from idea to launch, I design, build and deploy it end to end, then keep it running.',
  },
]

export const tools = [
  { name: 'React & Next.js', note: 'Production apps since 2019', level: 95, mark: 'Re', tint: '#61dafb' },
  { name: 'TypeScript', note: 'Typed everything, end to end', level: 90, mark: 'TS', tint: '#3178c6' },
  { name: 'Node.js & Fastify', note: 'APIs, jobs and real-time', level: 80, mark: 'No', tint: '#5fa04e' },
  { name: 'Flutter', note: 'Local-first mobile apps', level: 70, mark: 'Fl', tint: '#42a5f5' },
  { name: 'Tailwind CSS', note: 'Design systems at speed', level: 92, mark: 'Tw', tint: '#38bdf8' },
]

export const impact = [
  { value: 10, suffix: 'k+', label: 'Monthly users on StoryBee' },
  { value: 30, suffix: '%', label: 'Core Web Vitals improvement' },
]
