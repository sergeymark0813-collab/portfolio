import { motion } from 'framer-motion';
import Icon from '../ui/Icon';
import SectionHeading from '../ui/SectionHeading';
import { Stagger, staggerItem } from '../ui/Reveal';
import { services } from '../../data/services';

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-pad relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px
                   bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="How I can help"
          highlight="your team ship faster"
          description="Whether you need a full product frontend or a single tricky interface built right."
        />

        <Stagger className="mt-20 grid gap-6 md:grid-cols-2 lg:mt-24" gap={0.09}>
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              variants={staggerItem}
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
              className="ring-gradient group relative overflow-hidden rounded-[1.75rem]
                         border border-white/[0.07] bg-surface/75 p-8
                         transition-shadow duration-300 md:p-10
                         hover:shadow-[0_44px_90px_-42px_rgba(99,102,241,0.55)]"
            >
              {/* index watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-4 text-[7rem] leading-none
                           font-bold text-white/[0.025] transition-all duration-400
                           group-hover:text-white/[0.05]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* hover wash */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_0%,rgba(59,130,246,0.14),transparent_65%)]
                           opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <span
                className="relative grid h-14 w-14 place-items-center rounded-2xl
                           bg-gradient-to-br from-accent/25 to-accent-2/25 text-white ring-1 ring-white/10
                           transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]"
              >
                <Icon name={service.icon} className="h-6 w-6" />
              </span>

              <h3 className="relative mt-7 text-xl font-semibold tracking-[-0.02em] text-white md:text-2xl">
                {service.title}
              </h3>

              <p className="relative mt-3 text-sm leading-relaxed text-muted md:text-[0.97rem]">
                {service.description}
              </p>

              <ul className="relative mt-7 flex flex-wrap gap-2.5">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 rounded-full border border-white/[0.08]
                               bg-white/[0.04] px-3.5 py-1.5 text-xs text-muted
                               transition-colors duration-300 group-hover:text-white/80"
                  >
                    <Icon name="check" className="h-3.5 w-3.5 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
