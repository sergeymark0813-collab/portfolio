/**
 * Skills grid. `level` drives the animated progress bar (0–100).
 * `icon` maps to a key in components/ui/Icon.jsx
 */
export const skills = [
  {
    name: 'HTML',
    icon: 'html',
    level: 95,
    color: '#E34F26',
    blurb: 'Semantic, accessible markup',
  },
  {
    name: 'CSS',
    icon: 'css',
    level: 93,
    color: '#1572B6',
    blurb: 'Modern layout, animation, theming',
  },
  {
    name: 'JavaScript',
    icon: 'javascript',
    level: 92,
    color: '#F7DF1E',
    blurb: 'ES2023+, async patterns, DOM',
  },
  {
    name: 'React',
    icon: 'react',
    level: 94,
    color: '#61DAFB',
    blurb: 'Hooks, context, suspense, RSC',
  },
  {
    name: 'Redux',
    icon: 'redux',
    level: 86,
    color: '#764ABC',
    blurb: 'Redux Toolkit, RTK Query',
  },
  {
    name: 'TypeScript',
    icon: 'typescript',
    level: 88,
    color: '#3178C6',
    blurb: 'Strict types, generics, DX',
  },
  {
    name: 'Git',
    icon: 'git',
    level: 90,
    color: '#F05032',
    blurb: 'Branching, reviews, CI hooks',
  },
  {
    name: 'Bootstrap',
    icon: 'bootstrap',
    level: 84,
    color: '#7952B3',
    blurb: 'Rapid, consistent UI systems',
  },
  {
    name: 'Tailwind CSS',
    icon: 'tailwind',
    level: 95,
    color: '#38BDF8',
    blurb: 'Design tokens, utility systems',
  },
  {
    name: 'Responsive Design',
    icon: 'responsive',
    level: 96,
    color: '#8B5CF6',
    blurb: 'Fluid layouts, mobile-first',
  },
];

/** Compact chips used in the About section overview */
export const skillGroups = [
  {
    title: 'Core',
    items: ['React', 'TypeScript', 'JavaScript', 'Redux Toolkit'],
  },
  {
    title: 'Styling',
    items: ['Tailwind CSS', 'CSS Modules', 'Bootstrap', 'Framer Motion'],
  },
  {
    title: 'Tooling',
    items: ['Vite', 'Git & GitHub', 'Vitest', 'Figma'],
  },
];
