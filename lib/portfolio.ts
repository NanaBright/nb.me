export const profile = {
  name: 'Bright Yanchirah', title: 'Full-Stack Software Engineer',
  email: 'nanabryte.nb@gmail.com', github: 'https://github.com/NanaBright',
  linkedin: 'https://www.linkedin.com/in/bright-yanchirah-88a54b123/',
  cv: '/Bright_Yanchirah_Software_Engineer_CV.pdf', site: 'https://nb-me.vercel.app',
  location: 'Accra, Ghana (GMT)',
}

export type Project = {
  slug: string; name: string; summary: string; role: string; status: string;
  stack: string[]; url: string; image?: string; imageAlt?: string;
  context: string; work: string[]; outcome: string;
}

// Projects with their own write-up page.
export const projects: Project[] = [
  {
    slug: 'slatetrends', name: 'Slatetrends',
    summary: 'Business directory for Ghana: search, maps, verified listings, and an owner dashboard.',
    role: 'Full-stack development', status: 'Live, in active development',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Leaflet', 'Cloudinary'],
    url: 'https://slatetrends.com', image: '/projects/slatetrends.jpg', imageAlt: 'Slatetrends homepage with business search',
    context: 'A directory is only useful if results are relevant and the information is trustworthy. Visitors need to search by place and category; owners need to manage their listings; admins need to review claims and reports.',
    work: [
      'Search and map views with category, location radius, and opening-hours filters, backed by PostgreSQL full-text search.',
      'Owner dashboards, business ownership claims, admin review, listing reports, and image management.',
      'Role-based authorization so ownership, verification, and publishing are handled by the right accounts.',
      'Regression tests for API authorization and search: publication status, geographic filtering, opening hours, pagination.',
    ],
    outcome: 'Live at slatetrends.com. Current work is on listing quality and owner workflows.',
  },
  {
    slug: 'flowstock', name: 'FlowStock',
    summary: 'Inventory and point-of-sale system for retail, with an offline desktop edition (FlowStock Pro).',
    role: 'Full-stack development', status: 'Deployed and used by businesses',
    stack: ['Laravel', 'PHP', 'MySQL', 'Livewire', 'Electron', 'Docker'],
    url: 'https://flowstock.lippty.com',
    context: 'I built FlowStock while running retail operations at Yanestee Ventures. Stock, sales, and payments had to reconcile every day, often with unreliable internet.',
    work: [
      'Inventory, POS, Mobile Money payments, reporting, multi-location stock, audit trails, and low-stock alerts.',
      'FlowStock Pro: an Electron desktop app that works offline, with barcode scanning, thermal receipts, and JWT-secured REST APIs.',
      'GRA tax calculations built into sales.',
      'GitHub Actions and Docker for builds and deployment across web and desktop.',
    ],
    outcome: 'Deployed and in daily use. A Next.js rewrite (FlowStock V2) adds a real-time dashboard over WebSockets.',
  },
  {
    slug: 'mhub', name: 'M-HUB Technology',
    summary: 'Company website for M-HUB’s software services and tech academy.',
    role: 'Website development', status: 'Live',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    url: 'https://m-hubtechnology.com/', image: '/projects/mhub.jpg', imageAlt: 'M-HUB Technology homepage',
    context: 'M-HUB offers software services and runs an academy. The site needed to explain both clearly and route people to the right contact.',
    work: [
      'Built the public site: services, academy programmes, and contact flows.',
      'Responsive layout, deployed on Vercel.',
    ],
    outcome: 'Live at m-hubtechnology.com.',
  },
  {
    slug: 'ludwig', name: 'Ludwig',
    summary: 'Open-source Python framework for web, desktop, and IoT projects, with a CLI, ORM, and auth.',
    role: 'Author', status: 'v0.1.0 released',
    stack: ['Python', 'CLI', 'ORM'], url: 'https://github.com/NanaBright/ludwig',
    context: 'An experiment in sharing one toolkit across very different kinds of applications without external runtime dependencies.',
    work: [
      'Command-line tooling for scaffolding and running projects.',
      'A small built-in ORM and authentication module.',
      'Templates for web, desktop GUI, and IoT firmware projects.',
    ],
    outcome: 'v0.1.0 is on GitHub.',
  },
]

