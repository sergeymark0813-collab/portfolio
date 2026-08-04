import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import Icon from '../ui/Icon';
import SectionHeading from '../ui/SectionHeading';
import { experience } from '../../data/experience';

export default function Experience() {
  const trackRef = useRef(null);

  // the spine fills as the timeline scrolls through the viewport
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-pad relative"
    >
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="A track record of"
          highlight="shipping real products"
          description="Six years, four teams, and a long list of interfaces now running in production."
        />

        <div ref={trackRef} className="relative mt-20 lg:mt-28">
          {/* spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[19px] w-px bg-white/[0.08] md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-0 bottom-0 left-[19px] w-px origin-top
                       bg-[linear-gradient(180deg,#3B82F6,#8B5CF6)]
                       shadow-[0_0_18px_rgba(99,102,241,0.8)] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-10 md:space-y-2">
            {experience.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const isLeft = index % 2 === 0;

  return (
    <li className="relative md:grid md:grid-cols-2 md:gap-12">
      {/* node */}
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-8 left-[11px] z-10 grid h-[18px] w-[18px] place-items-center
                   rounded-full border border-white/20 bg-ink md:left-1/2 md:-translate-x-1/2"
      >
        <span
          className={`h-2 w-2 rounded-full bg-gradient-to-br from-accent to-accent-2 ${
            item.current ? 'animate-ping' : ''
          }`}
        />
        <span className="absolute h-2 w-2 rounded-full bg-gradient-to-br from-accent to-accent-2" />
      </motion.span>

      {/* card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-90px' }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className={`pl-12 md:pl-0 md:py-8 ${
          isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
        }`}
      >
        <GlassCard className="p-7">
          <div
            className={`flex flex-wrap items-center gap-3 ${
              isLeft ? 'md:justify-end' : ''
            }`}
          >
            <span
              className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1
                         text-xs font-medium text-accent"
            >
              {item.period}
            </span>
            {item.current && (
              <span
                className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1
                           text-xs font-medium text-emerald-300"
              >
                Current
              </span>
            )}
          </div>

          <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-white">
            {item.role}
          </h3>

          <p
            className={`mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted ${
              isLeft ? 'md:justify-end' : ''
            }`}
          >
            <span className="font-medium text-white/80">{item.company}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/25" />
            {item.type}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            {item.description}
          </p>

          <ul className="mt-5 space-y-2.5">
            {item.highlights.map((point) => (
              <li
                key={point}
                className={`flex items-start gap-2.5 text-sm text-muted ${
                  isLeft ? 'md:flex-row-reverse md:text-right' : ''
                }`}
              >
                <Icon
                  name="check"
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </motion.div>
    </li>
  );
}
