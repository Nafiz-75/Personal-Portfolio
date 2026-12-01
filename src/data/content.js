/* All copy and links come from Nafiz_Imtiaz_Projects.md and the résumé. */

export const profile = {
  name: 'Nafiz Imtiaz',
  fullName: 'MD. Nafiz Imtiaz',
  role: 'UI/UX Designer',
  location: 'Gazipur, Dhaka, Bangladesh',
  email: 'nafiz5627@gmail.com',
  behance: 'https://www.behance.net/mdnafizimtiaz2',
  github: 'https://github.com/Nafiz-75',
  resume: import.meta.env.BASE_URL + 'Nafiz-Imtiaz-Resume.pdf',
  intro: 'I design intuitive, human-centered digital experiences for a smarter, more connected world.',
  summary:
    'Research-driven UI/UX designer with almost two years of freelance and full-time experience. Today I design the complete hotel booking ecosystem of an OTA startup — booking engine, admin dashboards and mobile app — from research and flows to developer-ready Figma. I specialise in travel, e-commerce and booking: turning business goals and real behaviour into low-friction journeys from search to confirmation.'
};

export const nav = [
  { id: 'works', label: 'Works' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
];

/* ---------------- Professional work — Obaknil OTA ---------------- */
export const professional = [
  {
    id: 'booking-engine',
    title: 'Booking Engine',
    status: 'Live',
    tools: ['Figma', 'UI/UX'],
    summary: 'Customer-facing hotel booking flow: search, room selection and checkout.',
    point: 'Designed the full journey from search to payment, focused on reducing drop-off.',
    links: [{ label: 'Visit live site', href: 'https://obaknil.com/' }],
    visual: 'booking'
  },
  {
    id: 'super-admin',
    title: 'Super Admin Dashboard',
    tools: ['Figma', 'UI/UX'],
    summary: 'Platform control panel for hotels, users, pricing, promotions and operations.',
    point: 'Designed data-dense screens with clear hierarchy and role-based navigation.',
    links: [
      {
        label: 'View in Figma',
        href: 'https://www.figma.com/design/gJL7r5wJzkO6uTentPakwG/Super-Admin-Dashboard?node-id=0-1&t=G1JEb4X2Vm9qOeIb-1'
      }
    ],
    visual: 'super'
  },
  {
    id: 'hotelier-admin',
    title: 'Hotelier Admin Dashboard',
    tools: ['Figma', 'UI/UX'],
    summary: 'Property-level dashboard for room availability, rates and bookings.',
    point: 'Designed fast, low-friction screens for daily hotelier tasks.',
    links: [
      {
        label: 'View in Figma',
        href: 'https://www.figma.com/design/fpJbJJ0WgL1G6fRj19glit/%E0%A6%85%E0%A6%AC%E0%A6%BE%E0%A6%95-%E0%A6%A8%E0%A7%80%E0%A6%B2?node-id=249-8123&t=AirzH3Pl3ub2zkEy-1'
      }
    ],
    visual: 'hotelier'
  },
  {
    id: 'mobile-app',
    title: 'Mobile Application',
    status: 'Live',
    tools: ['Figma', 'UI/UX'],
    summary: 'Companion mobile app mirroring the web booking experience.',
    point: 'Designed search, booking and account flows adapted to mobile.',
    links: [{ label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.obaknil.app' }],
    visual: 'mobile',
    images: [import.meta.env.BASE_URL + 'images/obaknil-splash.webp', import.meta.env.BASE_URL + 'images/obaknil-app.webp']
  }
];

/* ---------------- Independent projects (3D works gallery) ---------------- */
export const works = [
  {
    id: 'walton',
    title: 'Walton Plaza',
    kicker: 'E-commerce Website Redesign',
    status: 'Live',
    tools: ['Figma', 'React', 'UI/UX'],
    summary: 'Concept redesign for clearer product discovery and purchase.',
    point: 'Delivered high-fidelity Figma designs and a live demo deployed on Vercel.',
    image: import.meta.env.BASE_URL + 'images/walton.webp',
    imageSm: import.meta.env.BASE_URL + 'images/walton-sm.webp',
    tint: '#1f5fb0',
    links: [
      { label: 'Live', href: 'https://walton-plaza-sigma.vercel.app/' },
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/jnlRHNO8vEhxesbyBtFP4d/Walton-Plaza-%7C-E-commerce-Website-Redesign?node-id=1-65&t=Zwc5YtWQfunLCLzG-1'
      }
    ]
  },
  {
    id: 'dominos',
    title: "Domino's Bangladesh",
    kicker: 'Online Ordering Redesign',
    status: 'Live',
    tools: ['Figma', 'React', 'UI/UX'],
    summary: 'Responsive redesign for faster, clearer online ordering.',
    point: 'Designed the menu-to-tracking flow; built a live demo with React, Vite and Tailwind CSS.',
    image: import.meta.env.BASE_URL + 'images/dominos-live.webp',
    imageSm: import.meta.env.BASE_URL + 'images/dominos-live-sm.webp',
    tint: '#0b5cad',
    links: [
      { label: 'Live', href: 'https://dominos-pizza-website-redesign.vercel.app/' },
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/ZNidQ1mzt7OPnoZhzWEYOv/Domino%E2%80%99s-Bangladesh-%7C-Conceptual-Redesign?node-id=2-125&t=zVmogwKo3b9xQp2H-1'
      }
    ]
  },
  {
    id: 'minister',
    title: 'MINISTER',
    kicker: 'Home Appliance Shopping Experience',
    status: 'Live',
    tools: ['Figma', 'UI/UX'],
    summary: 'Concept redesign of online home appliance discovery and purchase.',
    point: 'Designed discovery, category and product screens with scannable specs and prices.',
    image: import.meta.env.BASE_URL + 'images/minister.webp',
    imageSm: import.meta.env.BASE_URL + 'images/minister-sm.webp',
    tint: '#1d7a46',
    links: [
      { label: 'Live', href: 'https://minister-home-appliance-shopping-ex.vercel.app/' },
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/N4hNRjiuA29OcyUtoUoMWx/MINISTER-%E2%80%94-Reimagining-the-Digital-Home-Appliance-Shopping-Experience?node-id=1-7&t=OpxJbcyYf5ltbqOy-1'
      }
    ]
  },
  {
    id: 'bombay',
    title: 'Bombay Sweets',
    kicker: 'Website Redesign Concept',
    status: 'Live',
    tools: ['Figma', 'UI/UX'],
    summary: "Concept redesign of a traditional sweets brand's website.",
    point: 'Designed clear categories and a simple path from browsing to order.',
    image: import.meta.env.BASE_URL + 'images/bombay.webp',
    imageSm: import.meta.env.BASE_URL + 'images/bombay-sm.webp',
    tint: '#b3261e',
    links: [
      { label: 'Live', href: 'https://bombay-sweets-three.vercel.app' },
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/beiFmN5KFwuPutRd5HcrK2/Bombay-Sweets---Website-Redesign-Concept?node-id=14-429&t=fjCvpqIjHPKDzUXa-1'
      }
    ]
  },
  {
    id: 'courier',
    title: 'Courier',
    kicker: 'Logistics & Delivery Website',
    tools: ['Figma', 'UI/UX'],
    summary: 'Responsive website for a courier and parcel delivery service.',
    point: 'Designed landing, services, tracking and contact pages.',
    image: import.meta.env.BASE_URL + 'images/courier.webp',
    imageSm: import.meta.env.BASE_URL + 'images/courier-sm.webp',
    tint: '#ef7d1a',
    links: [
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/gQGq918Dj4P247pSUlU3LZ/Courier-Website-Design?node-id=0-1&t=XDN5Hsq1SqyHPPFX-1'
      }
    ]
  },
  {
    id: 'rithos',
    title: 'RITHOS',
    kicker: 'AI-Powered Wellness Platform',
    tools: ['Figma', 'UI/UX'],
    summary: 'Mobile app for AI-powered mood tracking and mental wellness.',
    point: 'Designed onboarding to premium flows with a scalable component library.',
    image: import.meta.env.BASE_URL + 'images/rithos.webp',
    imageSm: import.meta.env.BASE_URL + 'images/rithos-sm.webp',
    tint: '#1aa39a',
    links: [{ label: 'Figma', href: 'https://www.figma.com/design/bITsq4ke22CeKo6vpQV2rJ/RITHOS' }]
  },
  {
    id: 'aurum',
    title: 'AURUM STAYS',
    kicker: 'Luxury Hotel Booking App',
    tools: ['Figma', 'UI/UX'],
    summary: 'Premium accommodation booking app with a high-end visual identity.',
    point: 'Designed search, room detail, filtering and booking confirmation screens.',
    image: import.meta.env.BASE_URL + 'images/aurum.webp',
    imageSm: import.meta.env.BASE_URL + 'images/aurum-sm.webp',
    tint: '#b8954a',
    links: [{ label: 'Figma', href: 'https://www.figma.com/design/jWjGBdXpdPanlW2mmAd2Ei/AURUM-STAYS' }]
  },
  {
    id: 'ecostay',
    title: 'EcoStay',
    kicker: 'Sustainable Lifestyle App',
    tools: ['Figma', 'UI/UX'],
    summary: 'Platform for sustainable product discovery and impact tracking.',
    point: 'Designed an accessible, nature-inspired UI for browsing and impact tracking.',
    image: import.meta.env.BASE_URL + 'images/ecostay.webp',
    imageSm: import.meta.env.BASE_URL + 'images/ecostay-sm.webp',
    tint: '#4c7a3a',
    links: [{ label: 'Figma', href: 'https://www.figma.com/design/f79X8TvGXpX0zqYyRMg7tB/EcoStsy' }]
  }
];

