import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import { EASE_OUT, usePrefersReducedMotion } from "../lib/motion";

const STEPS = [
  {
    number: "01",
    title: "Diagnose the business objective",
    description:
      "Before reviewing ad consoles, we align media targets directly with bottom-line profitability. We define core constraints: is the primary bottleneck raw lead-flow, conversion friction, checkout dropout, or returning cohort volume?",
  },
  {
    number: "02",
    title: "Map funnel leakage",
    description:
      "Using GA4, GTM tracking audits, and custom database events, we trace the precise user journey. We pinpoint exact dropout percentages across search, landing pages, interactive funnels, cart checkouts, and CRM campaigns.",
  },
  {
    number: "03",
    title: "Clean the measurement layer",
    description:
      "Platform numbers are often highly overstated due to self-serving attribution models. We establish strict first-party measurement clarity and perform attribution clean-up and incrementality testing to map actual customer lifecycles.",
  },
  {
    number: "04",
    title: "Rebuild channel structure",
    description:
      "We reconstruct digital campaign setups across Google, Meta, CRM, and payments. We isolate retention from net-new prospecting, prevent duplicate bidder overlap, and restructure bidding around proved incremental lift.",
  },
  {
    number: "05",
    title: "Create weekly operating decisions",
    description:
      "Growth is not a one-time set-and-forget task. We establish clear weekly operational routines, analyzing ad-hoc cohort metrics, creative hook fatigue, and budget flows to ensure continuous, high-efficiency media scale.",
  },
];

export default function OperatingSystem() {
  const reduce = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="operating-system" className="blueprint-section border-t border-hairline-dark bg-deep-charcoal text-cream">
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <SectionHeader
          folio="05"
          eyebrow="Operating System / Five Cumulative Phases"
          title="The Growth Blueprint"
          intro="A practical sequence for finding the bottleneck, improving the measurement layer and deciding what the evidence supports next."
          tone="dark"
        />

        <div className="blueprint-panel mt-11 sm:mt-14">
          <div className="blueprint-panel-heading">
            <div>
              <p className="eyebrow text-lime">The work builds in sequence</p>
              <h3 className="mt-3 text-[clamp(1.3rem,2.5vw,2rem)] font-semibold leading-tight tracking-[-0.055em] text-cream">
                Diagnose. Prove. Improve. Repeat.
              </h3>
            </div>
            <p className="blueprint-panel-intro">
              Selecting a phase highlights its place in the plan; it does not imply a guaranteed outcome.
            </p>
          </div>

          <div className="blueprint-progress-wrap" aria-hidden="true">
            <div className="blueprint-progress-track">
              <span
                className="blueprint-progress-fill"
                style={{ width: `${(activeIndex / (STEPS.length - 1)) * 100}%` }}
              />
            </div>
          </div>

          <ol className="blueprint-steps" aria-label="Five cumulative growth phases">
            {STEPS.map((step, index) => {
              const isSelected = activeIndex === index;
              const isIncluded = index <= activeIndex;
              return (
                <motion.li
                  key={step.number}
                  className={`blueprint-step ${isSelected ? "is-selected" : ""} ${isIncluded ? "is-included" : ""}`}
                  initial={reduce ? false : { y: 14, opacity: 1, clipPath: "inset(0 0 100% 0 round 18px)" }}
                  whileInView={{ y: 0, opacity: 1, clipPath: "inset(0 0 0 0 round 18px)" }}
                  viewport={{ once: true, margin: "-6% 0px -8% 0px" }}
                  transition={reduce ? { duration: 0 } : { duration: 0.56, ease: EASE_OUT, delay: index * 0.045 }}
                >
                  <button
                    type="button"
                    className="blueprint-step-button"
                    aria-pressed={isSelected}
                    aria-label={`Phase ${step.number}: ${step.title}${isIncluded ? ", included up to the selected phase" : ", later in the sequence"}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="blueprint-step-number">{step.number}</span>
                    <span className="blueprint-step-copy">
                      <span className="blueprint-stage">Phase {step.number}</span>
                      <strong role="heading" aria-level={4}>{step.title}</strong>
                      <span>{step.description}</span>
                    </span>
                    <span className="blueprint-step-status" aria-hidden="true">
                      {isSelected ? "Selected" : isIncluded ? "In sequence" : "Next"}
                    </span>
                  </button>
                  {index < STEPS.length - 1 && <ArrowRight className="blueprint-step-arrow" aria-hidden="true" />}
                </motion.li>
              );
            })}
          </ol>

          <p className="blueprint-status" aria-live="polite" aria-atomic="true">
            Phase {STEPS[activeIndex].number} of {STEPS.length}: {STEPS[activeIndex].title}
          </p>
          <p className="blueprint-cumulative-note">
            All five phases stay visible. Earlier steps remain part of the system as the focus moves forward.
          </p>
        </div>
      </div>
    </section>
  );
}
