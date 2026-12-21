import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { scrollToSection, usePrefersReducedMotion } from "../../lib/motion";
import { useActiveSection } from "../../lib/scroll";
import type { SitePage } from "../../lib/pages";

/**
 * Chapter rail.
 *
 * A column of ticks in the right gutter — the same words the navigation uses,
 * kept as a quiet index rather than a second menu. Labels only appear on
 * hover/focus, so the rail never sits on top of the reading column.
 */
type Chapter = { id: string; label: string };

const CHAPTERS_BY_PAGE: Record<SitePage, Chapter[]> = {
  home: [
    { id: "work", label: "Selected work" },
    { id: "case-stack-start", label: "Case studies" },
    { id: "services", label: "Services" },
    { id: "growth-notes", label: "Insights" },
    { id: "contact", label: "Contact" },
  ],
  about: [
    { id: "about-anvesh-seeli", label: "Profile" },
    { id: "about", label: "Approach" },
    { id: "timeline", label: "Timeline" },
    { id: "credentials", label: "Credentials" },
  ],
  services: [
    { id: "capabilities", label: "Capabilities" },
    { id: "operating-system", label: "Approach" },
    { id: "services", label: "Services" },
    { id: "faq", label: "FAQs" },
  ],
};

export default function ChapterRail({ page }: { page: SitePage }) {
  const reduce = usePrefersReducedMotion();
  const active = useActiveSection();
  const chapters = CHAPTERS_BY_PAGE[page];
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextVisible = latest > 320;
    if (visibleRef.current === nextVisible) return;
    visibleRef.current = nextVisible;
    setVisible(nextVisible);
  });

  useEffect(() => {
    const initialVisible = scrollY.get() > 320;
    visibleRef.current = initialVisible;
    setVisible(initialVisible);
  }, [scrollY]);

  return (
    <nav
      aria-label="Page sections"
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-700 xl:flex no-print ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {chapters.map((chapter) => {
        const isActive = active === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollToSection(chapter.id)}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex h-3.5 w-9 cursor-pointer items-center justify-end"
          >
            <span className="sr-only">{chapter.label} section</span>

            <motion.span
              className={`block h-px ${
                isActive
                  ? "bg-lime"
                  : "bg-muted-ink/35 group-hover:bg-muted-ink/70 group-focus-visible:bg-ink"
              }`}
              animate={{ width: isActive ? 26 : 12 }}
              transition={
                reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              }
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-1/2 translate-x-1 -translate-y-1/2 whitespace-nowrap border border-hairline bg-paper px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            >
              {chapter.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
