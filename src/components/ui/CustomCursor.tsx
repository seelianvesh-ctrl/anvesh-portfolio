import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "../../lib/motion";

export default function CustomCursor() {
  const reduce = usePrefersReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.28 });
  const ringY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.28 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [view, setView] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce || reduced) return;

    document.documentElement.classList.add("has-custom-cursor");
    setEnabled(true);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>("a, button, [data-cursor]")
        : null;
      const isView = target?.dataset.cursor === "view";
      setActive(Boolean(target));
      setView(Boolean(isView));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.span
        aria-hidden="true"
        className="portfolio-cursor portfolio-cursor-dot no-print"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.16 }}
      />
      <motion.span
        aria-hidden="true"
        className={`portfolio-cursor portfolio-cursor-ring no-print ${
          view ? "is-view" : active ? "is-active" : ""
        }`}
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0, scale: view ? 1.04 : 1 }}
        transition={{ type: "spring", stiffness: 340, damping: 28, mass: 0.3 }}
      >
        {view ? "View" : null}
      </motion.span>
    </>
  );
}
