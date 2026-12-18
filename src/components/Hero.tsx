import { useEffect, useRef, type PointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { CASE_STUDIES } from "../data";
import { EASE_OUT, scrollToSection, track } from "../lib/motion";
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
    label: "Average funnel conversion lift",
  },
  {
    value: "₹7Cr+",
    lead: "₹",
    target: 7,
    suffix: "Cr+",
    decimals: 0,
    label: "Monthly active media spend managed",
  },
];

const BOOKING_URL = "https://calendly.com/seelianvesh/30min";
const PROJECT_PERIODS: Record<string, string> = {
  dominos: "Aug 2021 – Mar 2023",
  mars: "May 2025 – Feb 2026",
  brane: "Mar 2024 – Feb 2025",
};

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--hero-pointer-x",
      `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
    );
    event.currentTarget.style.setProperty(
      "--hero-pointer-y",
      `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
    );
  };

  const openResume = () => (window as unknown as { openResumeGate?: () => void }).openResumeGate?.();

  return (
    <section
      ref={sectionRef}
      id="home"
      className="portfolio-hero-glow relative isolate overflow-hidden px-5 pb-10 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pb-14 lg:pt-40"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
    >
      <div className="portfolio-pointer-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-[1320px]">
        <div className="max-w-[1180px]">
          <motion.p
            id="hero-identity"
            className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] font-semibold tracking-[0.02em] text-muted-ink"
            initial={reduce ? false : { opacity: 1, y: 10, clipPath: "inset(100% 0 0 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
            transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE_OUT }}
          >
            <span>Anvesh Seeli</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/30" />
            <span>Performance Marketing &amp; Growth Consultant</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/30" />
            <span>Based in India</span>
          </motion.p>

          <h1
            id="hero-heading"
            className="max-w-[1180px] text-[clamp(3.2rem,8.4vw,7.5rem)] font-semibold leading-[0.93] tracking-[-0.09em] text-ink"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.86, delay: 0.04, ease: EASE_OUT }}
              >
                Performance
              </motion.span>
            </span>{" "}
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.9, delay: 0.12, ease: EASE_OUT }}
              >
                Marketing &amp; <span className="highlight-marker">Growth.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="mt-7 grid max-w-[1050px] gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10"
            initial={reduce ? false : { opacity: 1, y: 12, clipPath: "inset(100% 0 0 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
            transition={reduce ? { duration: 0 } : { duration: 0.65, delay: 0.24, ease: EASE_OUT }}
          >
            <div>
              <p id="hero-sub" className="max-w-[660px] text-[1.02rem] leading-[1.65] text-[#454641] sm:text-[1.08rem]">
                I help consumer brands improve acquisition, media efficiency, and
                measurement across Google, Meta, CRM, and social commerce.
              </p>
              <p id="hero-proof-line" className="mt-4 max-w-[710px] text-[0.84rem] leading-relaxed text-muted-ink">
                Mars Pet Nutrition · Domino&apos;s Pizza India · IIM Calcutta MBA · ₹7Cr+ monthly media managed
              </p>
            </div>

            <div id="hero-ctas" className="flex flex-wrap items-center gap-3">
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
                  href="#work"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection("work");
                  }}
                  className="portfolio-dark-button px-6 py-4"
                >
                  View Selected Work <ArrowRight size={16} strokeWidth={1.8} />
                </a>
              </Magnetic>
              <a
                href="/resume"
                id="download-resume-hero"
                onClick={(event) => {
                  event.preventDefault();
                  track("resume_gate_open", { location: "hero" });
                  openResume();
                }}
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[0.76rem] font-medium text-muted-ink transition-colors hover:text-ink"
              >
                Download Resume <Download size={14} strokeWidth={1.8} />
              </a>
            </div>
          </motion.div>
        </div>

        <div id="hero-stats" className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <motion.article
              key={stat.value}
              className="hero-stat min-h-[144px] border border-black/[0.04] p-5 sm:p-6"
              initial={reduce ? false : { opacity: 1, y: 16, clipPath: "inset(100% 0 0 0 round 16px)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0 round 16px)" }}
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.72, delay: 0.3 + index * 0.07, ease: EASE_OUT }}
            >
              <span className="block text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative mt-4 block text-[clamp(1.45rem,2.4vw,2.15rem)] font-semibold leading-none tracking-[-0.075em] text-ink sm:mt-5">
                <span className="stat-value-static">{stat.value}</span>
                <span className="stat-value-dynamic" aria-hidden="true">
                  {stat.lead}<CountUpNumber target={stat.target} suffix={stat.suffix} decimals={stat.decimals} />
                </span>
              </span>
              <span className="mt-3 block max-w-[15rem] text-[0.74rem] leading-snug text-muted-ink">
                {stat.label}
              </span>
            </motion.article>
          ))}
        </div>

        <div className="mt-11 sm:mt-14">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-ink">
              Selected Work
            </p>
            <a
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("work");
              }}
              className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-ink transition-transform hover:translate-x-1"
            >
              View all <ArrowRight size={13} />
            </a>
          </div>
          <div className="hero-project-track flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 pr-6">
            {CASE_STUDIES.slice(0, 3).map((study, index) => (
              <motion.a
                key={study.id}
                href="#work"
                data-cursor="view"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection("work");
                }}
                initial={reduce ? false : { opacity: 1, x: 22, clipPath: "inset(0 0 0 100% round 18px)" }}
                whileInView={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0 round 18px)" }}
                viewport={{ once: true, margin: "0px 0px -3% 0px" }}
                transition={reduce ? { duration: 0 } : { duration: 0.75, delay: index * 0.08, ease: EASE_OUT }}
                className="portfolio-card group min-w-[270px] snap-start cursor-pointer overflow-hidden p-5 text-left transition-transform duration-300 hover:-translate-y-1 sm:min-w-[340px] sm:p-6"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted-ink">
                    {String(index + 1).padStart(2, "0")} / {study.subtitle}
                  </span>
                  <ArrowRight size={15} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="mt-6 block text-[1.28rem] font-semibold leading-tight tracking-[-0.055em] text-ink">
                  {study.title}
                </span>
                <span className="mt-1 block text-[0.75rem] text-muted-ink">
                  {PROJECT_PERIODS[study.id] ?? "Selected project"}
                </span>
                <span className="mt-5 block border-t border-hairline pt-4 text-[0.82rem] leading-relaxed text-ink">
                  {study.outcomes[0]}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-b from-transparent to-[#F9F9F9]" aria-hidden="true" />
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
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce || !("IntersectionObserver" in window)) return;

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
