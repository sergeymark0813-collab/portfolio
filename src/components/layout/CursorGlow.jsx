import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useHasPointer } from '../../hooks/useMediaQuery';

const SIZE = 760; // px — the glow is a fixed-size layer we simply move around

/**
 * Large soft gradient that trails the cursor.
 *
 * Perf note: the gradient itself is static and the element is moved with a
 * transform, so the browser only re-composites an existing layer instead of
 * repainting a full-viewport background on every pointer move.
 */
export default function CursorGlow() {
  const hasPointer = useHasPointer();
  const reduced = useReducedMotion();
  const enabled = hasPointer && !reduced;

  const x = useMotionValue(-SIZE);
  const y = useMotionValue(-SIZE);

  const spring = { stiffness: 140, damping: 24, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (!enabled) return;

    let queued = false;
    let lastX = 0;
    let lastY = 0;

    const flush = () => {
      queued = false;
      x.set(lastX - SIZE / 2);
      y.set(lastY - SIZE / 2);
    };

    const onMove = (event) => {
      lastX = event.clientX;
      lastY = event.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(flush);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: sx,
        y: sy,
        width: SIZE,
        height: SIZE,
        willChange: 'transform',
        background:
          'radial-gradient(circle closest-side, rgba(99,102,241,0.16), rgba(139,92,246,0.07) 45%, transparent 72%)',
      }}
      className="pointer-events-none fixed top-0 left-0 z-0 hidden rounded-full lg:block"
    />
  );
}
