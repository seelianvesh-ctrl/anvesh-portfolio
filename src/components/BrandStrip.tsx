import { motion } from "motion/react";
import { EASE_OUT, usePrefersReducedMotion } from "../lib/motion";

const BRANDS = [
  { name: "Domino's Pizza", alt: "Domino's Pizza logo", src: "/brand-logos/dominos.png", width: 240, height: 240 },
  { name: "Mars", alt: "Mars, Incorporated corporate logo", src: "/brand-logos/mars.png", width: 386, height: 111 },
  { name: "Pedigree", alt: "Pedigree logo", src: "/brand-logos/pedigree.png", width: 240, height: 255 },
  { name: "Whiskas", alt: "Whiskas logo", src: "/brand-logos/whiskas.png", width: 240, height: 240 },
  { name: "Sheba", alt: "Sheba logo", src: "/brand-logos/sheba.png", width: 240, height: 240 },
  { name: "Amazon", alt: "Amazon logo", src: "/brand-logos/amazon.png", width: 600, height: 181 },
  { name: "Jumia", alt: "Jumia logo", src: "/brand-logos/jumia.png", width: 300, height: 56 },
  { name: "Magizh Creative Art Studio", alt: "Magizh Creative Art Studio logo with Tamil lettering", src: "/brand-logos/magizh-logo.jpg", width: 500, height: 500 },
] as const;

/** The brand cards assemble on entry and scatter out again on exit. */
export default function BrandStrip() {
  const reduce = usePrefersReducedMotion();

  return (
    <section className="brand-strip border-y border-black/[0.05] bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <p className="eyebrow">Brands I&apos;ve worked with / on</p>
          <p className="text-[0.68rem] font-medium text-muted-ink">
            Trademarks of their respective owners.
          </p>
        </div>

        <div id="brand-logos-container" className="brand-grid mt-5 sm:mt-6">
          {BRANDS.map((brand, index) => {
            const isDominos = brand.src === "/brand-logos/dominos.png";
            const fromLeft = index % 2 === 0;
            return (
              <motion.div
                key={brand.src}
                className={`brand-card ${isDominos ? "brand-card-dominos" : ""}`}
                initial={reduce ? false : {
                  opacity: 0,
                  x: fromLeft ? -42 : 42,
                  y: index % 3 === 0 ? -28 : 28,
                  rotate: fromLeft ? -4 : 4,
                  scale: 0.88,
                }}
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.18 }}
                onViewportEnter={(entry) => entry.target.classList.add("is-scroll-active")}
                onViewportLeave={(entry) => entry.target.classList.remove("is-scroll-active")}
                transition={reduce
                  ? { duration: 0 }
                  : { duration: 0.62, delay: index * 0.055, ease: EASE_OUT }}
              >
                <div className="brand-card-logo">
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    width={brand.width}
                    height={brand.height}
                    loading="lazy"
                    decoding="async"
                    className={`brand-card-image ${isDominos ? "brand-card-image-dominos" : ""}`}
                  />
                  {isDominos && <span aria-hidden="true" className="dominos-wordmark">Domino&apos;s</span>}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
