export const identity = {
  name: 'Akhil BG',
  fullName: 'Akhil Bhadran G',
  role: 'Frontend Engineer & Product Builder',
  location: 'Trivandrum, India',
  availability: 'Open to Remote Opportunities',
  email: 'iamakhilbg@gmail.com',
  socials: {
    github: 'https://github.com/akhilbhadrangirija',
    linkedin: 'https://www.linkedin.com/in/akhil-b-g-598708189/',
  },
}

export type Project = {
  id: string
  title: string
  tag?: string
  description: string
  responsibilities?: string[]
  href: string
  stack: string[]
  image?: string
  featured?: boolean
  source?: string
}

export const featuredProjects: Project[] = [
  {
    id: 'foundersarehiring',
    title: 'FoundersAreHiring',
    tag: 'Product Hunt Launch',
    description:
      'A curated hiring platform connecting startup founders with talented candidates through a modern and intuitive experience.',
    responsibilities: [
      'Frontend architecture',
      'Responsive UI',
      'Performance optimization',
      'Component architecture',
      'Design implementation',
    ],
    href: 'https://foundersarehiring.com/',
    stack: ['Next.js', 'React', 'TypeScript'],
  },
  {
    id: 'storybee',
    title: 'StoryBee',
    tag: 'Product Hunt Launch',
    description:
      'An AI-powered storytelling platform that lets people create beautiful visual stories using artificial intelligence.',
    responsibilities: [
      'React architecture',
      'Next.js',
      'AI integration',
      'Tailwind UI',
      'Responsive design',
    ],
    href: 'https://storybee.app/',
    stack: ['Next.js', 'AI', 'Tailwind UI'],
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
    role: 'Frontend Developer',
    period: '2020 — Present',
    highlights: [
      'Built scalable React applications',
      'Led frontend architecture',
      'Improved Core Web Vitals',
      'Collaborated with product teams',
      'Built a travel itinerary platform',
    ],
  },
  {
    company: 'Freelance',
    role: 'Full Stack Web Developer',
    period: '2019 — Present',
    highlights: [
      'React websites and SEO',
      'Authentication flows',
      'Maps and payments integration',
      'Node backend integration',
    ],
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux'],
  },
  {
    title: 'Styling',
    skills: ['Tailwind', 'CSS', 'Bootstrap', 'Material UI'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Passport.js'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Vercel', 'REST APIs', 'Agile'],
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
