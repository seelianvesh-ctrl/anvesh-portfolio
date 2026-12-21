import SectionHeader from "./ui/SectionHeader";

const PROOF = [
  { value: "₹7Cr+", label: "monthly media managed" },
  { value: "655K", label: "samples distributed in 3 months" },
  { value: "+8%", label: "incremental revenue lift proven" },
];

export default function HomeOverview() {
  return (
    <section id="about-preview" className="border-t border-hairline bg-band/70">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <SectionHeader
          folio="01"
          eyebrow="About / operating profile"
          title="Growth built around evidence."
          intro="Anvesh Seeli is a performance marketing and growth professional in India, helping consumer brands turn media, measurement and customer journeys into more accountable growth."
        />

        <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.9fr)] lg:items-end lg:gap-14">
          <div>
            <p className="max-w-[52rem] text-[0.96rem] leading-[1.75] text-muted-ink sm:text-[1rem]">
              His experience spans Domino&apos;s Pizza India, Mars Pet Nutrition, Brane Enterprises and commerce businesses. An engineering foundation from NIT Calicut and an MBA from IIM Calcutta shape a practical, measurement-led approach to paid media, incrementality and customer acquisition.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/about/" className="portfolio-dark-button px-5 py-3 text-[0.74rem]">
                Full profile &amp; career <span aria-hidden="true">→</span>
              </a>
              <a href="/about/#credentials" className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-[0.74rem] font-medium text-ink underline-offset-4 hover:underline">
                Education &amp; credentials
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-3 border-t border-hairline pt-5 lg:gap-5">
            {PROOF.map((item) => (
              <div key={item.value}>
                <dt className="text-[clamp(1.2rem,2.4vw,2rem)] font-semibold leading-none tracking-[-0.07em] text-ink">{item.value}</dt>
                <dd className="mt-2 text-[0.68rem] leading-snug text-muted-ink sm:text-[0.74rem]">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