// Shown on the homepage. `page` links to a write-up; otherwise `url` is the live site.
export const selected = [
  { name: 'Slatetrends', page: '/projects/slatetrends', url: 'https://slatetrends.com', text: 'Business directory for Ghana with geospatial search, verified listings, and owner dashboards.', stack: 'Next.js, PostgreSQL, Prisma' },
  { name: 'FlowStock', page: '/projects/flowstock', url: 'https://flowstock.lippty.com', text: 'Inventory and POS for retail, with Mobile Money payments and an offline Electron edition.', stack: 'Laravel, MySQL, Electron' },
  { name: 'TaxFlow Ghana', url: 'https://tax-api-dashboard.vercel.app', text: 'REST API and dashboard for Ghanaian business taxes (VAT, PAYE, NHIL, GETFund).', stack: 'Express, PostgreSQL, JWT' },
  { name: 'Ghana API Hub', text: 'API gateway for local data (fuel prices, MoMo validation, exchange rates) with rate limiting and Redis caching.', stack: 'Flask, Redis, Next.js' },
  { name: 'Chekbuk / XCRO.io', url: 'https://chekbuk.com', text: 'Escrow and risk-mitigation platform using smart contracts. Frontend and contract integration at Afria.', stack: 'React, Web3, Node.js' },
  { name: 'PrivyVPN', text: 'Personal VPN and SOCKS5 proxy with TLS 1.3, plus a Python management CLI.', stack: 'Rust (Tokio), Python' },
  { name: 'Ludwig', page: '/projects/ludwig', url: 'https://github.com/NanaBright/ludwig', text: 'Open-source Python framework for web, desktop, and IoT, with a CLI, ORM, and auth.', stack: 'Python' },
]

export type Role = { company: string; role: string; period: string; location: string; points: string[] }
export const experience: Role[] = [
  {
    company: 'Kwarleyz Group', role: 'Full-Stack Developer & IT Operations', period: '2025 – now', location: 'Accra',
    points: [
      'Build internal applications and GraphQL/REST APIs (NestJS, React, TypeScript) used across several business units.',
      'Run deployments and infrastructure with Docker and CI/CD.',
      'Integrated Stripe payments with role-based access and audit logging.',
    ],
  },
  {
    company: 'Afria Technologies', role: 'Full-Stack Developer', period: '2023 – now', location: 'Remote',
    points: [
      'React and TypeScript applications for business and government clients; backend services in Node.js and Laravel.',
      'Worked on Chekbuk / XCRO.io, an escrow platform with smart contract integration.',
      'Added Jest and React Testing Library coverage to reduce regressions.',
    ],
  },
  {
    company: 'M-HUB Technology', role: 'Software Engineer (CTO 2017–2022)', period: '2017 – now', location: 'Hybrid',
    points: [
      'Led engineering in the early stage: architecture, tooling, and team practices.',
      'Build client and internal products with Next.js, Node.js, Express, and PostgreSQL.',
    ],
  },
  {
    company: 'Yanestee Ventures', role: 'Operations Manager & Developer', period: '2020 – 2025', location: 'Berekum',
    points: [
      'Ran retail operations and built FlowStock to handle inventory, sales, and cash reconciliation.',
    ],
  },
]

export const skills = [
  { label: 'Languages', items: 'TypeScript, JavaScript, PHP, Python, SQL, Rust, C#' },
  { label: 'Backend', items: 'Node.js, NestJS, Express, Laravel, Flask, REST, GraphQL, WebSockets' },
  { label: 'Data', items: 'PostgreSQL, MySQL, MongoDB, Redis, SQLite, Prisma' },
  { label: 'Frontend', items: 'React, Next.js, Vue, React Native / Expo' },
  { label: 'Infra', items: 'Docker, GitHub Actions, Linux, Nginx, AWS, DigitalOcean, Vercel' },
  { label: 'Integrations', items: 'Stripe, Paystack, Flutterwave, Mobile Money APIs, JWT, OAuth 2.0' },
]
