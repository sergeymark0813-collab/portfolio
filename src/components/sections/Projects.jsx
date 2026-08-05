import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../ui/Icon';
import LazyImage from '../ui/LazyImage';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';
import Reveal from '../ui/Reveal';
import { projectFilters, projects } from '../../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const visible = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-pad relative"
    >
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          eyebrow="Selected work"
          title="Projects I’m proud"
          highlight="to put my name on"
          description="Open the code, open the live site — everything here is something you can inspect for yourself."
        />

        {/* Filters — only worth showing once there is something to filter */}
        <Reveal
          delay={0.1}
          className={`mt-12 flex-wrap justify-center gap-2.5 ${
            projectFilters.length > 2 ? 'flex' : 'hidden'
          }`}
        >
          {projectFilters.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={active}
                className={`relative rounded-full px-5 py-2.5 text-sm transition-colors duration-300 ${
                  active ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/10
                               bg-[linear-gradient(100deg,rgba(59,130,246,0.25),rgba(139,92,246,0.25))]"
                  />
                )}
                {item}
              </button>
            );
          })}
        </Reveal>

        {/* Grid */}
        <motion.div
          layout
          className="mt-14 grid gap-7 md:grid-cols-2 xl:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, scale: 0.97 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.5,
        delay: (index % 2) * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={project.featured ? 'md:col-span-2' : ''}
    >
      <TiltCard
        max={project.featured ? 5 : 8}
        scale={1.015}
        className="group ring-gradient h-full overflow-hidden rounded-[1.75rem] border border-white/[0.07]
                   bg-surface/80 shadow-[0_28px_70px_-40px_rgba(0,0,0,0.95)]
                   transition-shadow duration-300 hover:shadow-[0_50px_90px_-40px_rgba(99,102,241,0.5)]"
      >
        <div
          className={
            project.featured
              ? 'grid h-full lg:grid-cols-[1.1fr_1fr]'
              : 'flex h-full flex-col'
          }
        >
          {/* ---------- Image ---------- */}
          <div className="relative overflow-hidden">
            <LazyImage
              src={project.image}
              alt={`${project.title} — ${project.category} interface preview`}
              width={project.width}
              height={project.height}
              className="h-full w-full"
              imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                            group-hover:scale-[1.06]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            {/* gradient scrim */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent
                         opacity-90 lg:from-surface/70"
            />

            {/* category chip */}
            <span
              className="glass absolute top-4 left-4 rounded-full px-3.5 py-1.5 text-[0.7rem]
                         font-medium tracking-[0.12em] text-white/90 uppercase"
            >
              {project.category}
            </span>

          </div>

          {/* ---------- Body ---------- */}
          <div className="flex flex-1 flex-col p-7 md:p-8">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">
              <span className="bg-[linear-gradient(90deg,#3B82F6,#8B5CF6)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                {project.title}
              </span>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted md:text-[0.95rem]">
              {project.description}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1
                             text-[0.72rem] text-muted transition-colors duration-300
                             group-hover:border-accent/30 group-hover:text-white/80"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center gap-3 pt-7">
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

function ProjectLinks({ project, compact = false }) {
  const size = compact ? 'h-9 text-xs px-4' : 'h-11 text-sm px-5';

  return (
    <>
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full font-medium text-white
                    transition-transform duration-300 hover:scale-[1.03] active:scale-95
                    bg-[linear-gradient(100deg,#3B82F6,#8B5CF6)]
                    shadow-[0_10px_30px_-12px_rgba(99,102,241,0.9)] ${size}`}
        aria-label={`Open the live demo of ${project.title}`}
      >
        Live Demo
        <Icon name="external" className="h-3.5 w-3.5" />
      </a>

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`glass inline-flex flex-1 items-center justify-center gap-2 rounded-full font-medium
                    text-white/90 transition-all duration-300 hover:scale-[1.03] hover:bg-white/[0.09]
                    active:scale-95 ${size}`}
        aria-label={`View the source code of ${project.title} on GitHub`}
      >
        <Icon name="github" className="h-4 w-4" />
        GitHub
      </a>
    </>
  );
}