/* ---------------- UX case studies ---------------- */
export const caseStudies = [
  {
    id: 'dominos-case',
    title: "Domino's Bangladesh",
    subtitle: 'Online Ordering Experience Redesign',
    date: 'November 2026',
    status: 'Live',
    summary: 'Research-driven redesign of the online ordering journey across desktop and mobile.',
    point: 'Designed 57 screens and a design system; cut prototype first-visit requests from 85 to 19.',
    role: 'UX Researcher · Product Designer · UI Designer · Front-end Developer',
    methods: ['Heuristic evaluation', 'Journey walkthroughs', 'Usability analysis', 'Performance benchmarking'],
    metrics: [
      { value: 57, label: 'Screens designed' },
      { value: 80, label: 'Figma variables' },
      { from: 85, value: 19, label: 'First-visit requests' },
      { from: 6.8, value: 1.3, suffix: ' MB', decimals: 1, label: 'Data transferred' }
    ],
    tools: ['Figma', 'React 19', 'Vite', 'Tailwind CSS 4', 'Motion'],
    image: import.meta.env.BASE_URL + 'images/dominos-case.webp',
    imageSm: import.meta.env.BASE_URL + 'images/dominos-case-sm.webp',
    links: [
      { label: 'Behance', href: 'https://www.behance.net/gallery/259061887/Ordering-Pizza-in-Dhaka-Without-the-Friction' },
      { label: 'Live', href: 'https://dominos-pizza-website-redesign.vercel.app/' },
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/ZNidQ1mzt7OPnoZhzWEYOv/Domino%E2%80%99s-Bangladesh-%7C-Conceptual-Redesign?node-id=2-125&t=zVmogwKo3b9xQp2H-1'
      }
    ]
  },
  {
    id: 'epassport',
    title: 'Bangladesh e-Passport',
    subtitle: 'UX Audit & Redesign',
    summary: 'UX audit and mobile-first concept redesign of a government passport portal.',
    point: 'Audited 30 screens, documented 24 issues and designed 6 concept screens.',
    metrics: [
      { value: 30, label: 'Screens audited' },
      { value: 24, label: 'Issues documented' },
      { value: 6, label: 'Concept screens' }
    ],
    image: import.meta.env.BASE_URL + 'images/epassport.webp',
    imageSm: import.meta.env.BASE_URL + 'images/epassport-sm.webp',
    links: [{ label: 'Behance', href: 'https://www.behance.net/gallery/258922125/Bangladesh-e-Passport-UX-Audit-Redesign' }]
  },
  {
    id: 'homeward',
    title: 'Homeward',
    subtitle: 'Post-Discharge Recovery',
    summary: 'Concept helping older adults and caregivers manage recovery at home.',
    point: 'Built a risk framework from WHO, AHRQ and WCAG 2.2 guidance; designed patient and caregiver views.',
    metrics: [
      { value: 3, label: 'Evidence sources' },
      { value: 2, label: 'Role-based views' },
      { text: 'AA', label: 'WCAG 2.2 target' }
    ],
    image: import.meta.env.BASE_URL + 'images/homeward.webp',
    imageSm: import.meta.env.BASE_URL + 'images/homeward-sm.webp',
    links: [{ label: 'Behance', href: 'https://www.behance.net/gallery/257639369/Homeward-Post-Discharge-Recovery-UX-Case-Study' }]
  },
  {
    id: 'gozayaan',
    title: 'Booking with Confidence',
    subtitle: 'GoZayaan Hotel Booking',
    summary: 'Research-led redesign of an online hotel booking experience focused on user trust.',
    point: 'Analysed pain points and redesigned key screens to reduce booking friction.',
    metrics: [
      { text: 'Trust', label: 'Design goal' },
      { text: 'E2E', label: 'Search → confirm' }
    ],
    image: import.meta.env.BASE_URL + 'images/gozayaan.webp',
    imageSm: import.meta.env.BASE_URL + 'images/gozayaan-sm.webp',
    links: [{ label: 'Behance', href: 'https://www.behance.net/gallery/256921951/GoZayaan-Hotel-Booking-UX-Case-Study-Redesign' }]
  }
];

