import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import { SERVICES } from "../data";
import { scrollToSection, useStagger, track } from "../lib/motion";

/**
 * Engagements, arranged as a scannable set of service cards.
 *
 * Light borders and restrained hover lift keep the deliverable lists easy to
 * compare without turning the section into a wall of decoration.
 */
export default function Services() {
  const { container, item } = useStagger(0.09);

  return (
    <section id="services" className="border-t border-hairline">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <SectionHeader
          folio="06"
          eyebrow="Services"
          title="Strategic Engagements"
          intro="Structured engagement frameworks designed for immediate clarity and compound growth."
        />

        <motion.div
          id="services-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8% 0px -12% 0px" }}
          className="mt-11 grid gap-4 md:grid-cols-2"
        >
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              variants={item}
              className="portfolio-card group flex flex-col justify-between p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_24px_64px_-36px_rgba(28,28,28,0.3)] md:p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[1.28rem] font-semibold leading-snug tracking-[-0.05em] text-ink md:text-[1.55rem]">
                    {service.title}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted-ink transition-colors duration-300 group-hover:text-ink tnum">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-6 border-l-2 border-lime pl-4">
                  <p className="eyebrow">
                    Best For
                  </p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-ink sm:text-[0.94rem]">
                    {service.bestFor}
                  </p>
                </div>

                <div className="mt-7 border-t border-hairline pt-5">
                  <p className="eyebrow">
                    Key Deliverables
                  </p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {service.whatYouGet.map((entry) => (
                      <li key={entry} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-ink/15"
                        />
                        <span className="text-[0.87rem] leading-relaxed text-ink sm:text-[0.92rem]">
                          {entry}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-9">
                <a
                  href="#contact"
                  onClick={(event) => {
                    track("service_cta_click", { service: service.title });
                    if (
                      event.button === 0 &&
                      !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey &&
                      scrollToSection("contact")
                    ) {
                      event.preventDefault();
                    }
                  }}
                  className="group/link inline-flex items-center gap-3 text-[0.78rem] font-semibold text-ink transition-colors hover:text-muted-ink"
                >
                  Request Proposal
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover/link:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
