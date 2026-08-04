import { motion } from 'framer-motion';
import { useMagnetic } from '../../hooks/useMagnetic';

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-medium ' +
  'whitespace-nowrap select-none transition-colors duration-300 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

const sizes = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-7 text-[0.95rem]',
  lg: 'h-14 px-9 text-base',
  icon: 'h-11 w-11',
};

const variants = {
  /** Filled blue→purple gradient with a soft outer glow */
  primary:
    'text-white shadow-[0_10px_40px_-12px_rgba(59,130,246,0.75)] ' +
    'bg-[linear-gradient(100deg,#3B82F6_0%,#6366F1_50%,#8B5CF6_100%)] ' +
    'hover:shadow-[0_16px_50px_-10px_rgba(139,92,246,0.85)]',
  /** Frosted glass with a hairline border */
  glass:
    'glass text-white/90 hover:text-white hover:border-white/20 ' +
    'hover:bg-white/[0.09] shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)]',
  /** Text-only */
  ghost: 'text-muted hover:text-white',
};

/**
 * Magnetic, animated button. Renders an <a> when `href` is supplied,
 * otherwise a <button>.
 */
export default function MagneticButton({
  children,
  href,
  variant = 'primary',
  size = 'md',
  strength = 0.3,
  className = '',
  icon = null,
  external = false,
  ...rest
}) {
  const { ref, handlers, x, y } = useMagnetic({ strength });

  const Tag = href ? motion.a : motion.button;
  const anchorProps = href
    ? {
        href,
        ...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {}),
      }
    : { type: rest.type ?? 'button' };

  return (
    <Tag
      ref={ref}
      {...anchorProps}
      {...handlers}
      style={{ x, y }}
      whileHover={{ scale: 1.045 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      {/* sheen sweep on hover */}
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        {/* Soft edges come from the gradient itself — a `blur()` filter here
            would keep a live render surface alive on every button. */}
        <span
          className="absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg]
                     bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.28),transparent)]
                     transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                     group-hover:translate-x-[320%]"
        />
      </span>

      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon}
      </span>
    </Tag>
  );
}
