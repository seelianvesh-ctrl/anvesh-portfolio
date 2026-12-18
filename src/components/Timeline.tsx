import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import { TIMELINE } from "../data";
import { useActiveIndex, usePrefersReducedMotion } from "../lib/motion";

/**
 * Career history as a dated ledger. The rule fills with the scroll and the
 * entry you are reading carries the lime marker.
 */
export default function Timeline() {
  const reduce = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { active, setRef } = useActiveIndex(TIMELINE.length, 0.44);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.8", "end 0.9"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="timeline" className="border-t border-hairline">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <SectionHeader
          folio="07"
          eyebrow="Professional History"
          title="Career Timeline"
          intro="A history of driving compound performance and growth across diverse sectors."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 hidden h-full w-px bg-hairline md:block"
          >
            <motion.span
              className="absolute inset-0 origin-top bg-lime"
              style={{ scaleY: reduce ? 1 : fill }}
            />
          </div>

          <ol ref={listRef} className="md:pl-14">
            {TIMELINE.map((entry, index) => {
              const isActive = active === index;
              return (
                <motion.li
                  key={entry.id}
                  ref={setRef(index)}
                  initial={reduce ? false : { y: 16, clipPath: "inset(0 0 100% 0 round 18px)" }}
                  whileInView={{ y: 0, clipPath: "inset(0 0 0 0 round 18px)" }}
                  viewport={{ once: true, margin: "-8% 0px -12% 0px" }}
                  transition={reduce ? { duration: 0 } : { duration: 0.68, delay: Math.min(index * 0.04, 0.16), ease: [0.22, 1, 0.36, 1] }}
                  className="portfolio-card relative grid gap-x-8 gap-y-4 p-5 sm:p-7 md:grid-cols-[10rem_1fr] md:p-8"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-14 top-[3.15rem] hidden h-2 w-2 -translate-x-1/2 rotate-45 transition-all duration-500 md:block ${
                      isActive
                        ? "scale-125 bg-lime"
                        : "bg-hairline"
                    }`}
                  />

                  <div className="flex flex-row items-baseline gap-3 md:flex-col md:items-start md:gap-1.5">
                    <p
                      className={`text-[0.75rem] font-semibold tracking-[0.01em] transition-colors duration-300 tnum ${
                        isActive ? "text-ink" : "text-muted-ink"
                      }`}
                    >
                      {entry.period}
                    </p>
                    <p className="font-mono text-[11px] tracking-[0.06em] text-muted-ink">
                      {entry.location}
                    </p>
                  </div>

                  <div className="max-w-[60rem]">
                    <h3 className="font-serif text-[1.3rem] font-medium leading-snug text-ink md:text-[1.55rem]">
                      {entry.role}
                    </h3>
                    <p className="mt-1 font-body text-[0.98rem] italic text-muted-ink">
                      {entry.company}
                    </p>

                    <ul className="mt-5 flex flex-col gap-3">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-baseline gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-ink/15"
                          />
                          <p className="font-body text-[0.97rem] leading-relaxed text-ink/90">
                            {highlight}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
