export const profile = {
  name: 'Bright Yanchirah', title: 'Full-Stack Software Engineer',
  email: 'nanabryte.nb@gmail.com', github: 'https://github.com/NanaBright',
  linkedin: 'https://www.linkedin.com/in/bright-yanchirah-88a54b123/',
  cv: '/Bright_Yanchirah_Software_Engineer_CV.pdf', site: 'https://www.brightyanchirah.dev',
  location: 'Accra, Ghana (GMT)',
}

// A sequence diagram: each step goes from one lane to another, or stays in one lane.
export type FlowStep = { from: number; to: number; label: string; title: string; note: string }
export type Flow = { title: string; intro: string; lanes: string[]; steps: FlowStep[] }

export type Decision = { title: string; choice: string; cost: string }

export type Project = {
  slug: string; name: string; summary: string; role: string; status: string;
  stack: string[]; url?: string; image?: string; imageAlt?: string;
  context: string; work: string[]; outcome: string;
  flow?: Flow; decisions?: Decision[]; code?: { caption: string; source: string };
}

const scanFlow: Flow = {
  title: 'How a phone becomes the till’s barcode scanner',
  intro: 'A USB scanner costs money a small shop may not have, but the cashier already has a phone. The hard part is letting that phone in without opening the till to the whole Wi-Fi network.',
  lanes: ['Till screen', 'Laravel app', 'HTTPS bridge', 'Phone'],
  steps: [
    { from: 0, to: 1, label: 'pair', title: 'The cashier asks to pair a phone', note: 'Laravel creates a random 64-character token that lasts one working day. Only its SHA-256 hash is stored, and pairing again ends the previous link.' },
    { from: 0, to: 3, label: 'QR code with the link', title: 'The phone opens the link', note: 'The token travels in a QR code on the till screen. There is no app to install and no password to type.' },
    { from: 3, to: 2, label: 'barcode', title: 'The phone sends a barcode', note: 'Phone browsers only allow the camera on secure pages, so the till runs its own small HTTPS server with a certificate made once per install.' },
    { from: 2, to: 1, label: 'scanner routes only', title: 'The bridge checks the path', note: 'The bridge forwards the scanner pages and nothing else. Any other path gets a 404 and oversized bodies are refused. The app itself listens only on 127.0.0.1.' },
    { from: 1, to: 1, label: 'store scan', title: 'The scan is saved first', note: 'Each scan is written to the database before the till sees it. If the till page is reloading, the scan waits.' },
    { from: 0, to: 1, label: 'poll every second', title: 'The till collects new scans', note: 'Polling is enough for one till and one phone, and it needs no extra service on a shop computer that may have no internet.' },
    { from: 1, to: 0, label: 'new barcodes', title: 'The item lands in the cart', note: 'Scans arrive oldest first and go through the same code path as a USB scanner, including the stock check.' },
  ],
}

const searchFlow: Flow = {
  title: 'What happens when someone searches “open now, near me”',
  intro: 'Opening hours, distance, and category all have to apply before the results are cut into pages. Otherwise page one comes back half empty and the total is wrong.',
  lanes: ['Browser', 'API route', 'PostgreSQL'],
  steps: [
    { from: 0, to: 1, label: 'GET filters + location', title: 'Filters are parsed, not trusted', note: 'A Zod schema checks every parameter. A latitude without a longitude, or an impossible map area, gets a 400 instead of a guess.' },
    { from: 1, to: 1, label: 'compose query', title: 'One set of conditions, two queries', note: 'The filters become parameterised SQL fragments shared by the count query and the page query, so the two can’t drift apart.' },
    { from: 1, to: 2, label: 'count + page', title: 'Both run on the same snapshot', note: 'The two queries run in one repeatable-read transaction. A listing approved halfway through can’t make the total disagree with the list.' },
    { from: 2, to: 2, label: 'filter, then limit', title: 'The database does the filtering', note: 'Distance and opening hours are evaluated in SQL before LIMIT. Overnight hours are handled too: at 1 a.m. the query also checks whether yesterday’s hours run past midnight.' },
    { from: 2, to: 1, label: 'ids, distance, rating', title: 'Only approved listings come back', note: 'Approval is the first condition in every public search, so a pending listing can’t leak through a filter combination.' },
    { from: 1, to: 0, label: 'page + total', title: 'The page and total agree', note: 'Tests cover the cases that usually break: radius against real distance, open now across pages, and hours that cross midnight.' },
  ],
}

