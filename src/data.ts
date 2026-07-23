export type Project = {
  id: string
  title: string
  meta: string
  year: string
  /** Short recruiter-facing blurb revealed on hover/focus over the card. */
  description?: string
  /** Optional real screenshot in /public. Falls back to a gradient tile. */
  image?: string
  /** Optional showcase video in /public. Takes precedence over image and gradient. */
  video?: string
  /** Tailwind gradient classes used for the placeholder tile. */
  gradient: string
  href: string
}

export const projects: Project[] = [
  {
    id: 'syncscript-app',
    title: 'SyncScript',
    meta: 'Collaborative SaaS · Solo Build',
    year: '2026',
    description:
      'A shared code editor for live technical interviews. Conflict-free real-time editing on Y.js CRDTs, sandboxed execution across six languages, and rooms candidates join from one link — no signup, no install. Shipped end to end, solo.',
    video: '/Showcase_video.mp4',
    gradient: 'from-[#FF5A1F] via-[#FF8A3D] to-[#3a1c0c]',
    href: 'https://syncscript.dev',
  },
  {
    id: 'lokasync',
    title: 'LokaSync (RentOS)',
    meta: 'WhatsApp Ops Platform · Design + Build',
    year: '2026',
    description:
      'Moroccan rental agencies run on WhatsApp and Excel. LokaSync leaves them there — a bot handles booking, clients sign the contract on mobile with OTP verification, and staff run fleet, bookings and a Gantt availability calendar from the dashboard. In development.',
    image: '/rentos.webp',
    gradient: 'from-[#C1502E] via-[#E7DDCB] to-[#14284E]',
    href: '#contact',
  },
  {
    id: 'sentinel-health',
    title: 'Sentinel Health',
    // TODO: confirm role — video shows brand + product UI; adjust if you also built it.
    meta: 'Health App · Brand + UI Design',
    year: '2026',
    description:
      'Your health data is worth a fortune — Sentinel hands you the key. A readiness dashboard (HRV, sleep, VO₂ max) and doctor sharing that is scoped, expiring and revocable. Private beta, early 2026.',
    video: '/sentinel-promo.mp4',
    gradient: 'from-[#2F4038] via-[#8A9A85] to-[#1B241F]',
    href: '#contact',
  },
//   {
//     id: 'syncscript-dash',
//     title: 'SyncScript Dashboard',
//     meta: 'Web App · Design + Build',
//     year: '2025',
//     // TODO: replace with real copy — placeholder grounded only in the card's role.
//     description:
//       "SyncScript's control surface — designed and built to stay fast and legible as the product scales.",
//     gradient: 'from-[#2b2b30] via-[#3d3d44] to-[#151517]',
//     href: '#contact',
//   },
//   {
//     id: 'pulse',
//     title: 'Pulse Fitness',
//     meta: 'Mobile · UI Design',
//     year: '2025',
//     // TODO: replace with real copy — placeholder grounded only in the card's role.
//     description:
//       'Mobile fitness app — UI design for workout tracking and progress, built around a clean, motivating interface.',
//     gradient: 'from-[#1f6feb] via-[#3DD68C] to-[#0d2a1e]',
//     href: '#contact',
//   },
//   {
//     id: 'nomad',
//     title: 'Nomad Brand Site',
//     meta: 'Web · Brand + Front-end',
//     year: '2024',
//     // TODO: replace with real copy — placeholder grounded only in the card's role.
//     description:
//       'Brand identity and marketing site — from wordmark and visual language to the shipped front-end.',
//     gradient: 'from-[#FFB03A] via-[#FF5A1F] to-[#2a1608]',
//     href: '#contact',
//   },
]

export type Experience = {
  period: string
  role: string
  detail: string
  current?: boolean
}

export const experience: Experience[] = [
  {
    period: '2025 — 26',
    role: 'Full-Stack Developer Intern · Highness Digital',
    detail:
      'Built SyncForm, a collaborative form builder — the real-time editing layer on Y.js and WebSockets, the builder end to end with undo/redo and version history, and a six-state review workflow with commenting.',
  },
  {
    period: '2022 — Now',
    role: '1337 Coding School · 42 Network',
    detail:
      'Peer-to-peer, project-based curriculum — no lectures, evaluated by peer review on working software. Full-stack real-time platforms and Docker infrastructure built from scratch.',
    current: true,
  },
]

export type Expertise = {
  index: string
  title: string
  detail: string
}

export const expertise: Expertise[] = [
  {
    index: '01',
    title: 'Real-time & CRDTs',
    detail:
      'Conflict-free collaborative editing on Y.js and WebSockets — multiple cursors and presence, with no refresh-to-resync failure mode.',
  },
  {
    index: '02',
    title: 'Front-end Engineering',
    detail: 'React and Next.js App Router in TypeScript, with design systems that stay consistent as they grow.',
  },
  {
    index: '03',
    title: 'Backend & Multi-tenancy',
    detail: 'Node.js and Django APIs, PostgreSQL and Prisma, BetterAuth organizations with role-based access.',
  },
  {
    index: '04',
    title: 'Infrastructure',
    detail: 'Docker, NGINX with TLS, and sandboxed multi-language code execution — shipped on custom domains.',
  },
]

export const stack: string[] = [
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind',
  'Y.js',
  'WebSockets',
  'Node.js',
  'Django',
  'PostgreSQL',
  'Prisma',
  'Redis',
  'Docker',
  'NGINX',
  'BetterAuth',
  'Figma',
]

export const marqueeItems: string[] = [
  'Real-time Collaboration',
  'CRDTs',
  'Full-Stack',
  'React & Next.js',
  'TypeScript',
  'Design Systems',
]

export type SocialLink = { label: string; href: string }

export const socials: SocialLink[] = [
  { label: 'GITHUB', href: 'https://github.com/tariqbenda' },
//   { label: 'DRIBBBLE', href: 'https://dribbble.com' },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/tariq-ben-dallah-416381199/' },
//   { label: 'X', href: 'https://x.com' },
]

export const contactEmail = 't.bendallah@gmail.com'
export const openToWork = true
