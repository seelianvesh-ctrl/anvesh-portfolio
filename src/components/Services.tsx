import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import { SERVICES } from "../data";
import { useStagger, track } from "../lib/motion";

const SERVICE_INTENTS: Record<string, { prompt: string; action: string }> = {
  audit: { prompt: "Find waste", action: "See audit" },
  sprint: { prompt: "Plan the next move", action: "See strategy" },
  measurement: { prompt: "Trust the numbers", action: "See measurement" },
  fractional: { prompt: "Add senior capacity", action: "See support" },
};

function proposalLink(title: string) {
  const subject = encodeURIComponent(`Enquiry: ${title}`);
  return `mailto:hi@anveshseeli.com?subject=${subject}`;
}

/** Clear service choices lead to their detail; each detail has a direct action. */
export default function Services() {
  const { container, item } = useStagger(0.07);

  return (
    <section id="services" className="services-section border-t border-hairline bg-paper">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-24 lg:px-12 lg:py-28">
        <SectionHeader
          folio="05"
          eyebrow="Services / choose an engagement"
          title="The right help for the next move."
          intro="Start with the business question. Each engagement has a defined focus, concrete deliverables and a direct way to ask about fit."
        />

        <nav className="service-intent-panel mt-10" aria-label="Jump to a service by goal">
          <div>
            <p className="eyebrow">What kind of help do you need?</p>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-muted-ink">
              Choose a goal to jump to the engagement and its deliverables.
            </p>
          </div>
          <div className="service-intent-grid">
            {SERVICES.map((service, index) => (
              <a key={service.id} href={`#service-${service.id}`} className="service-intent-link">
                <span className="service-intent-kicker">{String(index + 1).padStart(2, "0")} / {SERVICE_INTENTS[service.id].prompt}</span>
                <strong>{service.title}</strong>
                <span className="service-intent-action">{SERVICE_INTENTS[service.id].action} <ArrowRight size={14} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </nav>

        <motion.div
          id="services-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8% 0px -12% 0px" }}
          className="service-detail-grid mt-7 grid gap-4 md:grid-cols-2"
        >
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              id={`service-${service.id}`}
              data-service-card={index}
              variants={item}
              className="service-card portfolio-card group flex scroll-mt-28 flex-col justify-between p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_24px_64px_-36px_rgba(28,28,28,0.3)] md:p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[1.22rem] font-semibold leading-snug tracking-[-0.05em] text-ink md:text-[1.5rem]">
                    {service.title}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink tnum">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-6 border-l-2 border-lime pl-4">
                  <p className="eyebrow">Best for</p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-ink sm:text-[0.94rem]">
                    {service.bestFor}
                  </p>
                </div>

                <div className="mt-7 border-t border-hairline pt-5">
                  <p className="eyebrow">Key deliverables</p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {service.whatYouGet.map((entry) => (
                      <li key={entry} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-ink/15" />
                        <span className="text-[0.87rem] leading-relaxed text-ink sm:text-[0.92rem]">
                          {entry}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="service-card-action pt-8">
                <a
                  href={proposalLink(service.title)}
                  onClick={() => track("service_cta_click", { service: service.title })}
                  aria-label={`Email to ask about ${service.title}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-3 text-[0.76rem] font-semibold text-cream transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-ink-soft focus-visible:outline-offset-4"
                >
                  Ask about this engagement <ArrowRight size={15} aria-hidden="true" />
                </a>
                <span className="mt-2 block text-[0.68rem] text-muted-ink">
                  Opens an email draft to hi@anveshseeli.com
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
