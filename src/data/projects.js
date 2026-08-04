/**
 * Project showcase.
 * `image` points at /public/projects/*.svg — swap in real screenshots
 * (1600×1000 recommended) and keep width/height in sync to avoid layout shift.
 */

/** Every card links here until each project gets its own repo and demo URL. */
const REPO = 'https://github.com/sergeymark0813-collab/portfolio';
const DEMO = 'https://github.com/sergeymark0813-collab/portfolio';

export const projects = [
  {
    id: 'nebula-analytics',
    title: 'Nebula Analytics',
    category: 'SaaS Dashboard',
    description:
      'Real-time analytics dashboard handling 40k+ live data points. Virtualized tables, streaming charts and an offline-first cache keep it smooth on any device.',
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Recharts', 'Tailwind'],
    image: '/projects/nebula.svg',
    width: 1600,
    height: 1000,
    github: REPO,
    demo: DEMO,
    featured: true,
  },
  {
    id: 'atlas-store',
    title: 'Atlas Store',
    category: 'E-commerce',
    description:
      'Headless storefront with instant search, optimistic cart updates and a checkout that converts. Scored 98 on Lighthouse performance.',
    tech: ['React', 'Vite', 'Redux', 'Stripe', 'CSS Modules'],
    image: '/projects/atlas.svg',
    width: 1600,
    height: 1000,
    github: REPO,
    demo: DEMO,
    featured: true,
  },
  {
    id: 'lumen-design',
    title: 'Lumen Design System',
    category: 'Component Library',
    description:
      'A 60-component design system with dark mode, motion primitives and full keyboard support. Documented in Storybook and shipped to npm.',
    tech: ['React', 'TypeScript', 'Storybook', 'Radix', 'Vitest'],
    image: '/projects/lumen.svg',
    width: 1600,
    height: 1000,
    github: REPO,
    demo: DEMO,
    featured: false,
  },
  {
    id: 'orbit-crm',
    title: 'Orbit CRM',
    category: 'Web Application',
    description:
      'Pipeline CRM with drag-and-drop deal boards, granular role permissions and realtime collaboration across teams.',
    tech: ['React', 'Redux Toolkit', 'dnd-kit', 'Socket.IO', 'Tailwind'],
    image: '/projects/orbit.svg',
    width: 1600,
    height: 1000,
    github: REPO,
    demo: DEMO,
    featured: false,
  },
  {
    id: 'pulse-landing',
    title: 'Pulse',
    category: 'Marketing Site',
    description:
      'Award-style product launch page with scroll-driven storytelling, WebGL-free parallax and a 1.1s largest contentful paint.',
    tech: ['React', 'Framer Motion', 'Tailwind', 'Vite'],
    image: '/projects/pulse.svg',
    width: 1600,
    height: 1000,
    github: REPO,
    demo: DEMO,
    featured: false,
  },
  {
    id: 'verse-chat',
    title: 'Verse',
    category: 'Realtime App',
    description:
      'Team messaging client with threaded replies, presence indicators, and an accessible command palette built from scratch.',
    tech: ['React', 'TypeScript', 'Zustand', 'WebSocket', 'Bootstrap'],
    image: '/projects/verse.svg',
    width: 1600,
    height: 1000,
    github: REPO,
    demo: DEMO,
    featured: false,
  },
];

/** Filter chips above the project grid */
export const projectFilters = [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
];
