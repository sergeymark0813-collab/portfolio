import { motion } from 'framer-motion';
import Icon from '../ui/Icon';
import LazyImage from '../ui/LazyImage';
import SectionHeading from '../ui/SectionHeading';
import { Stagger, staggerItem } from '../ui/Reveal';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="section-pad relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-96
                   bg-[radial-gradient(55%_50%_at_50%_50%,rgba(59,130,246,0.12),transparent_70%)]"
      />

      <div className="container-page">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Testimonials"
          title="What people say"
          highlight="after working with me"
          description="Feedback from product managers, founders and designers I’ve shipped alongside."
        />

        <Stagger className="mt-20 grid gap-6 md:grid-cols-2 lg:mt-24" gap={0.09}>
          {testimonials.map((item) => (
            <motion.figure
              key={item.id}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
              className="ring-gradient group relative flex h-full flex-col overflow-hidden
                         rounded-[1.75rem] border border-white/[0.07] bg-surface/75 p-8
                         transition-shadow duration-300 md:p-9
                         hover:shadow-[0_40px_80px_-40px_rgba(139,92,246,0.55)]"
            >
              {/* quote mark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-7 font-serif text-[6rem] leading-none
                           text-white/[0.05] transition-colors duration-300 group-hover:text-white/[0.09]"
              >
                &rdquo;
              </span>

              <Stars rating={item.rating} />

              <blockquote className="relative mt-5 flex-1 text-[0.98rem] leading-relaxed text-white/80">
                {item.quote}
              </blockquote>

              <figcaption className="relative mt-7 flex items-center gap-4 border-t border-white/[0.07] pt-6">
                <LazyImage
                  src={item.avatar}
                  alt=""
                  width={96}
                  height={96}
                  className="h-12 w-12 shrink-0 rounded-full ring-1 ring-white/10"
                />
                <span>
                  <span className="block text-sm font-semibold text-white">
                    {item.name}
                  </span>
                  <span className="block text-xs text-muted">
                    {item.role} · {item.company}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Stars({ rating }) {
  return (
    <div
      className="relative flex items-center gap-1"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.08 * i,
            type: 'spring',
            stiffness: 320,
            damping: 18,
          }}
          className={i < rating ? 'text-amber-300' : 'text-white/15'}
        >
          <Icon
            name="star"
            className="h-4 w-4"
            style={{ fill: i < rating ? 'currentColor' : 'none' }}
          />
        </motion.span>
      ))}
    </div>
  );
}
