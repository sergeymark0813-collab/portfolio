import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';

/**
 * Counts up from 0 to `value` the first time it scrolls into view.
 *
 * Perf note: the running number lives in a MotionValue, so the DOM text is
 * patched directly instead of re-rendering React ~60 times a second.
 */
export default function Counter({
  value,
  duration = 2,
  suffix = '',
  prefix = '',
  className = '',
  decimals = 0,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduced = useReducedMotion();

  const count = useMotionValue(reduced ? value : 0);
  const text = useTransform(count, (latest) => {
    const formatted = Number(latest).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return `${prefix}${formatted}${suffix}`;
  });

  useEffect(() => {
    if (!inView || reduced) return;

    const controls = animate(count, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });

    return () => controls.stop();
  }, [count, duration, inView, reduced, value]);

  return (
    <span ref={ref} className={className}>
      <motion.span aria-hidden="true">{text}</motion.span>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
    </span>
  );
}
