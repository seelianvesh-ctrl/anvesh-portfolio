import Marquee from "./ui/Marquee";

const BRANDS = [
  { name: "Domino's Pizza", alt: "Domino's Pizza logo", src: "/brand-logos/dominos.png", width: 240, height: 240 },
  { name: "Mars", alt: "Mars, Incorporated corporate logo", src: "/brand-logos/mars.png", width: 386, height: 111 },
  { name: "Pedigree", alt: "Pedigree logo", src: "/brand-logos/pedigree.png", width: 240, height: 255 },
  { name: "Whiskas", alt: "Whiskas logo", src: "/brand-logos/whiskas.png", width: 240, height: 240 },
  { name: "Sheba", alt: "Sheba logo", src: "/brand-logos/sheba.png", width: 240, height: 240 },
  { name: "Amazon", alt: "Amazon logo", src: "/brand-logos/amazon.png", width: 600, height: 181 },
  { name: "Jumia", alt: "Jumia logo", src: "/brand-logos/jumia.png", width: 300, height: 56 },
] as const;

/** Local brand assets keep the marquees reliable and avoid third-party logo APIs. */
export default function BrandStrip() {
  return (
    <section className="border-y border-black/[0.05] bg-white py-7 sm:py-8">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 sm:px-8 lg:px-12">
        <p className="eyebrow">Brands I&apos;ve worked with / on</p>
        <p className="text-[0.68rem] font-medium text-muted-ink">
          Trademarks of their respective owners.
        </p>
      </div>

      <div id="brand-logos-container" className="mt-4 py-2 sm:mt-5">
        <Marquee duration={48}>
          {BRANDS.map((brand) => {
            const isDominos = brand.src === "/brand-logos/dominos.png";
            return (
              <div
                key={brand.src}
                className={`mx-2 flex shrink-0 items-center justify-center rounded-full border border-black/[0.045] bg-[#F9F9F7] px-6 sm:mx-3 sm:px-8 ${
                  isDominos ? "h-[66px] gap-2.5" : "h-[58px]"
                }`}
              >
                <img
                  src={brand.src}
                  alt={brand.alt}
                  width={brand.width}
                  height={brand.height}
                  loading="lazy"
                  decoding="async"
                  className={`object-contain opacity-75 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 ${
                    isDominos ? "h-11 w-11" : "h-9 w-auto max-w-[8rem]"
                  }`}
                />
                {isDominos && <span aria-hidden="true" className="dominos-wordmark">Domino&apos;s</span>}
              </div>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
}
