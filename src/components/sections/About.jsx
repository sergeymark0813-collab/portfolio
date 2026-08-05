import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import Icon from '../ui/Icon';
import Reveal, { Stagger, staggerItem } from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { skillGroups } from '../../data/skills';
import { site } from '../../data/site';

const highlights = [
  {
    icon: 'briefcase',
    title: '6+ years building for the web',
    body: 'From agency landing pages to enterprise dashboards used by tens of thousands of people every month.',
  },
  {
    icon: 'zap',
    title: 'Performance as a feature',
    body: 'Budgets, code splitting and Core Web Vitals tracked from day one — not bolted on before launch.',
  },
  {
    icon: 'users',
    title: 'Design partner, not just an implementer',
    body: 'I work inside Figma with designers, catch edge cases early, and hand back components they can reuse.',
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          eyebrow="About me"
          title="Frontend engineering with"
          highlight="an obsession for detail"
          description={site.tagline}
        />

        <div className="mt-20 grid gap-8 lg:mt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* ------------- Story ------------- */}
          <Reveal direction="right">
            <GlassCard hover={false} className="h-full p-8 md:p-10">
              <span className="text-xs font-medium tracking-[0.22em] text-muted uppercase">
                Professional summary
              </span>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-muted md:text-[1.05rem]">
                <p>
                  I&rsquo;m a frontend developer specialising in{' '}
                  <strong className="font-medium text-white">React</strong> and{' '}
                  <strong className="font-medium text-white">TypeScript</strong>. I turn
                  designs into interfaces that stay fast under real data, work on real
                  devices, and hold up when requirements change six months later.
                </p>
                <p>
                  My work sits at the seam between design and engineering: motion that
                  guides attention instead of showing off, layouts that survive long
                  strings and small screens, and state that&rsquo;s easy to reason about.
                </p>
                <p>
                  Currently leading frontend at a B2B analytics platform, and taking on a
                  small number of freelance projects where craft actually matters.
                </p>
              </div>

              {/* skills overview */}
              <div className="mt-9 grid gap-6 border-t border-white/[0.07] pt-8 sm:grid-cols-3">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-sm font-semibold text-white">{group.title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1
                                     text-xs text-muted transition-colors duration-300
                                     hover:border-accent/40 hover:text-white"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          {/* ------------- Highlight cards ------------- */}
          <Stagger className="flex flex-col gap-6">
            {highlights.map((item) => (
              <motion.div key={item.title} variants={staggerItem}>
                <GlassCard className="p-7">
                  <div className="flex items-start gap-5">
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl
                                 bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent
                                 ring-1 ring-white/10 transition-transform duration-300
                                 group-hover:scale-110 group-hover:rotate-[-6deg]"
                    >
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[1.05rem] font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
