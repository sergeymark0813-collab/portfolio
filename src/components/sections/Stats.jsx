import { motion } from 'framer-motion';
import Counter from '../ui/Counter';
import { Stagger, staggerItem } from '../ui/Reveal';
import { stats } from '../../data/stats';

export default function Stats() {
  return (
    <section aria-label="Career statistics" className="relative py-16 md:py-20">
      <div className="container-page">
        <Stagger
          className="ring-gradient group relative grid grid-cols-2 gap-px overflow-hidden rounded-[2rem]
                     border border-white/[0.07] bg-white/[0.06] lg:grid-cols-4"
          gap={0.1}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={staggerItem}
              className="relative bg-ink/70 px-6 py-10 text-center transition-colors duration-500
                         hover:bg-ink/40 md:px-8 md:py-14"
            >
              <span className="block text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-bold tracking-[-0.04em]">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="text-gradient tabular-nums"
                />
              </span>

              <span className="mt-3 block text-xs tracking-[0.16em] text-muted uppercase md:text-[0.78rem]">
                {stat.label}
              </span>

              {/* underline glow on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 bottom-0 h-px scale-x-0 bg-gradient-to-r
                           from-transparent via-accent to-transparent transition-transform duration-700
                           hover:scale-x-100"
              />
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
