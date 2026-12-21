import { motion } from "motion/react";
import { EASE_OUT, usePrefersReducedMotion, useReveal } from "../lib/motion";

const PROOF_POINTS = [
  "Performance marketing and growth professional based in India",
  "Experience across Domino's Pizza India, Mars Pet Nutrition, Brane Enterprises, Prione / Cloudtail, Jumia Egypt and Simply Grow Technologies",
  "Specializes in paid media, GA4/GTM measurement, attribution clean-up, geo-incrementality, CRM, social commerce and D2C growth",
];

const GROWTH_LOOP = [
  { number: "01", title: "Acquire", detail: "Reach the right customers", cue: "Media" },
  { number: "02", title: "Prove", detail: "Measure incremental lift", cue: "Evidence" },
  { number: "03", title: "Reinvest", detail: "Scale what earns its budget", cue: "Compounding" },
];

const SELECTED_EXPERIENCE = [
  { value: "₹7Cr+", label: "media managed / month", source: "Domino's Pizza India" },
  { value: "655K", label: "samples distributed / 3 months", source: "Mars Pet Nutrition" },
  { value: "35", label: "AMCs onboarded", source: "Simply Grow Technologies" },
];

export default function EntitySection({ title = "About Anvesh Seeli" }: { title?: string }) {
  const reduce = usePrefersReducedMotion();
  const body = useReveal({ distance: 18 });
  const list = useReveal({ distance: 14, delay: 0.06 });

  return (
    <section id="about-anvesh-seeli" className="entity-section border-t border-hairline bg-band/70">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-24 lg:px-12 lg:py-28">
        <div className="section-kicker mb-9 flex items-center gap-3">
          <span className="folio">01</span>
          <span className="h-px w-8 bg-lime" aria-hidden="true" />
          <p className="eyebrow">About / operating profile</p>
        </div>

        <div className="entity-layout grid items-start gap-8 lg:grid-cols-[minmax(330px,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:gap-16">
          <motion.figure
            className="compound-card"
            initial={reduce ? false : { opacity: 1, clipPath: "inset(0 0 100% 0 round 22px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0 0 round 22px)" }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE_OUT }}
          >
            <div className="compound-card-inner">
              <div className="about-portrait-frame">
                <img
                  src="/anvesh-seeli.jpg"
                  alt="Anvesh Seeli in a navy suit"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="about-portrait-image"
                />
                <div className="about-portrait-caption" aria-hidden="true">
                  <span>Anvesh Seeli <i>/</i> Growth operator</span>
                  <span>India</span>
                </div>
                <span aria-hidden="true" className="about-portrait-corner about-portrait-corner-tl" />
                <span aria-hidden="true" className="about-portrait-corner about-portrait-corner-br" />
              </div>

              <p className="eyebrow text-lime">The operating idea</p>
              <h2 className="compound-title">Built to{" "}<br />compound<span>.</span></h2>
              <p className="compound-intro">A growth engine—not a media plan.</p>

              <ol className="growth-loop-list" aria-label="Acquire, prove and reinvest growth loop">
                {GROWTH_LOOP.map((step) => (
                  <li key={step.number}>
                    <span className="growth-loop-number">{step.number}</span>
                    <span className="growth-loop-copy">
                      <strong>{step.title}</strong>
                      <small>{step.detail}</small>
                    </span>
                    <span className="growth-loop-cue" aria-hidden="true">{step.cue}</span>
                  </li>
                ))}
              </ol>

              <dl className="selected-experience-grid" aria-label="Selected experience from prior roles">
                {SELECTED_EXPERIENCE.map((item) => (
                  <div key={item.value}>
                    <dt>{item.value}</dt>
                    <dd>{item.label}</dd>
                    <dd className="experience-source">{item.source}</dd>
                  </div>
                ))}
              </dl>
              <p className="experience-disclaimer">
                Selected experience from past roles; scope and time period are contextual, not a forecast or guarantee of future results.
              </p>
            </div>
          </motion.figure>

          <div className="entity-copy pt-1 lg:pt-2">
            <p className="eyebrow">Entity Profile</p>
            <h2 className="display-2 mt-5 max-w-[760px] text-ink">{title}</h2>

            <motion.div {...body} className="mt-7 flex flex-col gap-5">
              <p className="text-[1rem] leading-[1.72] text-[#363733] sm:text-[1.05rem]">
                <strong className="font-semibold text-ink">Anvesh Seeli</strong> is a
                performance marketing and growth professional based in India. He
                has worked across consumer, commerce and digital businesses
                including <strong className="font-semibold text-ink">Domino&apos;s Pizza India</strong>,
                <strong className="font-semibold text-ink"> Mars Pet Nutrition</strong>,
                <strong className="font-semibold text-ink"> Brane Enterprises</strong>,
                <strong className="font-semibold text-ink"> Prione / Cloudtail</strong>,
                <strong className="font-semibold text-ink"> Jumia Egypt</strong> and
                <strong className="font-semibold text-ink"> Simply Grow Technologies</strong>.
              </p>
              <p className="text-[0.96rem] leading-[1.72] text-muted-ink sm:text-[1rem]">
                His work focuses on paid media, Google Ads, Meta Ads, Performance
                Max, GA4/GTM measurement, attribution clean-up,
                geo-incrementality, CAC optimization, CRM, D2C growth, social
                commerce and commerce-led acquisition. He combines an engineering
                background from NIT Calicut with an MBA from IIM Calcutta to
                approach growth as a measurable unit-economics problem.
              </p>
            </motion.div>

            <motion.dl
              {...list}
              id="entity-proof-points"
              className="entity-proof-list mt-8 overflow-hidden rounded-[20px] border border-black/[0.07] bg-white"
            >
              {PROOF_POINTS.map((point, index) => (
                <div
                  key={point}
                  className="grid grid-cols-[2.7rem_1fr] items-start gap-4 border-b border-hairline px-4 py-4 last:border-b-0 sm:grid-cols-[3.25rem_1fr] sm:px-5 sm:py-[1.1rem]"
                >
                  <dt className="pt-0.5 text-[0.72rem] font-semibold tracking-[0.06em] text-ink tnum">
                    {String(index + 1).padStart(2, "0")}
                  </dt>
                  <dd className="text-[0.88rem] font-medium leading-relaxed text-ink sm:text-[0.94rem]">
                    {point}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
