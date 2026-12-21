import SectionHeader from "./ui/SectionHeader";
import { CASE_STUDIES } from "../data";

const FEATURED_CASES = [
  {
    id: "dominos",
    tag: "QSR / national scale",
    metric: "17% YoY",
    result: "customer acquisition growth across digital orders",
  },
  {
    id: "mars",
    tag: "Pet nutrition / first-party growth",
    metric: "655K",
    result: "samples distributed in three months; cost per sample fell 40%",
  },
  {
    id: "cloudtail",
    tag: "Commerce / lead generation",
    metric: "4,000+",
    result: "validated leads, with 66–74% high-intent conversion",
  },
] as const;

export default function WorkPreview() {
  return (
    <section id="work" className="border-t border-hairline-dark bg-deep-charcoal text-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <SectionHeader
          folio="02"
          eyebrow="Selected work"
          title="Outcomes, with the context behind them."
          intro="A few examples of acquisition, measurement and first-party growth work. The full case studies explain the scope, interventions and time period behind each result."
          tone="dark"
        />

        <div className="mt-9 grid gap-3 md:grid-cols-3">
          {FEATURED_CASES.map((item) => {
            const study = CASE_STUDIES.find((candidate) => candidate.id === item.id)!;
            return (
              <a
                key={study.id}
                href={`/work/#case-study-trigger-${study.id}`}
                className="group flex min-h-[15rem] flex-col justify-between rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07] sm:p-6"
              >
                <span className="eyebrow text-white/60">{item.tag}</span>
                <span>
                  <strong className="block text-[clamp(1.9rem,4vw,3.1rem)] font-semibold leading-none tracking-[-0.075em] text-cream">{item.metric}</strong>
                  <span className="mt-3 block max-w-[19rem] text-[0.86rem] leading-relaxed text-white/72">{item.result}</span>
                </span>
                <span className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[0.75rem] font-semibold text-cream">
                  <span>{study.title}</span>
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>
            );
          })}
        </div>

        <a href="/work/" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[0.76rem] font-semibold text-cream transition-colors hover:border-white/50 hover:bg-white/5">
          Explore all five case studies <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
