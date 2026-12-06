// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to personalize the entire portfolio.
//  Every section reads its content from here.
// ─────────────────────────────────────────────────────────────

export const personal = {
  name: 'Muhammad Adil',
  firstName: 'Adil',
  role: 'Senior Flutter Developer',
  /** Shown as the rotating line under the hero headline. */
  titles: ['Senior Flutter Developer', 'Full-Stack Developer', 'Software Engineer'],
  /** Typed under the headline (the headline already says Senior Flutter Developer). */
  typed: ['Full-Stack Developer', 'Software Engineer', 'Android & iOS Engineer', 'AI Integrations · LLM · RAG'],
  roleLine1: 'Senior Flutter',
  roleLine2: 'Developer',
  tagline: 'I build production-grade Android, iOS and web products — from Flutter apps to the Node.js, PostgreSQL and AI services behind them.',
  yearsOfExperience: '5+',
  location: 'Pakistan · Open to Gulf & Remote',
  email: 'muhammadadil102030@gmail.com',
  phone: '+92 303 9888185',
  whatsapp: 'https://wa.me/923039888185',
  linkedin: 'https://www.linkedin.com/in/muhammad-adil-flutter/',
  github: 'https://github.com/Muhammad-Adil005',
  portfolioUrl: 'https://muhammad-adil-portfolio.netlify.app/',
  resumeUrl: '/resume.pdf', // drop your resume file into /public as resume.pdf
  portrait: '/adil-portrait.webp', // background-removed hero cutout
  avatar: '/adil-avatar.webp', // square photo for the About / Footer
  availability: 'Available for work',
  responseTime: 'Replies within 24 hours',
  // Free access key from https://web3forms.com (enter your email, no signup/password
  // needed — they email you a key instantly). Powers the Contact form below; without
  // a real key here, submissions will fail.
  web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
};

export const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '25+', label: 'Apps Delivered' },
  { value: '15+', label: 'Happy Clients' },
  { value: '20+', label: 'Technologies Mastered' },
];

/** Scrolling tech strip under the hero. Names must match SkillIcon keys. */
export const marqueeTech = [
  'Flutter',
  'Dart',
  'Android',
  'iOS',
  'React JS',
  'Node.js',
  'PostgreSQL',
  'Firebase',
  'BLoC',
  'Riverpod',
  'Google Maps',
  'REST APIs',
  'LLM APIs',
  'Play Store Publishing',
  'App Store Publishing',
];

export const about = {
  summary: [
    `I'm a Senior Flutter Developer and full-stack software engineer with 5+ years of hands-on experience designing, building and shipping Android, iOS and web products for startups, agencies and enterprise clients across the Gulf region, Europe and North America.`,
    `My focus is simple: apps that feel fast, look beautiful, and scale without breaking. From architecting clean, testable codebases to publishing on the Play Store and App Store, I own the full delivery cycle — including the React dashboards, Node.js and PostgreSQL backends, and AI integrations that power it.`,
  ],
  highlights: [
    'Shipped 25+ production apps across e-commerce, fintech, health, and on-demand services',
    'Led Flutter teams and mentored junior developers on architecture and code quality',
    'Reduced app startup time and crash rates through profiling and performance tuning',
    'Built full-stack products end to end with Flutter, React, Node.js, PostgreSQL and Firebase',
  ],
  differentiators: [
    {
      title: 'Product mindset',
      text: 'I think beyond code — every screen I build is measured against user experience and business goals.',
    },
    {
      title: 'Clean Architecture, always',
      text: 'Scalable, testable, maintainable codebases that new developers can onboard into within days.',
    },
    {
      title: 'Full delivery ownership',
      text: 'From Figma to store release: CI/CD pipelines, store publishing, crash monitoring, and iteration.',
    },
  ],
  /** Bento tiles in the About section. */
  metrics: [
    { value: '99.7%', label: 'Crash-free sessions', note: 'Across shipped production apps' },
    { value: '3', label: 'Continents served', note: 'Gulf, Europe & North America' },
    { value: '20+', label: 'API integrations', note: 'Payments, maps, auth & realtime' },
  ],
};

