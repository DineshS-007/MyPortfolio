export interface Project {
  id: string
  num: string
  year: string
  title: string
  description: string
  role: string
  colorClass: 'proj--lime' | 'proj--mint' | 'proj--gold' | 'proj--olive'
  tags: string[]
  metrics?: string
  link?: string
}

export interface StackCategory {
  idx: string
  title: string
  description: string
  tags: string[]
}

export interface BeforeAfterStat {
  label: string
  before: string
  targetValue: number
  decimals: number
  prefix?: string
  suffix?: string
  note?: string
}

export interface ExperienceItem {
  period: string
  role: string
  company: string
  location: string
  highlights: string[]
  technologies: string[]
}

export interface EducationItem {
  period: string
  degree: string
  institution: string
  location: string
}

export const PORTFOLIO_DATA = {
  meta: {
    siteTitle: 'DINESH S — Frontend & Mobile Developer',
    roleTag: 'dinesh.dev — frontend & mobile',
    location: 'Chennai, INDIA · IST',
    experienceBadge: '1+ year in production',
    heroLine1: 'FRONTEND',
    heroLine2: 'DEVELOPER',
    circleBadge: '</>',
    heroCaption: 'Built to create. Trusted to ship.',
    email: 'dineshsankar202@gmail.com',
    phone: '+91-9360632570',
    phoneFormatted: '+91 93606 32570',
    linkedIn: 'https://www.linkedin.com/in/dineshs-/',
    linkedInDisplay: 'linkedin.com/in/dineshs-',
    github: 'https://github.com/dineshsankar',
    githubDisplay: 'GitHub: @dineshsankar',
    copyright: '© 2026 DINESH S®',
  },

  tickerItems: [
    'React Native',
    'React.js',
    'Next.js',
    'TypeScript',
    'Redux Toolkit',
    'React Query',
    'Firebase Push',
    'REST APIs',
    'iOS In-App Purchases',
    'Tailwind CSS',
    'Performance Optimization',
    'Data-Driven SEO',
  ],

  about: {
    subtitle: 'WHO AM I !',
    line1: { text: 'I build ', mark: 'web.' },
    line2: { text: 'I craft ', mark: 'mobile.' },
    line3: { text: 'I ship ', mark: 'prod.' },
    description:
      'Crafting clean web interfaces, building seamless mobile apps, and turning ideas into production-ready digital experiences.',
  },

  stackCategories: [
    {
      idx: '01',
      title: 'Design & Develop',
      description:
        'Engineering scalable web interfaces and cross-platform mobile apps with pixel-perfect responsiveness, reusable components, and modern styling systems.',
      tags: ['React Native', 'React.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Bootstrap'],
    },
    {
      idx: '02',
      title: 'Services & Tools',
      description:
        'Integrating mission-critical payment gateways, in-app purchases, and push notifications while leveraging native and build toolchains.',
      tags: ['Firebase', 'Razorpay', 'iOS In-App Purchase', 'Git', 'Android Studio', 'Xcode'],
    },
    {
      idx: '03',
      title: 'State & Integrations',
      description:
        'Architecting predictable client state, resilient server cache synchronization, secure JWT auth lifecycles, and high-performance REST APIs.',
      tags: ['Redux Toolkit', 'React Query', 'REST APIs', 'JWT Auth'],
    },
    {
      idx: '04',
      title: 'Performance & Quality',
      description:
        'Ensuring lightning-fast load times and rock-solid production releases through code splitting, lazy loading, data-driven SEO, and rigorous debugging.',
      tags: ['Code Splitting', 'Lazy Loading', 'SEO Optimization', 'Agile / Scrum', 'Bug Diagnostics'],
    },
  ] as StackCategory[],

  beforeAfter: {
    note: '// impact metrics across client projects & mobile apps, first year of engineering',
    beforeCaption: 'before: manual state bugs, broken layouts, slow load times',
    afterCaption: 'after: 60fps mobile screens, instant API cache, +25% SEO boost',
    stats: [
      {
        label: 'Organic SEO Traffic',
        before: '+0%',
        targetValue: 25,
        decimals: 0,
        prefix: '+',
        suffix: '%',
        note: 'Data-driven SEO initiatives',
      },
      {
        label: 'Mobile Frame Rate',
        before: '35 FPS',
        targetValue: 60,
        decimals: 0,
        suffix: ' FPS',
        note: 'Optimized state & component memoization',
      },
      {
        label: 'API Query Response',
        before: '2.1s',
        targetValue: 0.3,
        decimals: 1,
        suffix: 's',
        note: 'React Query caching & lazy loading',
      },
      {
        label: 'Crash-Free Sessions',
        before: '89%',
        targetValue: 99.6,
        decimals: 1,
        suffix: '%',
        note: 'JWT token recovery & defensive error boundaries',
      },
    ] as BeforeAfterStat[],
  },

  projects: [
    {
      id: 'event-booking',
      title: 'EVENT BOOKING',
      description:
        'Cross-platform event booking mobile application with real-time seat selection, Razorpay payment gateway, iOS In-App Purchases, Firebase push notifications, and digital tickets.',
      role: 'mobile · payments · push notifications',
      colorClass: 'proj--lime',
      tags: ['React Native', 'Redux Toolkit', 'Razorpay', 'iOS IAP', 'Firebase Push'],
    },
    {
      id: 'fitness-app',
      title: 'FITNESS COACH',
      description:
        'Full-featured mobile fitness application with personalized workouts, dietary plan scheduling, recurring subscriptions, and seamless profile/health sync over REST APIs.',
      role: 'mobile · subscriptions · state architecture',
      colorClass: 'proj--mint',
      tags: ['React Native', 'REST APIs', 'Redux Toolkit', 'Subscriptions', 'Firebase'],
    },
    {
      id: 'smartwatch-ble',
      title: 'BLE WATCH',
      description:
        'Smartwatch connectivity mobile app integrating Bluetooth Low Energy (BLE) SDKs. Synchronizes real-time and historical steps, sleep metrics, and biometric activity logs.',
      role: 'bluetooth ble · react query · sdk integration',
      colorClass: 'proj--gold',
      tags: ['React Native', 'BLE SDKs', 'React Query', 'Health Data', 'Redux Toolkit'],
    },
    {
      id: 'coderz-web',
      title: 'CODERZ WEB',
      description:
        'High-performance corporate web platform engineered in Next.js. Integrated REST APIs, React Query data caching, code splitting, and SEO strategies generating +25% organic traffic.',
      role: 'next.js · seo · rest caching · responsive ui',
      colorClass: 'proj--olive',
      tags: ['Next.js', 'React Query', 'Tailwind CSS', 'SEO', 'REST APIs'],
    },
  ] as Project[],

  experience: [
    {
      period: 'AUG 2025 — JUL 2026',
      role: 'Software Developer Intern → Junior Software Developer',
      company: 'Coderz Vision Technology',
      location: 'Chennai, India',
      highlights: [
        'Worked on developing and maintaining cross-platform mobile and web applications using React Native, React.js, Next.js, and TypeScript. Focused on building reusable, responsive user interfaces and implementing secure authentication workflows using JWT, efficient state management with Redux Toolkit and React Query, and seamless REST API integrations. Integrated Firebase Push Notifications, Razorpay payment processing, and iOS In-App Purchases to enhance application functionality. Contributed to website SEO improvements, achieving a 25% increase in website traffic and online visibility. Collaborated with UI/UX designers, backend developers, and QA teams in Agile environments, following best practices in code management using Git and GitHub.'
      ],
      technologies: ['React Native', 'React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'React Query', 'Firebase', 'Tailwind CSS'],
    },
  ] as ExperienceItem[],

  education: [
    {
      period: '2022 — 2025',
      degree: 'BSc. Computer Science',
      institution: 'Hindusthan College of Arts & Science',
      location: 'Coimbatore, India',
    },
    {
      period: '2021 — 2022',
      degree: 'Higher Secondary School — Computer Science',
      institution: 'AKT Higher Secondary School',
      location: 'Kallakurichi, India',
    },
  ] as EducationItem[],
}
