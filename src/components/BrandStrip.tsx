import Marquee from "./ui/Marquee";

const BRANDS = [
  { name: "Domino's Pizza", src: "/brand-logos/dominos.png", width: 240, height: 240 },
  { name: "Mars", src: "/brand-logos/mars.png", width: 386, height: 111 },
  { name: "Pedigree", src: "/brand-logos/pedigree.png", width: 240, height: 255 },
  { name: "Whiskas", src: "/brand-logos/whiskas.png", width: 240, height: 240 },
  { name: "Sheba", src: "/brand-logos/sheba.png", width: 240, height: 240 },
  { name: "Amazon", src: "/brand-logos/amazon.png", width: 600, height: 181 },
  { name: "Jumia", src: "/brand-logos/jumia.png", width: 300, height: 56 },
] as const;

/**
 * Brand ticker using local copies of each brand's logo. This avoids remote logo
 * API dependencies and keeps every mark available without a third-party request.
 */
export default function BrandStrip() {
  return (
    <section className="border-b border-hairline bg-band">
      <div className="mx-auto max-w-[1440px] px-6 pt-7 md:px-10 lg:px-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="eyebrow">Brands I&apos;ve worked with / on</p>
          <p className="font-body text-xs italic text-muted-ink">
            Trademarks of their respective owners.
          </p>
        </div>
      </div>

      <div id="brand-logos-container" className="py-7 md:py-9">
        <Marquee duration={54}>
          {BRANDS.map((brand) => {
            const isDominos = brand.src === "/brand-logos/dominos.png";

            return (
              <div
                key={brand.src}
                className={`flex shrink-0 items-center justify-center px-8 sm:px-12 ${
                  isDominos
                    ? "h-14 gap-3 opacity-55 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
                    : "h-12"
                }`}
              >
                <img
                  src={brand.src}
                  alt={isDominos ? "" : `${brand.name} logo`}
                  width={brand.width}
                  height={brand.height}
                  loading="lazy"
                  decoding="async"
                  aria-hidden={isDominos ? true : undefined}
                  className={
                    isDominos
                      ? "h-14 w-14 object-contain"
                      : "h-10 w-auto max-w-[8.5rem] object-contain opacity-55 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
                  }
                />
                {isDominos && <span className="dominos-wordmark">Domino&apos;s</span>}
              </div>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
}
