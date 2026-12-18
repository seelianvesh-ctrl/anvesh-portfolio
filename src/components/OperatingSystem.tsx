import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import { DUR, EASE_OUT, usePrefersReducedMotion } from "../lib/motion";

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

  return (
    <section id="operating-system" className="border-t border-hairline bg-band">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <SectionHeader
          folio="05"
          eyebrow="Operating System"
          title="The Growth Blueprint"
          intro="I implement a five-phase logical protocol to identify bottlenecked conversion paths, eliminate redundant ad expenditures, and conduct attribution clean-up and incrementality testing."
        />

        <div className="relative mt-12 xl:mt-14">
          <motion.span
            aria-hidden="true"
            className="process-connector absolute left-[9%] right-[9%] top-[27px] hidden h-px origin-left bg-ink/15 xl:block"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, ease: EASE_OUT }}
          />

          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {STEPS.map((step, index) => (
              <motion.li
                key={step.number}
                initial={reduce ? false : { y: 18, clipPath: "inset(0 0 100% 0 round 18px)" }}
                whileInView={{ y: 0, clipPath: "inset(0 0 0 0 round 18px)" }}
                viewport={{ once: true, margin: "-6% 0px -8% 0px" }}
                transition={reduce ? { duration: 0 } : { duration: DUR.base, ease: EASE_OUT, delay: index * 0.055 }}
                className="portfolio-card relative z-[1] flex min-h-[260px] flex-col p-5 sm:p-6"
              >
                <div className="mb-7 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-black/[0.08] bg-white text-[0.72rem] font-semibold text-ink tnum">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-hairline xl:hidden" />
                  <span className="hidden h-2.5 w-2.5 rounded-full bg-lime ring-1 ring-ink/15 xl:block" aria-hidden="true" />
                </div>
                <h3 className="text-[1.04rem] font-semibold leading-snug tracking-[-0.045em] text-ink sm:text-[1.12rem]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-muted-ink">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
