import { ArrowRight } from "lucide-react";

export default function PageCTA() {
  return (
    <section className="border-t border-hairline-dark bg-deep-charcoal text-cream">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12 lg:py-14">
        <div>
          <p className="eyebrow text-lime">Have a specific growth question?</p>
          <p className="mt-2 max-w-[46rem] text-[1.05rem] font-medium leading-snug tracking-[-0.025em] text-cream sm:text-[1.2rem]">
            Start with the business problem. We can work out the right scope from there.
          </p>
        </div>
        <a href="/#contact" className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full bg-lime px-5 py-3 text-[0.76rem] font-semibold text-ink transition-transform hover:-translate-y-0.5 md:self-auto">
          Get in touch <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