export const skillGroups = [
  {
    title: 'Mobile Development',
    skills: [
      'Flutter',
      'Dart',
      'Android',
      'iOS',
      'BLoC',
      'Provider',
      'Riverpod',
      'GetX',
      'Clean Architecture',
      'Push Notifications',
      'Payment Gateways Integration',
      'Animation',
    ],
  },
  {
    title: 'Web & Full-Stack',
    skills: [
      'React JS',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Admin Panels & Dashboards',
      'Responsive Web Development',
    ],
  },
  {
    title: 'Data, Cloud & AI',
    skills: [
      'PostgreSQL',
      'Firebase',
      'MongoDB',
      'SQLite',
      'LLM APIs',
      'RAG',
      'AI Agents',
      'ML Kit',
      'Google Maps',
      'Third-Party Integrations',
    ],
  },
  {
    title: 'Delivery & Tools',
    skills: [
      'Git',
      'GitHub',
      'CI/CD',
      'Testing',
      'Jira',
      'Performance Optimization & Bug Fixing',
      'Play Store Publishing',
      'App Store Publishing',
    ],
  },
];

export const experience = [
  {
    role: 'Flutter Developer',
    company: 'Fexen Smart Solutions',
    period: 'Jun 2025 — Present',
    location: 'Islamabad',
    points: [
      'Designed, developed, and maintained cross-platform Android and iOS applications in Flutter within an agile product team.',
      'Implemented scalable state management using Bloc and GetX across production applications.',
      'Integrated REST APIs, authentication flows, payment systems, and real-time push notifications in collaboration with backend engineers.',
      'Contributed to blockchain-based product features, including crypto wallet connection (WalletConnect) integration.',
      'Translated UI/UX designs into responsive, pixel-accurate interfaces alongside the design team.',
      'Managed version control and automated workflows using Git and GitHub-based CI/CD.',
    ],
    tech: ['Flutter', 'Bloc', 'GetX', 'REST APIs', 'WalletConnect', 'CI/CD'],
  },
  {
    role: 'Mid-Level Flutter Developer',
    company: 'Soft Thrive',
    period: 'Sep 2024 — Jun 2025',
    location: 'Rawalpindi',
    points: [
      'Delivered multiple client mobile applications end to end, including Sareen (separate Driver and User apps) for a Saudi Arabian client.',
      'Integrated Salla APIs for e-commerce functionality and Tap Payment Gateway for secure in-app transactions.',
      'Managed complex third-party API integrations and backend communication, ensuring reliable data flow and smooth user experience.',
      'Collaborated in cross-functional teams to scope, build, and ship features on client deadlines.',
    ],
    tech: ['Flutter', 'Salla APIs', 'Tap Payments', 'REST APIs'],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Micro Merger (Pvt) Ltd',
    period: 'Apr 2024 — Sep 2024',
    location: 'Islamabad',
    points: [
      'Developed and supported large-scale government software projects, including healthcare tracking, data entry systems, and polio eradication program tools.',
      'Worked with QA teams on test cycles and defect resolution to maintain product quality across releases.',
      'Partnered with the requirements team to refine specifications and deliver solutions aligned with stakeholder needs.',
    ],
    tech: ['Flutter', 'Dart', 'REST APIs'],
  },
  {
    role: 'Junior Flutter Developer',
    company: 'Apimio',
    period: '',
    location: 'Islamabad',
    points: [
      'Built core features for Our Cart, a shopping and note-taking mobile application.',
      'Integrated Firebase services for real-time data management and cross-platform synchronization.',
      'Debugged and optimized application performance in collaboration with senior developers.',
    ],
    tech: ['Flutter', 'Firebase', 'Dart'],
  },
  {
    role: 'Senior Mobile Application Developer',
    company: 'Fiverr & Upwork',
    period: '',
    location: 'Remote · Freelance',
    points: [
      'Delivered end-to-end Flutter mobile apps for international clients sourced through Fiverr and Upwork.',
      'Managed the full freelance lifecycle: requirement gathering, scoping, development, and post-launch support.',
      'Maintained a strong client rating through clear communication and on-time delivery across multiple engagements.',
    ],
    tech: ['Flutter', 'Firebase', 'REST APIs'],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'Daxno Technologies (Pvt) Ltd',
    period: '',
    location: 'Rawalpindi',
    points: [
      'Contributed to 20+ client projects, implementing UI/UX components and responsive layouts in Flutter.',
      'Translated client requirements into functional application screens under senior developer review.',
    ],
    tech: ['Flutter', 'UI/UX', 'Responsive Design'],
  },
];

