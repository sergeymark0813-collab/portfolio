import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Icon from '../ui/Icon';
import MagneticButton from '../ui/MagneticButton';
import Particles from '../layout/Particles';
import ProfileOrb from './ProfileOrb';
import { site, socials } from '../../data/site';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // parallax: copy drifts up and fades as you scroll past the hero
  const yCopy = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '26%']);
  const yArt = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-14%']);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, reduced ? 1 : 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.94]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-24 md:pt-36"
    >
      <Particles />

      <motion.div
        style={{ opacity }}
        className="container-page relative z-10 grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
      >
        {/* ---------------- Copy ---------------- */}
        <motion.div style={{ y: yCopy, scale }} className="flex flex-col items-start">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="glass inline-flex items-center gap-2.5 rounded-full py-2 pr-5 pl-2.5 text-sm text-muted"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {site.availability}
          </motion.span>

          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 text-base font-medium tracking-[0.2em] text-muted uppercase"
          >
            Hello, I&rsquo;m
          </motion.p>

          <motion.h1
            id="hero-heading"
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-3 text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.045em]"
          >
            <span className="text-gradient">{site.name}</span>
          </motion.h1>

          <motion.h2
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[clamp(1.35rem,3.4vw,2.15rem)]
                       font-semibold tracking-[-0.02em] text-white/90"
          >
            <span className="text-gradient-accent">Frontend React Developer</span>
            <span className="hidden h-8 w-px bg-white/15 sm:block" />
            <span className="text-base font-normal text-muted">{site.location}</span>
          </motion.h2>

          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-7 max-w-xl text-base leading-relaxed text-muted text-pretty md:text-lg"
          >
            {site.summary}
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#contact"
              size="lg"
              icon={<Icon name="arrowUpRight" className="h-4 w-4" />}
            >
              Hire Me
            </MagneticButton>

            <MagneticButton
              href="#projects"
              size="lg"
              variant="glass"
              icon={<Icon name="arrowRight" className="h-4 w-4" />}
            >
              View Projects
            </MagneticButton>
          </motion.div>

          {/* Socials */}
          <motion.ul
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-12 flex items-center gap-3"
            aria-label="Social profiles"
          >
            {socials.map((s) => (
              <li key={s.id}>
                <MagneticButton
                  href={s.href}
                  external={s.id !== 'email'}
                  variant="glass"
                  size="icon"
                  strength={0.45}
                  aria-label={s.label}
                  title={s.label}
                >
                  <Icon name={s.icon} className="h-[1.15rem] w-[1.15rem]" />
                </MagneticButton>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ---------------- Illustration ---------------- */}
        <motion.div
          style={{ y: yArt }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[26rem] lg:max-w-none"
        >
          <ProfileOrb />
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3
                   text-xs tracking-[0.25em] text-muted uppercase transition-colors hover:text-white md:flex"
      >
        Scroll
        <span className="relative h-12 w-6 rounded-full border border-white/20">
          <motion.span
            animate={reduced ? {} : { y: [4, 22, 4], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-accent to-accent-2"
          />
        </span>
      </motion.a>
    </section>
  );
}
