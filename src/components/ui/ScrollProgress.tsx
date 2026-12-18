import { motion, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "../../lib/motion";

/**
 * Reading progress: a 2px lime hairline pinned to the top of the viewport.
 * Driven by a motion value, so it never triggers a React render.
 */
export default function ScrollProgress() {
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-lime no-print"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}