/**
 * Featured work. Every fact below comes from a public store listing, a public
 * GitHub README, or the owner's own brief — nothing is invented.
 *
 *  category  'personal' = my own product · 'client' = built for a client / employer
 *  links     only real, reachable destinations; leave a key out when there is none
 *  shots     real screenshots (store listings / repo) in /public/projects
 *  access    shown when there is no public link (private repo, client NDA …)
 */
export const projects = [
  {
    slug: 'route-companion',
    title: 'Route Companion',
    kicker: 'Fleet & Logistics Platform',
    category: 'client',
    client: 'Logistics company · Saudi Arabia',
    platforms: ['Android', 'iOS', 'Web'],
    summary:
      'A fleet and delivery-operations platform with live vehicle tracking, driver management and a supervisor dashboard — mobile and web, in English, Arabic and Urdu.',
    overview: [
      'Route Companion runs the day-to-day delivery operations of a Saudi Arabian logistics company. Drivers work from the mobile app while supervisors manage the fleet, orders and reporting from a web dashboard.',
      'I worked across the stack: the Flutter mobile app, the React dashboard, and the Node.js + PostgreSQL backend behind both, with Google Maps powering live tracking.',
    ],
    features: [
      'Live vehicle tracking on Google Maps',
      'Fleet and driver management',
      'Delivery order management',
      'Loading and unloading operations',
      'Proof of delivery',
      'Supervisor dashboard',
      'Analytics and reporting',
      'Reimbursement management',
      'English, Arabic (RTL) and Urdu',
    ],
    tech: ['Flutter', 'React', 'Node.js', 'PostgreSQL', 'Google Maps API'],
    accent: '#3B82F6',
    accent2: '#22D3EE',
    monogram: 'RC',
    links: {},
    access: 'Private client project — source and builds under NDA',
  },
  {
    slug: 'gradify',
    title: 'Gradify',
    kicker: 'GPA & CGPA Calculator · Academic Planner',
    category: 'personal',
    platforms: ['Android'],
    summary:
      'A GPA and CGPA calculator and academic planner for students worldwide — multiple grading scales, target planning, insights and PDF transcripts. Live on Google Play.',
    overview: [
      'Gradify is my own product, designed, built and published end to end. Students add semesters and courses and see their semester GPA and cumulative CGPA update instantly — fully offline, with no account required.',
      'It handles the hard cases most calculators get wrong, such as repeated and improved courses, and ships in five languages with full right-to-left support.',
    ],
    features: [
      'Built-in 4.0, 5.0 and 10-point scales, plus custom scales',
      'Correct handling of repeated and improved courses',
      'Target CGPA planner and what-if simulator',
      'Insights: trends, best semester, grade distribution',
      'PDF transcripts and shareable GPA card',
      'English, Urdu, Arabic, Hindi and Bengali with full RTL',
      'Offline-first, backup and restore, light and dark themes',
    ],
    tech: ['Flutter', 'Dart', 'SQLite', 'AdMob'],
    accent: '#D4A72C',
    accent2: '#22C55E',
    icon: '/projects/gradify-icon.webp',
    shots: ['/projects/gradify-1.webp', '/projects/gradify-2.webp', '/projects/gradify-3.webp', '/projects/gradify-4.webp'],
    links: {
      play: 'https://play.google.com/store/apps/details?id=com.muhammadadil.gradify',
    },
  },
  {
    slug: 'listiva',
    title: 'Listiva',
    kicker: 'Smart Shopping List',
    category: 'personal',
    platforms: ['Android'],
    summary:
      'A smart shopping-list app with OCR item recognition, purchase history, spending statistics, PDF export and cloud sync. Live on Google Play.',
    overview: [
      'Listiva is my own product for planning what to buy, tracking what has already been picked up, and seeing where the money goes.',
      'Handwritten or printed lists can be scanned with on-device OCR (Google ML Kit), and lists sync to the user’s account through Firebase.',
    ],
    features: [
      'Unlimited lists with categories and search',
      'Items with quantity, price and notes',
      'OCR scanning of handwritten or printed lists',
      'Share as text, print, or export to PDF',
      'Activity history and spending statistics',
      'Email or Google sign-in with cloud sync',
      'Light, dark and system themes · 70+ languages',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'ML Kit'],
    accent: '#22C55E',
    accent2: '#A3E635',
    icon: '/projects/listiva-icon.webp',
    shots: ['/projects/listiva-2.webp', '/projects/listiva-3.webp', '/projects/listiva-4.webp', '/projects/listiva-1.webp'],
    links: {
      play: 'https://play.google.com/store/apps/details?id=com.listiva.mobile',
    },
  },
  {
    slug: 'rahal-fleetcare',
    title: 'Rahal FleetCare',
    kicker: 'Fleet Maintenance Management',
    category: 'client',
    client: 'Rahal United Logistics Services',
    platforms: ['Android', 'iOS', 'Web'],
    summary:
      'A fleet-maintenance platform that tracks every vehicle, driver and maintenance order from request to completion, with dashboards and Excel reporting.',
    overview: [
      'Rahal FleetCare was built for Rahal United Logistics Services to bring vehicle maintenance out of spreadsheets and into one system.',
      'Maintenance orders move through clear statuses, every vehicle keeps a full maintenance history, and management gets dashboards and Excel exports for reporting.',
    ],
    features: [
      'Vehicle management',
      'Driver management',
      'Maintenance orders',
      'Maintenance history per vehicle',
      'Maintenance status tracking',
      'Dashboard and reporting',
      'Excel exports',
    ],
    tech: ['Flutter', 'React', 'Node.js', 'PostgreSQL'],
    accent: '#14B8A6',
    accent2: '#3B82F6',
    monogram: 'FC',
    links: {},
    access: 'Private client project — source and builds under NDA',
  },
  {
    slug: 'semi-pro',
    title: 'Semi Pro',
    kicker: 'Sports League Management',
    category: 'client',
    client: 'Client project · published by Chickii Inc',
    platforms: ['iOS'],
    summary:
      'An all-in-one league management app for small, non-professional sports leagues — admin and participant roles, automated scheduling and season management. Live on the App Store.',
    overview: [
      'Semi Pro replaces spreadsheets for league commissioners and players. Admins create and manage leagues, while participants build profiles and apply to join.',
      'Schedules are generated automatically from the league’s settings and number of teams, and a season’s setup can be duplicated into the next one.',
    ],
    features: [
      'Admin and participant roles',
      'Automated schedule generation',
      'Player profiles with historical data',
      'Season management with settings carried over',
      'Match management and messaging',
      'Players can apply to join leagues',
      'Email and Google sign-in',
    ],
    tech: ['Flutter', 'Dart', 'iOS'],
    accent: '#F97316',
    accent2: '#FB7185',
    icon: '/projects/semipro-icon.webp',
    shots: ['/projects/semipro-2.webp', '/projects/semipro-3.webp', '/projects/semipro-4.webp', '/projects/semipro-1.webp'],
    links: {
      appstore: 'https://apps.apple.com/pk/app/semi-pro-manage-your-leagues/id6472147618',
    },
  },
  {
    slug: 'qsbd',
    title: 'QSBD',
    kicker: 'Blood Donation App',
    category: 'client',
    client: 'Healthcare client project',
    platforms: ['Android', 'iOS'],
    summary: 'A healthcare app that connects blood donors with people in need of blood.',
    overview: [
      'QSBD is a blood-donation app that connects donors with the people who need them, built in Flutter on a Firebase backend.',
    ],
    features: ['Connects blood donors with people in need', 'Cross-platform Flutter app', 'Firebase backend'],
    tech: ['Flutter', 'Firebase'],
    accent: '#EF4444',
    accent2: '#F472B6',
    monogram: 'QS',
    links: {},
    access: 'Private repository — more detail available on request',
  },
  {
    slug: 'ourcart',
    title: 'OurCart',
    kicker: 'Grocery Shopping App',
    category: 'client',
    client: 'Built at Apimio',
    platforms: ['Android', 'iOS'],
    summary:
      'A grocery shopping and note-taking app with real-time Firebase sync across devices, built during my time at Apimio.',
    overview: [
      'At Apimio I built core features of OurCart, a grocery shopping and note-taking mobile app.',
      'I integrated Firebase for real-time data and cross-device sync, and worked with senior developers on debugging and performance.',
    ],
    features: [
      'Grocery shopping lists',
      'Notes alongside lists',
      'Real-time Firebase sync across devices',
      'Performance tuning and debugging',
    ],
    tech: ['Flutter', 'Dart', 'Firebase'],
    accent: '#F59E0B',
    accent2: '#F97316',
    monogram: 'OC',
    links: {},
    access: 'Company project — source is private',
  },
  {
    slug: 'arc',
    title: 'ARC — Auto Repair Car',
    kicker: 'Final Year Project',
    category: 'personal',
    platforms: ['Android', 'iOS'],
    summary:
      'My university Final Year Project, built on my own from scratch: a Flutter app for car repair and service operations.',
    overview: [
      'ARC (Auto Repair Car) was my university Final Year Project. I designed and built it on my own, from the first screen to the final defence.',
      'The app covers car repair and service-related operations, built in Flutter and Dart.',
    ],
    features: ['Car repair and service operations', 'Built solo, from scratch', 'Cross-platform Flutter app'],
    tech: ['Flutter', 'Dart'],
    accent: '#6366F1',
    accent2: '#38BDF8',
    monogram: 'ARC',
    links: {},
    access: 'Academic project — source is private',
  },
  {
    slug: 'propx',
    title: 'PropX',
    kicker: 'Business & Logistics Platform',
    category: 'client',
    client: 'Client project',
    platforms: [],
    summary: 'A business and logistics platform built for a client.',
    overview: ['PropX is a business and logistics platform. Detailed information about this project is confidential.'],
    features: [],
    tech: [],
    accent: '#8B5CF6',
    accent2: '#D946EF',
    monogram: 'PX',
    links: {},
    access: 'Confidential client project — details available on request',
  },
];

