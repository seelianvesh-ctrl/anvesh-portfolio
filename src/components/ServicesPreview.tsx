import SectionHeader from "./ui/SectionHeader";
import { SERVICES } from "../data";

const SHORT_DESCRIPTIONS: Record<string, string> = {
  audit: "Find waste and unlock headroom in paid media.",
  sprint: "Turn the next growth question into a focused plan.",
  measurement: "Make tracking and attribution useful for decisions.",
  fractional: "Add experienced growth support to the team.",
};

export default function ServicesPreview() {
  return (
    <section id="services" className="border-t border-hairline bg-paper">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <SectionHeader
          folio="03"
          eyebrow="Services"
          title="Clear help for the next growth decision."
          intro="Focused engagements for consumer, D2C, commerce and SaaS teams—from an independent audit to ongoing senior support."
        />

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <a
              key={service.id}
              href={`/services/#service-${service.id}`}
              className="group flex min-h-[11rem] flex-col rounded-[1.1rem] border border-black/[0.08] bg-white p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_18px_42px_-32px_rgba(22,32,25,0.35)]"
            >
              <span className="font-mono text-[0.64rem] tracking-[0.16em] text-muted-ink">0{index + 1} / ENGAGEMENT</span>
              <strong className="mt-5 text-[1rem] font-semibold leading-snug tracking-[-0.035em] text-ink">{service.title}</strong>
              <span className="mt-2 text-[0.78rem] leading-relaxed text-muted-ink">{SHORT_DESCRIPTIONS[service.id]}</span>
              <span className="mt-auto pt-5 text-[0.72rem] font-semibold text-ink">See scope <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
            </a>
          ))}
        </div>

        <a href="/services/" className="mt-6 inline-flex min-h-11 items-center gap-2 text-[0.76rem] font-semibold text-ink underline-offset-4 hover:underline">
          Compare all services and deliverables <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
