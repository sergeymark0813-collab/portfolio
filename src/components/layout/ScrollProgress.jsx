import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin gradient reading-progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left
                 bg-[linear-gradient(90deg,#3B82F6,#8B5CF6,#EC4899)]"
    />
  );
}