/** Public repositories on GitHub, verified against each README / source. */
export const openSource = [
  {
    title: 'Tickify Wallet',
    kicker: 'Ticket wallet + QR verifier',
    description:
      'A ticket wallet and QR-code verifier built for an Egyptian client brief, with Bloc everywhere, get_it + injectable for DI, go_router deep links, theming and accessibility.',
    tech: ['Flutter', 'Bloc', 'go_router', 'get_it'],
    image: '/projects/tickify-1.jpg',
    github: 'https://github.com/Muhammad-Adil005/tickify_wallet',
  },
  {
    title: 'LearnFlow AI',
    kicker: 'AI study assistant',
    description:
      'An AI study assistant built on Google Gemini 2.5 Flash: chat tutor, PDF summarizer, quiz generator and study planner, with progress synced through Firebase.',
    tech: ['Flutter', 'Gemini AI', 'Firebase', 'Syncfusion PDF'],
    github: 'https://github.com/Muhammad-Adil005/LearnFlowAI_Project',
  },
  {
    title: 'Cat Breed Identifier',
    kicker: 'On-device ML',
    description:
      'Identifies a cat’s breed from a photo with an on-device TensorFlow Lite model, so predictions work offline with no server round-trip.',
    tech: ['Flutter', 'TensorFlow Lite', 'Image Picker'],
    github: 'https://github.com/Muhammad-Adil005/cats-breed-identifier',
  },
  {
    title: 'LegalStartUp',
    kicker: 'Three-sided marketplace',
    description:
      'A Flutter marketplace that connects entrepreneurs, freelancers and investors, with a separate flow for each role.',
    tech: ['Flutter', 'Custom UI', 'Ratings & Reviews'],
    github: 'https://github.com/Muhammad-Adil005/LegalStartUp',
  },
  {
    title: 'Snil',
    kicker: 'Ride-sharing app',
    description:
      'A ride-sharing app with OTP phone onboarding and a neumorphic design system, built to model rider flows end to end.',
    tech: ['Flutter', 'Provider', 'OTP Auth'],
    github: 'https://github.com/Muhammad-Adil005/snil_app',
  },
  {
    title: 'FlashChat',
    kicker: 'Real-time messaging',
    description:
      'A real-time chat app with Firebase Auth and live Firestore message sync, using GetX, named routes and Hero animations.',
    tech: ['Flutter', 'GetX', 'Firebase'],
    github: 'https://github.com/Muhammad-Adil005/flash-chat-app',
  },
];

