import { motion } from 'framer-motion';

/**
 * Frosted card that lifts on hover and reveals a gradient hairline border.
 * `as={motion.article}`-friendly via the `as` prop.
 */
export default function GlassCard({
  children,
  className = '',
  hover = true,
  padded = true,
  ...rest
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -8 } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={[
        'ring-gradient group relative overflow-hidden rounded-3xl',
        // No backdrop-filter here on purpose: a large frosted card forces the
        // compositor to re-blur the page background on every scroll frame.
        'border border-white/[0.07] bg-surface/75',
        'shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]',
        'transition-shadow duration-500',
        hover ? 'hover:shadow-[0_40px_80px_-32px_rgba(59,130,246,0.35)]' : '',
        padded ? 'p-7 md:p-8' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {/* top edge light */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r
                   from-transparent via-white/25 to-transparent"
      />
      {children}
    </motion.div>
  );
}
