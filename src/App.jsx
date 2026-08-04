import { Suspense, lazy } from 'react';
import Blobs from './components/layout/Blobs';
import CursorGlow from './components/layout/CursorGlow';
import Navbar from './components/layout/Navbar';
import ScrollProgress from './components/layout/ScrollProgress';
import Hero from './components/sections/Hero';

/**
 * Everything below the fold is code-split, so the hero paints from the
 * smallest possible bundle and the rest streams in behind it.
 */
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Stats = lazy(() => import('./components/sections/Stats'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Services = lazy(() => import('./components/sections/Services'));
const Testimonials = lazy(() => import('./components/sections/Testimonials'));
const Contact = lazy(() => import('./components/sections/Contact'));
const Footer = lazy(() => import('./components/layout/Footer'));

/** Neutral placeholder that reserves height while a section loads. */
const SectionFallback = () => (
  <div className="min-h-[40vh]" aria-hidden="true" />
);

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]
                   focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm
                   focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Blobs />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Projects />
          <Stats />
          <Experience />
          <Services />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
