import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import { TIMELINE } from "../data";
import { EASE_OUT, useActiveIndex, usePrefersReducedMotion } from "../lib/motion";

const CHRONOLOGICAL_TIMELINE = [...TIMELINE].reverse();
const CAREER_STAGE_LABELS = ["Foundation", "Scale", "Systems", "First-party", "Present"] as const;

/** Career milestones read oldest to newest, with the complete role history below. */
export default function Timeline() {
  const reduce = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const { active, setRef } = useActiveIndex(CHRONOLOGICAL_TIMELINE.length, 0.44);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.8", "end 0.9"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = Number((event.target as HTMLElement).getAttribute("data-career-step"));
    let next = Number.isInteger(current) ? current : spotlightIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (next + 1) % CHRONOLOGICAL_TIMELINE.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (next - 1 + CHRONOLOGICAL_TIMELINE.length) % CHRONOLOGICAL_TIMELINE.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = CHRONOLOGICAL_TIMELINE.length - 1;
    setSpotlightIndex(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-career-step]")[next]?.focus();
  };

  const spotlight = CHRONOLOGICAL_TIMELINE[spotlightIndex];
  const activeEntry = CHRONOLOGICAL_TIMELINE[active] ?? CHRONOLOGICAL_TIMELINE[0];

  return (
    <section id="timeline" className="career-section border-t border-hairline-dark bg-deep-charcoal text-cream">
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <SectionHeader
          folio="07"
          eyebrow="Professional History / Chronological"
          title="A career built in sequence."
          intro="From early financial-services experience to performance marketing and independent growth consulting; role dates are shown in order."
          tone="dark"
        />

        <div className={`career-spotlight career-stage-${spotlight.id}`}>
          <div className="career-spotlight-header">
            <p className="eyebrow text-lime">Career arc <span aria-hidden="true">/</span> first role → present</p>
            <span className="career-spotlight-index" aria-live="polite" aria-atomic="true">
              {String(spotlightIndex + 1).padStart(2, "0")} / {String(CHRONOLOGICAL_TIMELINE.length).padStart(2, "0")}
            </span>
          </div>
          <div className="career-spotlight-content" aria-live="polite" aria-atomic="true">
            <p className="career-spotlight-period">{spotlight.period}</p>
            <h3>{spotlight.company}</h3>
            <p className="career-spotlight-role">{spotlight.role}</p>
            <p className="career-spotlight-highlight">{spotlight.highlights[0]}</p>
            <p className="career-spotlight-location">{spotlight.location}</p>
          </div>
          <div className="career-spotlight-decoration" aria-hidden="true">
            <span className="career-orbit career-orbit-one" />
            <span className="career-orbit career-orbit-two" />
            <span className="career-orbit-dot" />
          </div>
          <div className="career-step-selector" role="group" aria-label="Choose a career milestone" onKeyDown={handleStageKeyDown}>
            {CHRONOLOGICAL_TIMELINE.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                data-career-step={index}
                aria-pressed={spotlightIndex === index}
                onClick={() => setSpotlightIndex(index)}
                className="career-step-button"
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{CAREER_STAGE_LABELS[index]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="career-ledger-heading mt-12 flex items-end justify-between gap-6 sm:mt-16">
          <div>
            <p className="eyebrow text-lime">Full employment chronology</p>
            <h3 className="mt-3 text-[clamp(1.5rem,3vw,2.6rem)] font-semibold leading-tight tracking-[-0.06em] text-cream">
              Roles, dates and contributions.
            </h3>
          </div>
          <span className="hidden font-mono text-[0.66rem] uppercase tracking-[0.14em] text-white/55 md:block">Oldest → newest</span>
        </div>

        <div className="career-timeline-layout mt-7">
          <aside className="career-timeline-visual" aria-label="Career timeline portrait">
            <motion.figure
              className="career-sticky-photo"
              initial={reduce ? false : { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0 round 22px)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0 round 22px)" }}
              viewport={{ once: true, margin: "-8% 0px -12% 0px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.76, ease: EASE_OUT }}
            >
              <img
                src="/anvesh-seeli.jpg"
                alt="Anvesh Seeli in a navy suit"
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
                className="career-sticky-photo-image"
              />
              <span className="career-sticky-photo-shade" aria-hidden="true" />
              <span className="career-sticky-photo-orbit" aria-hidden="true" />
              <div className="career-sticky-photo-topline" aria-hidden="true">
                <span>Career / in motion</span>
                <span>{String(active + 1).padStart(2, "0")} / {String(CHRONOLOGICAL_TIMELINE.length).padStart(2, "0")}</span>
              </div>
              <motion.figcaption
                key={activeEntry.id}
                className="career-sticky-photo-caption"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.28, ease: EASE_OUT }}
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="career-sticky-photo-kicker">Milestone in view</span>
                <strong>{activeEntry.company}</strong>
                <span>{activeEntry.period}</span>
              </motion.figcaption>
            </motion.figure>
          </aside>

          <div className="career-ledger relative">
            <div aria-hidden="true" className="career-ledger-rail hidden md:block">
              <motion.span className="career-ledger-fill" style={{ scaleY: reduce ? 1 : fill }} />
            </div>
            <ol ref={listRef} className="career-ledger-list md:pl-14">
              {CHRONOLOGICAL_TIMELINE.map((entry, index) => {
                const isActive = active === index;
                return (
                  <motion.li
                    key={entry.id}
                    ref={setRef(index)}
                    initial={reduce ? false : { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0 round 22px)" }}
                    whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0 round 22px)" }}
                    viewport={{ once: true, margin: "-8% 0px -12% 0px" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.64, delay: Math.min(index * 0.04, 0.16), ease: EASE_OUT }}
                    className={`career-ledger-card ${isActive ? "is-active" : ""}`}
                  >
                    <span aria-hidden="true" className="career-ledger-marker" />
                    <div className="career-ledger-date">
                      <p>{entry.period}</p>
                      <p>{entry.location}</p>
                    </div>
                    <div className="career-ledger-copy">
                      <h4>{entry.role}</h4>
                      <p className="career-ledger-company">{entry.company}</p>
                      <ul>
                        {entry.highlights.map((highlight) => (
                          <li key={highlight}><span aria-hidden="true" />{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
