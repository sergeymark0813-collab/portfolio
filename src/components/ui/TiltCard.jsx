import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

const GLARE = 460; // px — fixed-size highlight layer we translate around

/**
 * 3D tilt card with a pointer-tracking specular highlight.
 * Falls back to a plain card when the user prefers reduced motion.
 *
 * Perf: both the tilt and the glare are driven purely by `transform`. The
 * glare used to be a `radial-gradient` rebuilt from the pointer position on
 * every move, which repainted the whole card each time; now it is a static
 * gradient on a fixed-size layer that simply gets translated.
 */
export default function TiltCard({
  children,
  className = '',
  max = 9,
  scale = 1.02,
  glare = true,
  ...rest
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  // normalised pointer position (0–1) for the tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  // raw pixel position for the glare
  const gx = useMotionValue(-GLARE);
  const gy = useMotionValue(-GLARE);

  const spring = { stiffness: 180, damping: 20, mass: 0.5 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const sgx = useSpring(gx, spring);
  const sgy = useSpring(gy, spring);

  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);

  const frame = useRef(0);

  function handlePointerMove(event) {
    if (reduced || !ref.current) return;
    if (frame.current) return; // coalesce to one update per animation frame

    const { clientX, clientY } = event;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;

      px.set(localX / rect.width);
      py.set(localY / rect.height);
      gx.set(localX - GLARE / 2);
      gy.set(localY - GLARE / 2);
    });
  }

  function reset() {
    px.set(0.5);
    py.set(0.5);
  }

  if (reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ scale }}
      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
      className={`relative [perspective:1200px] ${className}`}
      {...rest}
    >
      {children}

      {glare && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]
                     opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <motion.span
            style={{
              x: sgx,
              y: sgy,
              width: GLARE,
              height: GLARE,
              willChange: 'transform',
              background:
                'radial-gradient(circle closest-side, rgba(255,255,255,0.13), transparent 100%)',
            }}
            className="absolute top-0 left-0 block rounded-full"
          />
        </span>
      )}
    </motion.div>
  );
}
