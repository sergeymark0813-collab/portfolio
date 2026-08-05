import { useCallback, useRef } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Magnetic hover: the element drifts toward the pointer and springs back.
 * Returns a ref + handlers to spread on the element, and motion values to
 * bind to `style`.
 *
 * @param {number} strength how far the element travels (0–1 of pointer delta)
 * @param {number} radius   px padding around the element that still attracts
 */
export function useMagnetic({ strength = 0.35, radius = 0 } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const spring = { stiffness: 320, damping: 20, mass: 0.5 };
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const onPointerMove = useCallback(
    (event) => {
      if (reduced || event.pointerType === 'touch' || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);

      const limitX = rect.width / 2 + radius;
      const limitY = rect.height / 2 + radius;

      x.set(Math.max(-limitX, Math.min(limitX, relX)) * strength);
      y.set(Math.max(-limitY, Math.min(limitY, relY)) * strength);
    },
    [radius, reduced, strength, x, y]
  );

  const onPointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return {
    ref,
    handlers: { onPointerMove, onPointerLeave, onBlur: onPointerLeave },
    x: springX,
    y: springY,
  };
}