/* ---------------- Experience & education (résumé) ---------------- */
export const experience = [
  {
    when: 'Apr 2026 — Present',
    role: 'UI/UX Designer',
    org: 'Obaknil — OTA Startup, Travel Technology',
    points: [
      'Design end-to-end UI/UX for a complete hotel booking ecosystem — booking engine, admin and super-admin dashboards and mobile app.',
      'Designed the booking engine from the ground up with a focus on usability, accessibility and conversion.',
      'Run user research and behaviour analysis to find friction before high-fidelity design; partner with product and engineering on handoff.'
    ]
  },
  {
    when: 'Dec 2024 — Mar 2026',
    role: 'Freelance UI/UX Designer',
    org: 'Local clients — Bangladesh',
    points: [
      'Took websites and app interfaces from requirements and wireframes to high-fidelity Figma designs.',
      'Worked directly with clients to present design decisions and iterate through feedback.',
      'Delivered organised Figma files and handoff for smooth implementation.'
    ]
  },
  {
    when: '2023 · 3 months',
    role: 'IT Support & Systems Assistance',
    org: 'Daffodil International University',
    points: ['Supported university users with software, connectivity and authentication issues; documented every resolution.']
  },
  {
    when: 'Graduated 2024',
    role: 'BSc in Computer Science & Engineering',
    org: 'Daffodil International University',
    points: ['Focus on Human-Computer Interaction, Web Technologies, Data Analysis and Machine Learning.']
  }
];

export const competencies = [
  'UX Research & User Flows',
  'UX Strategy',
  'Wireframing',
  'High-Fidelity UI',
  'Interactive Prototyping',
  'Design Systems',
  'Information Architecture',
  'Usability Evaluation',
  'Conversion-Focused UX',
  'Mobile-First Design',
  'Accessibility',
  'Developer Handoff'
];

export const toolkit = ['Figma', 'FigJam', 'Auto Layout', 'Variables', 'Prototyping', 'HTML · CSS · JS', 'React', 'Git'];

export const stats = [
  { value: 2, suffix: '', label: 'Years designing', note: 'Freelance + full-time' },
  { value: 16, suffix: '', label: 'Shipped projects', note: 'Professional · case studies · concepts' },
  { value: 4, suffix: '', label: 'Live OTA products', note: 'Engine, 2 dashboards, app' },
  { value: 77, suffix: '%', label: 'Fewer requests', note: "Domino's prototype, 85 → 19" }
];
