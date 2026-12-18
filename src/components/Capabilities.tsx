import { useState } from "react";
import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import Mark from "./ui/Mark";
import { EASE_IO, EASE_OUT, usePrefersReducedMotion } from "../lib/motion";

const CAPABILITIES = [
  {
    title: "Performance Marketing",
    subtitle: "Scalable Execution & Governance",
    description:
      "Directing high-budget media operations with a focus on margin preservation and strict target acquisition costs across global social and programmatic networks.",
    items: [
      "Google Ads (Search, Shopping, Performance Max)",
      "YouTube Ads & Programmatic Media",
      "Meta Ads Manager (Facebook, Instagram)",
      "Universal App Campaigns (UAC)",
      "Affiliate & Performance Networks",
      "Influencer-driven Performance Campaigns",
      "Cross-channel Budget Governance",
    ],
  },
  {
    title: "Measurement & Analytics",
    subtitle: "Attribution & Mathematical Proof",
    description:
      "Establishing reliable single sources of truth by auditing the tracking layer and proving net-new acquisition via scientific incrementality models.",
    items: [
      "Analytics & Tracking Architecture",
      "Marketing Measurement Systems",
      "SQL-based Cohort & Retention Analysis",
      "Power BI & Executive Dashboard Design",
      "Mobile Measurement Partners (Singular, MMP)",
      "Geo-Incrementality & Lift Testing",
      "Marketing-Mix Modeling (MMM)",
    ],
  },
  {
    title: "Growth & Social Commerce",
    subtitle: "Funnel Engineering & Lifecycle",
    description:
      "Converting passive awareness into transaction-ready first-party databases through interactive product-led funnels and lifestyle integrations.",
    items: [
      "Go-To-Market (GTM) Strategy & Execution",
      "Cost-per-Acquisition (CAC) Optimization",
      "CRM, MoEngage & Lifecycle Marketing",
      "Sampling-led Customer Acquisition",
      "Instagram Shop & Social Commerce Checkout",
      "Payment-partner Campaigns (GPay, Paytm)",
      "Cross-functional Squad Orchestration",
    ],
  },
];

export default function Capabilities() {
  const reduce = usePrefersReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="capabilities" className="border-t border-hairline-dark bg-deep-charcoal text-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <SectionHeader
          folio="03"
          eyebrow="Capabilities"
          title="A structured framework for growth."
          tone="dark"
        />

        <div className="mt-11 flex flex-col gap-3" id="capabilities-list">
          {CAPABILITIES.map((capability, index) => {
            const isOpen = openIndex === index;
            const panelId = `capability-panel-${index}`;
            return (
              <motion.article
                key={capability.title}
                id={`capability-${index}`}
                className="portfolio-card overflow-hidden"
                initial={reduce ? false : { clipPath: "inset(0 0 100% 0 round 18px)", y: 14 }}
                whileInView={{ clipPath: "inset(0 0 0 0 round 18px)", y: 0 }}
                viewport={{ once: true, margin: "-6% 0px -10% 0px" }}
                transition={reduce ? { duration: 0 } : { duration: 0.66, delay: index * 0.06, ease: EASE_OUT }}
              >
                <button
                  type="button"
                  id={`capability-trigger-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((current) => current === index ? null : index)}
                  className="group flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-7 sm:py-6"
                >
                  <span className="text-[0.72rem] font-semibold tracking-[0.08em] text-muted-ink tnum">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[1.2rem] font-semibold leading-tight tracking-[-0.055em] text-ink sm:text-[1.55rem]">
                      {capability.title}
                    </span>
                    <span className="mt-1.5 block text-[0.76rem] font-medium text-muted-ink">
                      {capability.subtitle}
                    </span>
                  </span>
                  <span className="hidden text-[0.72rem] font-medium text-muted-ink sm:block">
                    {isOpen ? "Close" : "Explore"}
                  </span>
                  <Mark open={isOpen} />
                </button>

                <motion.div
                  id={panelId}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={reduce ? { duration: 0 } : { height: { duration: 0.5, ease: EASE_IO }, opacity: { duration: isOpen ? 0.32 : 0.18 } }}
                  className="portfolio-collapse-panel overflow-hidden"
                  aria-hidden={!isOpen}
                >
                  <div className="border-t border-hairline px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
                    <p className="max-w-[880px] text-[0.94rem] leading-relaxed text-muted-ink sm:text-[1rem]">
                      {capability.description}
                    </p>
                    <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                      {capability.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 border-t border-hairline/70 py-3 text-[0.86rem] leading-relaxed text-ink"
                        >
                          <span className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-ink/15" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
