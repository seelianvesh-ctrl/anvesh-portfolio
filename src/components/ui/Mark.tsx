import { motion } from "motion/react";
import { EASE_OUT, usePrefersReducedMotion } from "../../lib/motion";

/** Springing plus mark shared by work cards, capability rows and FAQ items. */
export default function Mark({ open }: { open: boolean }) {
  const reduce = usePrefersReducedMotion();

  return (
    <span
      aria-hidden="true"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/[0.09] bg-white text-ink transition-colors duration-200 group-hover:border-ink group-hover:bg-lime sm:h-11 sm:w-11"
    >
      <motion.span
        className="block text-[1.45rem] font-normal leading-none"
        initial={false}
        animate={{ rotate: open ? 45 : 0 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 24, ease: EASE_OUT }}
      >
        +
      </motion.span>
    </span>
  );
}