// Projects with their own write-up page, in the order they appear on the homepage.
export const projects: Project[] = [
  {
    slug: 'flowstock', name: 'FlowStock Pro',
    summary: 'Point of sale, stock, and tax for small shops in Ghana. It runs on the shop’s own computer and works without internet.',
    role: 'Sole developer', status: 'Desktop and web editions, preparing for release',
    stack: ['Laravel', 'PHP', 'Electron', 'SQLite', 'MySQL', 'Alpine.js'],
    image: '/projects/flowstock-pos.jpg', imageAlt: 'FlowStock Pro till screen with a demo shop’s products and cart',
    context: 'I built the first FlowStock while running retail operations at Yanestee Ventures. Stock, sales, and payments had to reconcile every day, often with unreliable internet. FlowStock Pro turns what I learned there into a product other shops can install.',
    flow: scanFlow,
    decisions: [
      { title: 'One ledger for every sale', choice: 'Sales are recorded two ways: at the till, and by hand afterwards. Every report now reads both through a single query, so the dashboard, the daily summary, and the VAT return can’t disagree.', cost: 'Reports read a union instead of one indexed table. At the size of a shop, that is a good trade.' },
      { title: 'The server sets the price', choice: 'The till sends a price with each item, but for staff accounts the server ignores it and uses the shelf price. Only an admin can discount.', cost: 'A genuine discount needs an admin at the till.' },
      { title: 'Ship the whole server', choice: 'The desktop app bundles PHP and starts Laravel on the shop’s computer, with SQLite in the user’s data folder. The web and desktop editions share one codebase, and updates never touch shop data.', cost: 'A bigger installer, and queries that must work on both SQLite and MySQL.' },
    ],
    work: [
      'Till with barcode scanning, cash, Mobile Money, and credit sales with customer limits, and 80mm thermal receipts.',
      'VAT, NHIL, GETFund, and PAYE calculations, with printable returns.',
      'Stock history, low-stock alerts, expenses, suppliers, payroll, and an audit log.',
      'A sale, its stock movement, its tax record, and the customer’s debt are saved in one database transaction.',
      '129 automated tests, including one that opens every page as both admin and staff.',
    ],
    outcome: 'The desktop and web editions are built and I’m preparing the release. An earlier rewrite, FlowStock V2, explored the same problem with Next.js.',
  },
  {
    slug: 'slatetrends', name: 'Slatetrends',
    summary: 'Business directory for Ghana. Search by place and opening hours, then call, get directions, or request a quote without an account.',
    role: 'Sole developer', status: 'Live, in active development',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Leaflet', 'Cloudinary'],
    url: 'https://slatetrends.com', image: '/projects/slatetrends.jpg', imageAlt: 'Slatetrends homepage with business search',
    context: 'A directory is only useful if results are relevant and the information is trustworthy. Visitors need to search by place and category, owners need to manage their listings, and admins need to review claims and reports.',
    flow: searchFlow,
    decisions: [
      { title: 'Filter before you paginate', choice: 'Opening hours and distance are worked out in SQL, not in JavaScript after the page has loaded. Every page is full and the total is right.', cost: 'The opening-hours condition is harder to read than a loop, so it is covered by tests.' },
      { title: 'Ownership is proved, not assumed', choice: 'Most listings start as imports. An owner claims one, an admin approves it, and a signed link that expires after 14 days hands it over to their account.', cost: 'A person reviews every claim, which is slower than self-service.' },
      { title: 'Count visits, not people', choice: 'Page visits and button taps are counted anonymously, and bot traffic is flagged so owners see honest numbers.', cost: 'No cross-visit tracking, so some marketing questions can’t be answered.' },
    ],
    work: [
      'Search and map views with category, radius, and opening-hours filters.',
      'Owner dashboards, ownership claims, quote requests, and monthly performance emails.',
      'Admin review for listings, claims, and reports, with a record of who resolved each one.',
      '53 automated tests covering search, authorization, uploads, and privacy.',
    ],
    outcome: 'Live at slatetrends.com. Current work is on listing quality and owner workflows.',
  },
  {
    slug: 'ludwig', name: 'Ludwig',
    summary: 'Open-source Python framework for small web APIs, IoT projects, and AI assistants. The core has no dependencies.',
    role: 'Author', status: 'v0.1.0 released, 2.0 in progress',
    stack: ['Python', 'SQLite', 'Raspberry Pi', 'GitHub Actions'], url: 'https://github.com/ludwig-framework/ludwig',
    context: 'Beginners who want to put a sensor reading on a web page often have to learn three libraries first. Ludwig is my attempt at one small, readable toolkit for that kind of project.',
    code: {
      caption: 'A complete Ludwig API',
      source: `from ludwig import App

app = App()

@app.get("/hello/:name")
def hello(req):
    return {"message": f"Hello, {req.params['name']}!"}

app.run()`,
    },
    decisions: [
      { title: 'Standard library only', choice: 'The router, the HTTP server, and the SQLite models are built on what ships with Python. AI, vision, and Raspberry Pi support are optional extras.', cost: 'The built-in server handles one request at a time. It suits small devices and learning, not heavy traffic.' },
      { title: 'Hardware that isn’t there yet', choice: 'Pins fall back to simulation when no board is attached, so a robot program can be written and tested on a laptop.', cost: 'Simulation can’t reproduce timing or wiring faults.' },
    ],
    work: [
      'Routing, request handling, auto-reload, and a small query builder and model layer.',
      'Modules for sensors, motors, cameras, and alarms, and for voice and vision.',
      'A command-line tool and a set of templates, from a to-do API to a robot car.',
    ],
    outcome: 'On GitHub with tests and CI. Its sister project, Conductor, applies the same approach to AI agents.',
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
]

export const featured = projects.filter(p => p.slug !== 'mhub')

// Smaller entries under the featured projects on the homepage.
export const more = [
  { name: 'TaxFlow Ghana', url: 'https://tax-api-dashboard.vercel.app', text: 'REST API and dashboard for Ghanaian business taxes: VAT, PAYE, NHIL, and GETFund.', stack: 'Express, Next.js, SQLite' },
  { name: 'PrivyVPN', text: 'Personal SOCKS5 proxy over TLS 1.3, with a Python command-line manager.', stack: 'Rust (Tokio), Python' },
  { name: 'Conductor', url: 'https://github.com/ludwig-framework/conductor', text: 'Open-source Python library for AI agents: tools, memory, and multi-step workflows across model providers.', stack: 'Python' },
  { name: 'Ghana API Hub', text: 'Gateway for local data such as fuel prices, Mobile Money validation, and exchange rates, with rate limiting and caching.', stack: 'Flask, Redis, Next.js' },
  { name: 'Laravel auth starter kits', url: 'https://github.com/NanaBright/laravel-auth-starter-kits', text: 'Ready-to-clone Laravel projects for phone, email, one-time code, social, and two-factor sign-in.', stack: 'Laravel, Vue' },
  { name: 'Chekbuk / XCRO.io', url: 'https://chekbuk.com', text: 'Escrow platform. I contributed frontend work at Afria Technologies.', stack: 'TypeScript, Vue' },
]

export type Role = { company: string; role: string; period: string; location: string; points: string[] }
export const experience: Role[] = [
  {
    company: 'Kwarleyz Group', role: 'Full-Stack Developer & IT Operations', period: '2025 – now', location: 'Accra',
    points: [
      'Sole developer of a cross-platform Flutter app, with push notifications, separate staging and production builds, and automated tests.',
      'Main developer of the API behind the group’s internal admin platform (Express, Prisma, PostgreSQL), covering roles, notifications, and activity logs.',
      'Built most of an operations dashboard with Next.js, TypeScript, and PostgreSQL.',
      'Build GraphQL and REST APIs with NestJS, used across several business units.',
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
  { label: 'Languages', items: 'TypeScript, JavaScript, PHP, Python, Dart, SQL, Rust, C#' },
  { label: 'Backend', items: 'Node.js, NestJS, Express, Laravel, Flask, REST, GraphQL, WebSockets' },
  { label: 'Data', items: 'PostgreSQL, MySQL, MongoDB, Redis, SQLite, Prisma' },
  { label: 'Frontend', items: 'React, Next.js, Vue, Flutter, React Native / Expo' },
  { label: 'Infra', items: 'Docker, GitHub Actions, Linux, Nginx, AWS, DigitalOcean, Vercel' },
  { label: 'Integrations', items: 'Stripe, Paystack, Flutterwave, Mobile Money APIs, JWT, OAuth 2.0' },
]
