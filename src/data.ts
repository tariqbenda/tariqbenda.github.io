export type Project = {
  id: string
  title: string
  meta: string
  year: string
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
    title: 'SyncScript App',
    meta: 'Web App · Design + Build',
    year: '2026',
    video: '/Showcase_video.mp4',
    gradient: 'from-[#FF5A1F] via-[#FF8A3D] to-[#3a1c0c]',
    href: 'https://syncscript.dev',
  },
  {
    id: 'syncscript-dash',
    title: 'SyncScript Dashboard',
    meta: 'Web App · Design + Build',
    year: '2025',
    gradient: 'from-[#2b2b30] via-[#3d3d44] to-[#151517]',
    href: '#contact',
  },
  {
    id: 'pulse',
    title: 'Pulse Fitness',
    meta: 'Mobile · UI Design',
    year: '2025',
    gradient: 'from-[#1f6feb] via-[#3DD68C] to-[#0d2a1e]',
    href: '#contact',
  },
  {
    id: 'nomad',
    title: 'Nomad Brand Site',
    meta: 'Web · Brand + Front-end',
    year: '2024',
    gradient: 'from-[#FFB03A] via-[#FF5A1F] to-[#2a1608]',
    href: '#contact',
  },
]

export type Experience = {
  period: string
  role: string
  detail: string
  current?: boolean
}

export const experience: Experience[] = [
  {
    period: '2024 — Now',
    role: 'Design Engineer · SyncScript',
    detail:
      'Designing and building the SyncScript product end-to-end — brand, UI system and front-end.',
    current: true,
  },
  {
    period: '2022 — 24',
    role: 'Product Designer · Freelance',
    detail: 'Web apps and brand sites for early-stage startups, from wireframe to launch.',
  },
  {
    period: '2021 — 22',
    role: 'UI Designer · Studio Nord',
    detail: 'Interfaces and design systems for agency client work.',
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
    title: 'Product Design',
    detail: 'Flows, wireframes and hi-fi UI that ship — not just look good in Figma.',
  },
  {
    index: '02',
    title: 'Design Systems',
    detail: 'Tokens, components and docs that keep teams fast and consistent.',
  },
  {
    index: '03',
    title: 'Front-end Build',
    detail: 'React + TypeScript builds with the polish of the original design file.',
  },
  {
    index: '04',
    title: 'Motion & Interaction',
    detail: 'Micro-interactions and transitions that make products feel alive.',
  },
]

export const stack: string[] = [
  'Figma',
  'Framer',
  'React',
  'TypeScript',
  'Next.js',
  'Tailwind',
  'Supabase',
  'After Effects',
  'Blender',
  'Cursor',
]

export const marqueeItems: string[] = [
  'Product Design',
  'User Interface',
  'Design Systems',
  'Web Apps',
  'Motion',
  'Front-end',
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
