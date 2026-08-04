# Portfolio — Frontend React Developer

Premium dark-theme personal portfolio: glassmorphism, blue/purple gradients and
Framer Motion animation, built on React 19 + Vite 8 + Tailwind CSS 4.

## Getting started

```bash
npm install
```

```bash
npm run dev
```

| Script            | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Dev server at http://localhost:5173   |
| `npm run build`   | Production build into `dist/`         |
| `npm run preview` | Serve the built `dist/` locally       |

## Making it yours

Everything editable lives in `src/data/` — you shouldn't need to touch components.

| File               | Contains                                              |
| ------------------ | ----------------------------------------------------- |
| `site.js`          | Name, role, summary, email, socials, nav links         |
| `skills.js`        | Skill cards, proficiency levels, About-section chips    |
| `projects.js`      | Project cards (image, tech, GitHub + demo links)        |
| `experience.js`    | Timeline entries                                        |
| `stats.js`         | Animated counters                                       |
| `services.js`      | Service cards                                           |
| `testimonials.js`  | Reviews, avatars, star ratings                          |

Also update `index.html` (title, meta description, Open Graph, JSON-LD) and
replace the placeholder art in `public/` — `projects/*.svg`, `avatars/*.svg`,
`favicon.svg`, `og-image.svg`.

Project images are rendered at a fixed aspect ratio: keep `width`/`height` in
`projects.js` matching the real asset (1600×1000 works well) so nothing shifts
while loading.

## Structure

```
src/
├── components/
│   ├── layout/     Navbar, Footer, Blobs, Particles, CursorGlow, ScrollProgress
│   ├── sections/   Hero, About, Skills, Projects, Stats, Experience,
│   │               Services, Testimonials, Contact, ProfileOrb
│   └── ui/         Reveal, TextReveal, MagneticButton, TiltCard, GlassCard,
│                   Counter, LazyImage, FloatingField, SectionHeading, Icon
├── data/           All content (see above)
├── hooks/          useScrollSpy, useMagnetic, useMediaQuery, useLockBodyScroll
├── App.jsx         Section composition + lazy loading
└── index.css       Tailwind theme tokens, glass/gradient utilities, keyframes
```

## Design tokens

Defined once in `src/index.css` under `@theme`, then used as normal Tailwind
utilities (`bg-ink`, `text-muted`, `bg-accent-2`, …):

| Token             | Value     | Use            |
| ----------------- | --------- | -------------- |
| `--color-ink`     | `#09090B` | Page background |
| `--color-surface` | `#18181B` | Cards           |
| `--color-accent`  | `#3B82F6` | Primary accent  |
| `--color-accent-2`| `#8B5CF6` | Secondary accent |
| `--color-muted`   | `#A1A1AA` | Secondary text  |

## Performance notes

Deliberate choices, worth keeping if you extend the page:

- Every section below the hero is `React.lazy`-loaded, and vendor code is split
  into `react` / `motion` / `icons` chunks.
- The particle field uses a spatial grid (not an all-pairs loop), caps at 40fps,
  and stops drawing when off-screen or the tab is hidden.
- The cursor glow is a fixed-size layer moved with `transform`, so it composites
  instead of repainting the viewport.
- Counters animate through MotionValues, so the number updates without
  re-rendering React each frame.
- Images are `loading="lazy"` + `decoding="async"` with a reserved aspect ratio.

## Accessibility

Skip link, semantic landmarks, `aria-labelledby` on every section, visible focus
rings, keyboard-operable menu (Escape closes it), labelled form fields with
`role="alert"` errors, and a full `prefers-reduced-motion` path that disables
particles, parallax, tilt and text reveals.

## Contact form

`src/components/sections/Contact.jsx` currently opens the visitor's mail client
via `mailto:`. Swap that block for a `fetch()` to your own endpoint (Formspree,
Resend, a serverless function) when you have one.
