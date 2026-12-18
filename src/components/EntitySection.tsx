import { motion } from "motion/react";
import { RiseBlock } from "./ui/Reveal";
import { EASE_OUT, useReveal, usePrefersReducedMotion } from "../lib/motion";

const PROOF_POINTS = [
  "Performance marketing and growth professional based in India",
  "Experience across Domino's Pizza India, Mars Pet Nutrition, Brane Enterprises, Prione / Cloudtail, Jumia Egypt and Simply Grow Technologies",
  "Specializes in paid media, GA4/GTM measurement, attribution clean-up, geo-incrementality, CRM, social commerce and D2C growth",
];

export default function EntitySection() {
  const reduce = usePrefersReducedMotion();
  const body = useReveal({ distance: 18 });
  const list = useReveal({ distance: 14, delay: 0.06 });

  return (
    <section id="about-anvesh-seeli" className="border-t border-hairline bg-band/60">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mb-10 flex items-center gap-3">
          <span className="folio">02</span>
          <span className="h-px w-8 bg-lime" aria-hidden="true" />
          <p className="eyebrow">About</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <motion.figure
            className="portfolio-card overflow-hidden p-3 sm:p-4"
            initial={reduce ? false : { opacity: 1, clipPath: "inset(0 0 100% 0 round 18px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0 0 round 18px)" }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE_OUT }}
          >
            <div className="hero-portrait-frame relative overflow-hidden rounded-[14px] bg-[#ECEDE8]">
              <div className="hero-image-surface relative overflow-hidden" data-hero-image>
                <img
                  src="/anvesh-seeli.jpg"
                  alt="Anvesh Seeli, performance marketing and growth consultant"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/4.35] w-full object-cover object-center"
                />
                <span className="hero-portrait-spotlight" aria-hidden="true" />
              </div>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4">
              <span>
                <span className="block text-[1rem] font-semibold tracking-[-0.04em] text-ink">Anvesh Seeli</span>
                <span className="mt-0.5 block text-[0.73rem] text-muted-ink">Performance Marketing &amp; Growth Consultant</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-[#F7F8F4] px-3 py-2 text-[0.67rem] font-semibold text-muted-ink">
                <span className="h-2 w-2 rounded-full bg-lime ring-1 ring-ink/15" aria-hidden="true" />
                Based in India
              </span>
            </figcaption>
          </motion.figure>

          <div className="pt-1 lg:pt-2">
            <p className="eyebrow">Entity Profile</p>
            <h2 className="display-2 mt-5 max-w-[760px] text-ink">
              <RiseBlock>About Anvesh Seeli</RiseBlock>
            </h2>

            <motion.div {...body} className="mt-7 flex flex-col gap-5">
              <p className="text-[1rem] leading-[1.72] text-[#363733] sm:text-[1.05rem]">
                <strong className="font-semibold text-ink">Anvesh Seeli</strong> is a
                performance marketing and growth professional based in India. He
                has worked across consumer, commerce and digital businesses
                including{" "}
                <strong className="font-semibold text-ink">Domino&apos;s Pizza India</strong>
                , <strong className="font-semibold text-ink">Mars Pet Nutrition</strong>,{" "}
                <strong className="font-semibold text-ink">Brane Enterprises</strong>,{" "}
                <strong className="font-semibold text-ink">Prione / Cloudtail</strong>,{" "}
                <strong className="font-semibold text-ink">Jumia Egypt</strong> and{" "}
                <strong className="font-semibold text-ink">Simply Grow Technologies</strong>.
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
              className="mt-9 overflow-hidden rounded-[18px] border border-black/[0.06] bg-white"
            >
              {PROOF_POINTS.map((point, index) => (
                <div
                  key={point}
                  className="grid grid-cols-[2.7rem_1fr] items-start gap-4 border-b border-hairline px-4 py-4 last:border-b-0 sm:grid-cols-[3.25rem_1fr] sm:px-5 sm:py-[1.1rem]"
                >
                  <dt className="pt-0.5 text-[0.72rem] font-semibold tracking-[0.06em] text-muted-ink tnum">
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