export const services = [
  {
    title: 'Flutter App Development',
    text: 'End-to-end cross-platform apps for iOS & Android from a single, maintainable codebase.',
    icon: 'mobile',
  },
  {
    title: 'Backend & API Development',
    text: 'Robust REST APIs with Node.js, Express and PostgreSQL — plus the React dashboards that sit on top.',
    icon: 'server',
  },
  {
    title: 'Firebase Integration',
    text: 'Auth, Firestore, Cloud Functions, FCM push notifications, analytics, and crash reporting.',
    icon: 'fire',
  },
  {
    title: 'App Store Publishing',
    text: 'Complete Play Store & App Store release management: listings, review handling, updates.',
    icon: 'rocket',
  },
  {
    title: 'App Performance Optimization',
    text: 'Profiling, startup-time reduction, jank elimination, and crash-rate improvement.',
    icon: 'bolt',
  },
  {
    title: 'Code Review & Consulting',
    text: 'Architecture audits, refactoring strategies, and team mentoring for Flutter projects.',
    icon: 'shield',
  },
  {
    title: 'AI Integration',
    text: 'LLM APIs, RAG pipelines and AI agents wired into real product flows — chat, summaries, search and automation.',
    icon: 'ai',
  },
  {
    title: 'WordPress Development',
    text: 'Business websites, landing pages, and e-commerce stores built with WordPress & WooCommerce.',
    icon: 'wordpress',
  },
  {
    title: 'React Native Development',
    text: 'Cross-platform iOS & Android apps built with React Native for teams standardized on the React ecosystem.',
    icon: 'reactnative',
  },
];

