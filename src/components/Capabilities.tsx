import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import Mark from "./ui/Mark";
import { EASE_IO, EASE_OUT, usePrefersReducedMotion } from "../lib/motion";

const CAPABILITIES = [
  {
    stage: "Acquire",
    title: "Performance Marketing",
    subtitle: "Scalable execution & governance",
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
    stage: "Prove",
    title: "Measurement & Analytics",
    subtitle: "Attribution & mathematical proof",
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
    stage: "Reinvest",
    title: "Growth & Social Commerce",
    subtitle: "Funnel engineering & lifecycle",
    description:
      "Converting passive awareness into transaction-ready first-party databases through interactive product-led funnels and lifecycle integrations.",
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
] as const;

export default function Capabilities() {
  const reduce = usePrefersReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="capabilities" className="capabilities-section border-t border-hairline-dark bg-deep-charcoal text-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-24 lg:px-12 lg:py-28">
        <SectionHeader
          folio="04"
          eyebrow="Capabilities / the growth loop"
          title="A connected engine for growth."
          intro="Acquisition finds customers. Measurement proves what changed. Lifecycle and commerce let the team scale what earns its place."
          tone="dark"
        />

        <div className="capability-engine mt-11">
          <p className="capability-engine-note">Three connected disciplines—not three disconnected channels.</p>
          <div className="capability-engine-grid">
            {CAPABILITIES.map((capability, index) => {
              const isOpen = openIndex === index;
              const panelId = `capability-panel-${index}`;
              return (
                <div className="capability-engine-item" key={capability.title}>
                  {index > 0 && <ArrowRight className="capability-flow-arrow" aria-hidden="true" />}
                  <motion.article
                    id={`capability-${index}`}
                    className={`capability-card ${isOpen ? "is-open" : ""}`}
                    initial={reduce ? false : { clipPath: "inset(0 0 100% 0 round 22px)", y: 14 }}
                    whileInView={{ clipPath: "inset(0 0 0 0 round 22px)", y: 0 }}
                    viewport={{ once: true, margin: "-6% 0px -10% 0px" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.66, delay: index * 0.06, ease: EASE_OUT }}
                  >
                    <button
                      type="button"
                      id={`capability-trigger-${index}`}
                      data-capability-step={index}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex((current) => current === index ? null : index)}
                      className="capability-trigger"
                    >
                      <span className="capability-index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="capability-trigger-copy">
                        <span className="eyebrow text-lime">{capability.stage}</span>
                        <span className="capability-title" role="heading" aria-level={3}>{capability.title}</span>
                        <span className="capability-subtitle">{capability.subtitle}</span>
                      </span>
                      <span className="capability-open-label">{isOpen ? "Close" : "Explore"}</span>
                      <Mark open={isOpen} />
                    </button>

                    <motion.div
                      id={panelId}
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={reduce ? { duration: 0 } : { height: { duration: 0.46, ease: EASE_IO }, opacity: { duration: isOpen ? 0.3 : 0.16 } }}
                      className="capability-panel portfolio-collapse-panel overflow-hidden"
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="capability-panel-inner">
                        <p>{capability.description}</p>
                        <ul>
                          {capability.items.map((item) => (
                            <li key={item}><span aria-hidden="true" />{item}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </motion.article>
                </div>
              );
            })}
          </div>
          <p className="capability-loop-caption">
            Acquire <span aria-hidden="true">→</span> prove incremental value <span aria-hidden="true">→</span> reinvest in what compounds.
          </p>
        </div>
      </div>
    </section>
  );
}
