import { motion, useReducedMotion } from 'framer-motion';

/**
 * Fade + rise on scroll into view. The workhorse of the whole page.
 *
 * Perf: only `opacity` and `transform` animate. An earlier version also
 * animated `filter: blur()`, which looks lovely but forces a full repaint of
 * every revealing element on every frame — with dozens of them firing during
 * a scroll, that was the single biggest source of dropped frames.
 *
 * @param {object}   props
 * @param {'up'|'down'|'left'|'right'|'none'} props.direction
 * @param {number}   props.delay     seconds
 * @param {number}   props.distance  px travelled
 * @param {boolean}  props.once      animate a single time (default true)
 * @param {string}   props.as        element tag to render
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  distance = 24,
  duration = 0.5,
  once = true,
  as = 'div',
  className = '',
  ...rest
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;

  const offset = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  }[direction];

  if (reduced) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: '-80px 0px -80px 0px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Parent that staggers its <Reveal>-like children.
 * Pair with `staggerItem` variants below.
 */
export function Stagger({
  children,
  className = '',
  delay = 0,
  gap = 0.05,
  once = true,
  ...rest
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-70px 0px -70px 0px' }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: reduced ? 0 : gap,
            delayChildren: reduced ? 0 : delay,
          },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};
