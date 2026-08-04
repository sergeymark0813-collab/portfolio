import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import Icon from '../ui/Icon';
import SectionHeading from '../ui/SectionHeading';
import { Stagger, staggerItem } from '../ui/Reveal';
import { skills } from '../../data/skills';

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-pad relative"
    >
      {/* section tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96
                   bg-[radial-gradient(60%_50%_at_50%_50%,rgba(139,92,246,0.12),transparent_70%)]"
      />

      <div className="container-page">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="The tools I reach for"
          highlight="every single day"
          description="A focused stack, used deeply — rather than a long list used once."
        />

        <Stagger
          className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 xl:grid-cols-5"
          gap={0.06}
        >
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function SkillCard({ skill }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduced = useReducedMotion();

  return (
    <motion.article
      ref={ref}
      variants={staggerItem}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="ring-gradient group relative overflow-hidden rounded-3xl border border-white/[0.07]
                 bg-surface/75 p-6 transition-shadow duration-500
                 hover:shadow-[0_36px_70px_-34px_rgba(59,130,246,0.5)]"
    >
      {/* hover wash tinted with the brand colour of the technology */}
      <span
        aria-hidden="true"
        style={{
          background: `radial-gradient(120% 90% at 20% 0%, ${skill.color}22, transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500
                   group-hover:opacity-100"
      />

      <div className="relative flex items-center gap-4">
        <span
          style={{ color: skill.color }}
          className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10
                     transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]"
        >
          <Icon name={skill.icon} className="h-6 w-6" />
        </span>

        <div className="min-w-0">
          <h3 className="truncate text-[0.98rem] font-semibold text-white">
            {skill.name}
          </h3>
          <p className="truncate text-xs text-muted">{skill.blurb}</p>
        </div>
      </div>

      {/* animated progress */}
      <div className="relative mt-6">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Proficiency</span>
          <span className="font-medium text-white/80 tabular-nums">
            {skill.level}%
          </span>
        </div>

        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
          role="meter"
          aria-valuenow={skill.level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${skill.name} proficiency`}
        >
          <motion.div
            initial={{ width: reduced ? `${skill.level}%` : 0 }}
            animate={inView ? { width: `${skill.level}%` } : undefined}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            style={{
              background: `linear-gradient(90deg, ${skill.color}, #8B5CF6)`,
              boxShadow: `0 0 18px -2px ${skill.color}80`,
            }}
            className="h-full rounded-full"
          />
        </div>
      </div>
    </motion.article>
  );
}
