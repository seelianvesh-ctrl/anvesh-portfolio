import { motion } from "motion/react";
import { EASE_OUT, usePrefersReducedMotion, useReveal } from "../lib/motion";

const MANIFESTO =
  "I operate where media, measurement, and business outcomes meet. By designing and implementing scientific growth structures, I help brands replace intuitive media spend with predictable first-party customer acquisition pipelines.";

const GROWTH_PROOF = [
  {
    id: "acquire",
    title: "Acquire",
    client: "Prione / Cloudtail",
    metric: "4,000+",
    metricLabel: "validated leads",
    detail: "Amazon Easy franchise expansion · two-month pilot.",
  },
  {
    id: "prove",
    title: "Prove",
    client: "Domino's Pizza India",
    metric: "+8%",
    metricLabel: "incremental revenue lift",
    detail: "Five localized geo-incrementality tests.",
  },
  {
    id: "reinvest",
    title: "Reinvest",
    client: "Mars Pet Nutrition",
    metric: "40%",
    metricLabel: "lower cost per sample",
    detail: "Sampling-led acquisition program.",
  },
] as const;

/** Growth is explained as a repeatable loop, grounded in selected case evidence. */
export default function About() {
  const reduce = usePrefersReducedMotion();
  const first = useReveal({ distance: 14 });
  const second = useReveal({ distance: 14, delay: 0.06 });

  return (
    <section id="about" className="growth-thesis-section border-t border-hairline">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="growth-equation-panel">
          <div className="growth-loop-heading">
            <div>
              <p className="eyebrow text-lime">02 / The growth loop</p>
              <h2 className="growth-loop-title">
                <span className="growth-loop-step">Acquire<span className="growth-loop-arrow" aria-hidden="true">→</span></span>
                <span className="growth-loop-step">Prove<span className="growth-loop-arrow" aria-hidden="true">→</span></span>
                <span className="growth-loop-step">Reinvest</span>
              </h2>
            </div>
            <div className="growth-loop-outcome">
              <span>North star</span>
              <strong>Profitable growth</strong>
            </div>
          </div>

          <div className="growth-loop-content">
            <figure className="growth-juggle-scene">
              <img
                src="/growth-visuals/juggler.webp"
                alt="A stylized 3D person with open hands raised, looking up in a juggling pose."
                width={1264}
                height={848}
                decoding="async"
              />
              <div className={`growth-juggle-orbit ${reduce ? "is-static" : ""}`} aria-hidden="true">
                {GROWTH_PROOF.map((stage) => (
                  <div key={stage.id} className={`growth-juggle-ball growth-juggle-ball--${stage.id}`}>
                    <span>{stage.title}</span>
                  </div>
                ))}
              </div>
              <span className="sr-only">Three labeled balls—Acquire, Prove, and Reinvest—move in a continuous juggling loop.</span>
            </figure>

            <div className="growth-proof-column">
              <div className="growth-proof-rail" role="list" aria-label="Selected case proof points">
                {GROWTH_PROOF.map((proof) => (
                  <article key={proof.id} className={`growth-proof-card growth-proof-card--${proof.id}`} role="listitem">
                    <div className="growth-proof-head">
                      <span className="growth-proof-stage">{proof.title}</span>
                      <span className="growth-proof-client">{proof.client}</span>
                    </div>
                    <div className="growth-proof-result">
                      <strong className="growth-proof-metric">{proof.metric}</strong>
                      <span className="growth-proof-label">{proof.metricLabel}</span>
                    </div>
                    <p className="growth-proof-detail">{proof.detail}</p>
                  </article>
                ))}
              </div>
              <div className="growth-loop-footer">
                <a href="/work/#case-stack-start" className="equation-proof-link">
                  Explore cases <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="thesis-narrative mx-auto mt-14 grid max-w-[1220px] gap-7 lg:mt-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <div>
            <div className="flex items-center gap-3">
              <span className="folio text-lime">02</span>
              <span className="h-px w-8 bg-lime" aria-hidden="true" />
              <p className="eyebrow">Strategic Thesis</p>
            </div>
            <p className="mt-5 max-w-[18rem] text-[0.84rem] leading-relaxed text-muted-ink">
              The intersection of media, measurement and unit economics.
            </p>
          </div>

          <div>
            <motion.h2
              className="max-w-[1000px] text-[clamp(1.75rem,3.7vw,3.6rem)] font-semibold leading-[1.13] tracking-[-0.065em] text-ink"
              initial={reduce ? false : { opacity: 1, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE_OUT }}
            >
              {MANIFESTO}
            </motion.h2>

            <div className="mt-8 grid gap-5 border-t border-hairline pt-6 sm:grid-cols-2 sm:gap-0 sm:pt-7">
              <motion.p
                {...first}
                className="text-[0.91rem] leading-[1.75] text-muted-ink sm:pr-8 md:text-[0.96rem]"
              >
                My hands-on advisory spans high-velocity scale settings like
                Quick Service Restaurants (QSR) with{" "}
                <strong className="font-semibold text-ink">Domino&apos;s Pizza India</strong>,
                multi-category consumer goods and pet nutrition with{" "}
                <strong className="font-semibold text-ink">Mars Pet Nutrition</strong>,
                and scalable product marketing operating models for
                next-generation enterprise SaaS with{" "}
                <strong className="font-semibold text-ink">Brane Enterprises</strong>.
              </motion.p>

              <motion.p
                {...second}
                className="text-[0.91rem] leading-[1.75] text-muted-ink sm:border-l sm:border-hairline sm:pl-8 md:text-[0.96rem]"
              >
                With a background in mechanical engineering from NIT Calicut and
                an MBA from IIM Calcutta, I approach growth as a quantitative
                engineering challenge. Whether auditing complex multi-channel
                spends or untangling measurement that misleads budget decisions,
                I aim for absolute tracking clarity and proven incrementality.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
