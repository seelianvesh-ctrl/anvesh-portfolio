import { motion } from "motion/react";
import { EASE_OUT, usePrefersReducedMotion, useReveal } from "../lib/motion";

const MANIFESTO =
  "I operate where media, measurement, and business outcomes meet. By designing and implementing scientific growth structures, I help brands replace intuitive media spend with predictable first-party customer acquisition pipelines.";

/** Growth is framed as a static relationship between three operating levers. */
export default function About() {
  const reduce = usePrefersReducedMotion();
  const first = useReveal({ distance: 14 });
  const second = useReveal({ distance: 14, delay: 0.06 });

  return (
    <section id="about" className="growth-thesis-section border-t border-hairline">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="growth-equation-panel">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow text-lime">02 / The growth equation</p>
            <span className="equation-note">A system, not a single channel</span>
          </div>

          <div className="growth-equation-layout">
            <div className="growth-equation-copy">
              <p className="equation-kicker">Strategic thesis</p>
              <h2 className="display-2 mt-4 text-cream">
                Growth is earned at the intersection.
              </h2>
              <p className="mt-5 max-w-[33rem] text-[0.94rem] leading-[1.75] text-white/75 sm:text-[1rem]">
                Media creates demand. Measurement separates signal from noise.
                Unit economics decide what can scale. They work together; none
                is a shortcut for the others.
              </p>
            </div>

            <figure className="equation-figure" aria-labelledby="growth-equation-caption">
              <div className="equation-diagram">
                <svg className="equation-lines" viewBox="0 0 560 370" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M280 48 76 324 484 324Z" />
                  <path className="equation-inner-line" d="m280 105-145 196h290Z" />
                  <circle cx="280" cy="48" r="7" />
                  <circle cx="76" cy="324" r="7" />
                  <circle cx="484" cy="324" r="7" />
                </svg>
                <div className="equation-node equation-node-top">
                  <strong>Media</strong>
                  <span>investment</span>
                </div>
                <div className="equation-node equation-node-left">
                  <strong>Measurement</strong>
                  <span>incrementality</span>
                </div>
                <div className="equation-node equation-node-right">
                  <strong>Unit economics</strong>
                  <span>margin · CAC · LTV</span>
                </div>
                <div className="equation-outcome">
                  <span>The outcome</span>
                  <strong>Profitable<br />growth</strong>
                </div>
              </div>
              <figcaption id="growth-equation-caption" className="mt-3 text-center text-[0.72rem] leading-relaxed text-white/65">
                Three levers move together; profitable growth is the shared result.
              </figcaption>
            </figure>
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