export const certifications = [
  { title: 'Introduction to Artificial Intelligence (AI)', issuer: 'IBM', year: '' },
  { title: 'Getting Started with Git and GitHub', issuer: 'IBM', year: '' },
  { title: 'Taxi Booking Application using Flutter', issuer: 'Udemy', year: '' },
  { title: 'Foundations of Project Management', issuer: 'Coursera', year: '' },
  { title: 'AWS Cloud Technical Essentials', issuer: 'AWS', year: '' },
  { title: 'Scrum Foundation Professional Certification (SFPC)', issuer: 'Certiprof', year: '' },
  { title: 'Flutter & Dart — The Complete Guide', issuer: 'Udemy', year: '' },
  { title: 'AI For Everyone', issuer: 'DeepLearning.AI', year: '' },
];

export const testimonials = [
  {
    name: 'Ahmed Al-Rashid',
    role: 'CEO, Retail Startup — Riyadh',
    text: 'Muhammad Adil delivered our e-commerce app ahead of schedule with exceptional quality. Communication was clear throughout, and the app has been rock-solid since launch.',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Product Manager — London',
    text: 'One of the best mobile developers we have worked with. He does not just write code — he challenges requirements and suggests better UX. A true senior engineer.',
  },
  {
    name: 'Omar Hassan',
    role: 'CTO, Health-Tech Company — Dubai',
    text: 'From architecture decisions to store publishing, Muhammad Adil owned the entire mobile pipeline. Our crash-free rate is above 99.7% thanks to his engineering discipline.',
  },
];

export const faqs = [
  {
    q: 'What does it cost to build an app with you?',
    a: 'It depends on scope. A focused MVP with auth, a handful of core screens and one payment flow typically lands in the small-project range; a multi-role marketplace with a custom backend sits well above that. Send me your feature list and I will come back with a fixed-scope quote and a delivery timeline, free of charge.',
  },
  {
    q: 'How long until my app is live on the stores?',
    a: 'A well-scoped MVP is usually 6–10 weeks from kickoff to store submission, including review handling. Larger products ship in phases so you have something testable in users’ hands within the first month rather than at the end.',
  },
  {
    q: 'Do you work with clients in other time zones?',
    a: 'Yes — most of my work has been with teams in the Gulf, Europe and North America. I keep overlapping hours with your working day, give a written update at the end of each one, and stay reachable on WhatsApp, Slack or email.',
  },
  {
    q: 'Can you take over an existing Flutter codebase?',
    a: 'Regularly. I start with an architecture and performance audit, give you an honest report on what is worth keeping, then refactor incrementally so your release cadence never stops.',
  },
  {
    q: 'Do you handle the backend too, or only the app?',
    a: 'Both. I build REST APIs with Node.js, Express and PostgreSQL, React admin dashboards, and I set up Firebase for auth, Firestore, Cloud Functions and push notifications — so you do not need to coordinate two separate vendors.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every project includes a support window for bug fixes and store-policy updates. After that I offer a monthly retainer for new features, OS upgrades and performance monitoring, or a clean handover with documentation if you have an in-house team.',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
