import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import Mark from "./ui/Mark";
import { CASE_STUDIES } from "../data";
import type { CaseStudy } from "../types";
import { DUR, EASE_OUT, EASE_IO, track, usePrefersReducedMotion } from "../lib/motion";

const PROJECT_PERIODS: Record<string, string> = {
  dominos: "Aug 2021 – Mar 2023",
  mars: "May 2025 – Feb 2026",
  brane: "Mar 2024 – Feb 2025",
};

/**
 * Selected work, set as a case ledger.
 *
 * Every case file stays in the document at all times — collapsing only changes
 * height — so the full detail is readable by crawlers and assistive tech, and
 * the plus/minus is drawn by hand rather than borrowed from an icon set.
 */
export default function SelectedWork() {
  // Every case file starts closed: the mark then reads "+" on every row, which
  // is the actual invitation to open one. Starting with a row expanded showed a
  // "−" before the visitor had done anything.
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (study: CaseStudy) => {
    setOpenId((current) => {
      const next = current === study.id ? null : study.id;
      if (next) track("case_study_open", { project: study.title });
      return next;
    });
  };

  return (
    <section id="work" className="border-t border-hairline">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <SectionHeader
          folio="04"
          eyebrow="Selected Work"
          title="Case Studies & Strategic Outcomes"
          intro="Click any project row to expand details including tools, interventions, and exact mathematical outcomes."
        />

        <div id="case-studies-accordion" className="mt-11 grid gap-4 md:grid-cols-2">
          {CASE_STUDIES.map((study, index) => (
            <CaseRow
              key={study.id}
              study={study}
              index={index}
              isOpen={openId === study.id}
              onToggle={() => toggle(study)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseRow({
  study,
  index,
  isOpen,
  onToggle,
}: {
  study: CaseStudy;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const reduce = usePrefersReducedMotion();
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, { stiffness: 180, damping: 24, mass: 0.35 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 180, damping: 24, mass: 0.35 });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateXTarget.set((0.5 - y) * 2.8);
    rotateYTarget.set((x - 0.5) * 2.8);
  };
  const onPointerLeave = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
  };

  return (
    <motion.article
      data-cursor="view"
      initial={reduce ? false : { y: 16, clipPath: "inset(0 0 100% 0 round 18px)" }}
      whileInView={{ y: 0, clipPath: "inset(0 0 0 0 round 18px)" }}
      viewport={{ once: true, margin: "-5% 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.72, delay: Math.min(index * 0.05, 0.2), ease: EASE_OUT }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className="portfolio-card group relative overflow-hidden p-0 transition-shadow duration-300 hover:shadow-[0_24px_64px_-36px_rgba(28,28,28,0.32)]"
    >
      <button
        type="button"
        id={`case-study-trigger-${study.id}`}
        aria-expanded={isOpen}
        aria-controls={`case-study-details-${study.id}`}
        onClick={onToggle}
        className="relative flex w-full cursor-pointer flex-col p-5 text-left sm:p-6"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
        <span className="flex w-full items-start justify-between gap-4">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-muted-ink">
            {String(index + 1).padStart(2, "0")} / {study.subtitle}
          </span>
          <Mark open={isOpen} />
        </span>
        <span className="mt-5 block text-[1.35rem] font-semibold leading-tight tracking-[-0.055em] text-ink sm:text-[1.55rem]">
          {study.title}
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] font-medium text-muted-ink">
          <span>{study.subtitle}</span>
          {PROJECT_PERIODS[study.id] && <span aria-label="Role period">· {PROJECT_PERIODS[study.id]}</span>}
        </span>
        <span className="mt-5 block w-full border-t border-hairline pt-4 text-[0.82rem] leading-relaxed text-ink">
          {study.outcomes[0]}
        </span>
        <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] font-semibold text-ink">
          {isOpen ? "Collapse Details" : "Expand Details"}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </button>

      <motion.div
        id={`case-study-details-${study.id}`}
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                height: { duration: 0.52, ease: EASE_IO },
                opacity: { duration: isOpen ? 0.4 : 0.2, ease: EASE_OUT },
              }
        }
        className="portfolio-collapse-panel overflow-hidden"
        aria-hidden={!isOpen}
      >
        <div className="grid gap-x-10 gap-y-8 px-5 pb-6 sm:px-6 lg:grid-cols-2">
          {/* left column — brief */}
          <div className="flex flex-col gap-7">
            <Field label="Context & Objective">
              <p className="font-body text-[0.98rem] leading-relaxed text-ink">
                {study.context}
              </p>
            </Field>

            <Field label="Scope of Engagement">
              <ul className="flex flex-col">
                {study.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 border-b border-hairline py-2.5 last:border-b-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.45em] h-[5px] w-[5px] shrink-0 rotate-45 bg-terracotta/70"
                    />
                    <span className="font-body text-[0.9rem] leading-snug text-muted-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Technical Stack & Core Tools">
              <div className="flex flex-wrap gap-2">
                {study.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-ink transition-colors duration-300 hover:border-terracotta hover:text-terracotta"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Field>
          </div>

          {/* right column — work and result */}
          <div className="flex flex-col gap-7">
            <Field label="Strategic Interventions">
              <ol className="flex flex-col gap-5">
                {study.interventions.map((item, i) => (
                  <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-4">
                    <span className="font-serif text-[1.6rem] leading-none text-terracotta/35 tnum">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-body text-[0.99rem] leading-relaxed text-ink">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </Field>

            <div className="dark-band rounded-[18px] bg-deep-charcoal px-5 py-6 text-white sm:px-6">
              <p className="eyebrow text-white/70">Measurable Outcomes</p>
              <ul className="mt-5 flex flex-col gap-4">
                {study.outcomes.map((item, i) => (
                  <li key={item} className="flex gap-4">
                    <motion.span
                      aria-hidden="true"
                      className="mt-1 w-[2px] shrink-0 origin-top bg-lime"
                      initial={false}
                      animate={{ scaleY: isOpen ? 1 : 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              duration: 0.5,
                              delay: isOpen ? 0.18 + i * 0.07 : 0,
                              ease: EASE_OUT,
                            }
                      }
                      style={{ alignSelf: "stretch" }}
                    />
                    <p className="font-body text-[0.97rem] leading-relaxed text-cream">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="eyebrow">{label}</p>
      {children}
    </div>
  );
}
