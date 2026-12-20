import { useEffect, useRef, type MouseEvent as ReactMouseEvent } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { EASE_OUT, scrollToSection, track, usePrefersReducedMotion } from "../lib/motion";
import Magnetic from "./ui/Magnetic";

const STATS = [
  {
    value: "CAC ↓22%",
    lead: "CAC ↓",
    target: 22,
    suffix: "%",
    decimals: 0,
    label: "Sustained acquisition cost reduction",
  },
  {
    value: "ROAS 3.4x",
    lead: "ROAS ",
    target: 3.4,
    suffix: "x",
    decimals: 1,
    label: "Average blended campaign return",
  },
  {
    value: "CVR ↑25%",
    lead: "CVR ↑",
    target: 25,
    suffix: "%",
    decimals: 0,
    label: "Mobile app conversion lift",
  },
  {
    value: "₹7Cr+",
    lead: "₹",
    target: 7,
    suffix: "Cr+",
    decimals: 0,
    label: "Monthly media managed",
  },
];

const BOOKING_URL = "https://calendly.com/seelianvesh/30min";
const WORK_TARGET = "case-stack-start";

function handleSectionLink(event: ReactMouseEvent<HTMLAnchorElement>, id: string) {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  if (scrollToSection(id)) {
    event.preventDefault();
    document.getElementById(id)?.focus({ preventScroll: true });
  }
}

export default function Hero() {
  const reduce = usePrefersReducedMotion();

  return (
    <section
      id="home"
      className="portfolio-hero-glow relative isolate overflow-hidden px-5 pb-12 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pb-8 lg:pt-28"
      aria-labelledby="hero-heading"
    >
      <div className="portfolio-pointer-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-[1320px]">
        <div className="hero-layout grid items-center gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(330px,0.78fr)] lg:gap-10 xl:grid-cols-[minmax(0,1.2fr)_minmax(380px,0.8fr)] xl:gap-14">
          <div className="hero-copy relative z-10 min-w-0">
            <motion.p
              id="hero-identity"
              className="hero-identity mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] font-semibold tracking-[0.02em] text-white/72 sm:mb-7"
              initial={reduce ? false : { opacity: 1, y: 10, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
              transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE_OUT }}
            >
              <span>Anvesh Seeli</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-lime" />
              <span>Performance Marketing &amp; Growth Consultant</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-lime" />
              <span>Based in India</span>
            </motion.p>

            <h1
              id="hero-heading"
              aria-label="Performance Marketing & Growth."
              className="hero-heading max-w-[760px] text-[clamp(3.1rem,8.4vw,7rem)] font-semibold leading-[0.88] tracking-[-0.09em] text-cream"
            >
              <span className="block">Performance</span>{" "}
              <span className="block">Marketing</span>{" "}
              <span className="block">&amp; <span className="highlight-marker">Growth.</span></span>
            </h1>

            <motion.div
              className="mt-7 max-w-[760px]"
              initial={reduce ? false : { opacity: 1, y: 12, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
              transition={reduce ? { duration: 0 } : { duration: 0.65, delay: 0.12, ease: EASE_OUT }}
            >
              <p id="hero-sub" className="max-w-[660px] text-[1rem] leading-[1.68] text-white/82 sm:text-[1.08rem]">
                I help consumer brands improve acquisition, media efficiency, and
                measurement across Google, Meta, CRM, and social commerce.
              </p>
              <p id="hero-proof-line" className="mt-4 max-w-[710px] text-[0.8rem] leading-relaxed text-white/66">
                Mars Pet Nutrition · Domino&apos;s Pizza India · IIM Calcutta MBA · ₹7Cr+ monthly media managed
              </p>

              <div id="hero-ctas" className="mt-6 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="book-call-hero"
                    onClick={() => track("book_call_click", { location: "hero", link_url: BOOKING_URL })}
                    className="portfolio-lime-button px-6 py-4"
                  >
                    Book a Call <ArrowRight size={16} strokeWidth={1.8} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={`#${WORK_TARGET}`}
                    onClick={(event) => handleSectionLink(event, WORK_TARGET)}
                    className="portfolio-outline-button px-6 py-4"
                  >
                    View Selected Work <ArrowRight size={16} strokeWidth={1.8} />
                  </a>
                </Magnetic>
                <a
                  href="/resume"
                  id="download-resume-hero"
                  onClick={(event) => {
                    const openResumeGate = (window as unknown as { openResumeGate?: () => void }).openResumeGate;
                    if (!openResumeGate) return;
                    event.preventDefault();
                    track("resume_gate_open", { location: "hero" });
                    openResumeGate();
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-[0.76rem] font-medium text-white/78 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  Download Resume <Download size={14} strokeWidth={1.8} />
                </a>
              </div>
            </motion.div>
          </div>

          <div className="hero-portrait-visual">
            <div className="hero-portrait-orbit" aria-hidden="true">
              <span className="hero-orbit-ring" />
            </div>
            <div className="hero-portrait-frame">
              <img
                src="/anvesh-seeli-hero.webp"
                alt="Anvesh Seeli, performance marketing and growth consultant"
                width={1086}
                height={1448}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="hero-portrait-image"
              />
              <span className="hero-portrait-shade" aria-hidden="true" />
              <span className="hero-portrait-caption" aria-hidden="true">Anvesh Seeli <i>/</i> India</span>
            </div>
            <div className="hero-proof-rail" aria-hidden="true">
              <span>3.4×</span>
              <span>655K</span>
              <span>₹7Cr+</span>
            </div>
          </div>
        </div>

        <div id="hero-stats" className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:mt-6 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <motion.article
              key={stat.value}
              className="hero-stat p-4 sm:p-5 lg:p-6"
              initial={reduce ? false : { opacity: 1, y: 16, clipPath: "inset(100% 0 0 0 round 20px)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0 round 20px)" }}
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.72, delay: index * 0.06, ease: EASE_OUT }}
            >
              <span className="block text-[0.63rem] font-semibold uppercase tracking-[0.14em] text-white/60">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative mt-4 block text-[clamp(1.3rem,2.2vw,2rem)] font-semibold leading-none tracking-[-0.075em] text-cream sm:mt-5">
                <span className="stat-value-static">{stat.value}</span>
                <span className="stat-value-dynamic" aria-hidden="true">
                  {stat.lead}<CountUpNumber target={stat.target} suffix={stat.suffix} decimals={stat.decimals} />
                </span>
              </span>
              <span className="hero-stat-label mt-3 block max-w-[15rem] text-[0.72rem] leading-snug text-white/72">
                {stat.label}
              </span>
            </motion.article>
          ))}
        </div>
        <p className="mt-4 text-[0.68rem] leading-relaxed text-white/58">
          Selected experience across past engagements. Historical context, not a promise of future results.
        </p>

      </div>
    </section>
  );
}

function CountUpNumber({
  target,
  suffix,
  decimals,
}: {
  target: number;
  suffix: string;
  decimals: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      reduce ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) return;

    let frame = 0;
    let started = false;
    const format = (value: number) => `${value.toFixed(decimals)}${suffix}`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        const start = performance.now();
        const duration = 850;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 5);
          node.textContent = format(target * eased);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        node.textContent = format(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.55 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [decimals, reduce, suffix, target]);

  return <span ref={ref}>{`${(0).toFixed(decimals)}${suffix}`}</span>;
}
