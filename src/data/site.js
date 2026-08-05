/**
 * Single source of truth for personal details.
 * Edit this file to make the portfolio yours — nothing else needs to change.
 */

export const site = {
  name: 'Portfolio Project',
  firstName: 'Portfolio',
  initials: 'PP',
  role: 'Frontend React Developer',
  tagline: 'I build interfaces that feel as good as they look.',
  summary:
    'I design and build fast, accessible, pixel-perfect web interfaces with React. From design handoff to production deploy, I care about the details most people only feel — motion timing, layout rhythm, and load speed.',
  location: 'Remote · Worldwide',
  availability: 'Available for freelance work',
  email: 'hakobyansergey114@gmail.com',
  resumeUrl: '/resume.pdf',
};

export const socials = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@sergeymark0813-collab',
    href: 'https://github.com/sergeymark0813-collab',
    icon: 'github',
  },
  {
    id: 'email',
    label: 'Email',
    handle: site.email,
    href: `mailto:${site.email}`,
    icon: 'mail',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];
