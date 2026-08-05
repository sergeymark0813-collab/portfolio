/**
 * Project showcase — real work only.
 *
 * Add a new entry for every project you actually ship. Keep `github` and
 * `demo` pointing at links a client can open and verify: a dead or invented
 * link costs more trust than a short list does.
 *
 * `image` points at /public/projects/*.svg — swap in a real screenshot
 * (1600×1000 recommended) and keep width/height in sync to avoid layout shift.
 */

const REPO = 'https://github.com/sergeymark0813-collab/portfolio';

// TODO: replace with the live Vercel address once the deployment finishes
const LIVE = 'https://github.com/sergeymark0813-collab/portfolio';

export const projects = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    category: 'Web Application',
    description:
      'This site. A single-page React application with scroll-driven animation, a glassmorphism design system and a full dark theme. Built mobile-first, ships as lazy-loaded chunks, and runs without a single layout shift.',
    tech: ['React 19', 'Vite', 'Tailwind CSS 4', 'Framer Motion', 'Git'],
    image: '/projects/portfolio.svg',
    width: 1600,
    height: 1000,
    github: REPO,
    demo: LIVE,
    featured: true,
  },
];

/** Filter chips above the project grid */
export const projectFilters = [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
];
