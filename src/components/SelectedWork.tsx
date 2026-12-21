import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode, type Ref } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import Mark from "./ui/Mark";
import { CASE_STUDIES } from "../data";
import type { CaseStudy } from "../types";
import { EASE_OUT, EASE_IO, track, usePrefersReducedMotion } from "../lib/motion";

const PROJECT_AUTOPLAY_INTERVAL_MS = 3_000;

const PROJECT_PERIODS: Record<string, string> = {
  dominos: "Aug 2021 – Mar 2023",
  mars: "May 2025 – Feb 2026",
  brane: "Mar 2024 – Feb 2025",
};

const PROJECT_WORLDS: Record<
  string,
  {
    name: string;
    summary: string;
    mark: string;
    className: string;
    image: string;
    imageAlt: string;
    metric: string;
    metricLabel: string;
  }
> = {
  dominos: {
    name: "Domino's India",
    summary: "2,000+ restaurants · ₹7Cr+ monthly media managed",
    mark: "D",
    className: "world-dominos",
    image: "/case-study-visuals/dominos-operations.webp",
    imageAlt: "Illustrative 3D visualization of restaurant locations and abstract campaign charts; not a client dashboard.",
    metric: "17%",
    metricLabel: "YoY customer acquisition growth",
  },
  mars: {
    name: "Mars Pet Nutrition",
    summary: "655K samples in 3 months · 50% of annual scale target reached ahead of schedule",
    mark: "M",
    className: "world-mars",
    image: "/case-study-visuals/mars-pet-sampling.webp",
    imageAlt: "Illustrative 3D visualization of pet nutrition sampling and distribution; not a client dashboard.",
    metric: "40%",
    metricLabel: "lower cost per sample",
  },
  brane: {
    name: "Brane Enterprises",
    summary: "Product marketing · funnel design · go-to-market systems",
    mark: "B",
    className: "world-brane",
    image: "/case-study-visuals/brane-growth-funnel.webp",
    imageAlt: "Illustrative 3D visualization of a connected product go-to-market funnel; not a client dashboard.",
    metric: "12-person",
    metricLabel: "cross-functional squad chaired",
  },
  cloudtail: {
    name: "Prione / Cloudtail",
    summary: "66–74% high-intent lead conversion · over 50% lower cost per hot lead to ~₹29",
    mark: "C",
    className: "world-cloudtail",
    image: "/case-study-visuals/cloudtail-lead-commerce.webp",
    imageAlt: "Illustrative 3D visualization of e-commerce discovery flowing into a customer-intent funnel; not a client dashboard.",
    metric: "4,000+",
    metricLabel: "validated leads generated in a 2-month pilot",
  },
  jumia: {
    name: "Jumia Egypt",
    summary: "Findings and proposals validated with Jumia Egypt's Country Manager",
    mark: "J",
    className: "world-jumia",
    image: "/case-study-visuals/jumia-returns-operations.webp",
    imageAlt: "Illustrative 3D visualization of marketplace returns and delivery operations; not a client dashboard.",
    metric: "20+",
    metricLabel: "return-policy and operational improvements identified",
  },
};

/**
 * Selected work stays a complete, crawlable set of case files. The horizontal
 * rail is an enhancement: native touch/trackpad scrolling, mouse dragging,
 * previous/next buttons and keyboard selection all reach the same details.
 */
export default function SelectedWork() {
  const reduce = usePrefersReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isProjectWorldsVisible, setIsProjectWorldsVisible] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [isWorkHovered, setIsWorkHovered] = useState(false);
  const [isCaseSectionFocused, setIsCaseSectionFocused] = useState(false);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const projectWorldsRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const pointerDrag = useRef<{ pointerId: number; startX: number; startLeft: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const scrollFrame = useRef(0);
  const autoScrollFrame = useRef(0);
  const autoScrollTarget = useRef<number | null>(null);
  const autoplayPausedRef = useRef(false);

  // Drive rotation from the visible Project Worlds panel; the lower case rail follows the same active index.
  useEffect(() => {
    const node = projectWorldsRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsProjectWorldsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setIsProjectWorldsVisible(Boolean(entry?.isIntersecting));
    }, { threshold: 0 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  const cancelAutoScroll = () => {
    if (autoScrollFrame.current) window.cancelAnimationFrame(autoScrollFrame.current);
    autoScrollFrame.current = 0;
    autoScrollTarget.current = null;
    trackRef.current?.classList.remove("is-auto-scrolling");
  };

  const pauseAutoplay = () => {
    autoplayPausedRef.current = true;
    setAutoplayPaused(true);
    cancelAutoScroll();
  };

  const setIndex = (index: number, focus = false, auto = false) => {
    const next = Math.max(0, Math.min(CASE_STUDIES.length - 1, index));
    if (!auto) pauseAutoplay();

    const trackNode = trackRef.current;
    const card = cardRefs.current[next];
    if (!trackNode || !card) {
      setActiveIndex(next);
      if (focus) triggerRefs.current[next]?.focus({ preventScroll: true });
      return;
    }

    const left = card.offsetLeft + card.offsetWidth / 2 - trackNode.clientWidth / 2;
    if (auto && !reduce) {
      cancelAutoScroll();
      setActiveIndex(next);
      const startLeft = trackNode.scrollLeft;
      if (Math.abs(left - startLeft) < 1) {
        setActiveIndex(next);
      } else {
        const startTime = window.performance.now();
        autoScrollTarget.current = next;
        trackNode.classList.add("is-auto-scrolling");
        const animateScroll = (now: number) => {
          if (autoScrollTarget.current !== next || autoplayPausedRef.current) return;
          const progress = Math.min(1, (now - startTime) / 500);
          const eased = 1 - Math.pow(1 - progress, 3);
          trackNode.scrollLeft = startLeft + (left - startLeft) * eased;
          if (progress < 1) {
            autoScrollFrame.current = window.requestAnimationFrame(animateScroll);
            return;
          }
          trackNode.scrollLeft = left;
          autoScrollFrame.current = 0;
          autoScrollTarget.current = null;
          trackNode.classList.remove("is-auto-scrolling");
          setActiveIndex(next);
        };
        autoScrollFrame.current = window.requestAnimationFrame(animateScroll);
      }
    } else {
      cancelAutoScroll();
      setActiveIndex(next);
      trackNode.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    }
    if (focus) triggerRefs.current[next]?.focus({ preventScroll: true });
  };

  const toggleAutoplay = () => {
    if (autoplayPaused) {
      autoplayPausedRef.current = false;
      setAutoplayPaused(false);
      setIsCaseSectionFocused(false);
      if (activeIndex === CASE_STUDIES.length - 1) setIndex(0, false, true);
      return;
    }
    pauseAutoplay();
  };

  const isAutoplayRunning =
    !reduce && isProjectWorldsVisible && isDocumentVisible && !isWorkHovered && !isCaseSectionFocused && !autoplayPaused;

  useEffect(() => {
    if (!isAutoplayRunning) return;
    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % CASE_STUDIES.length;
      setIndex(nextIndex, false, true);
    }, PROJECT_AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isAutoplayRunning]);

  useEffect(() => {
    if (reduce) cancelAutoScroll();
  }, [reduce]);

  const toggle = (study: CaseStudy, index: number) => {
    pauseAutoplay();
    setActiveIndex(index);
    setOpenId((current) => {
      const next = current === study.id ? null : study.id;
      if (next) track("case_study_open", { project: study.title });
      return next;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let next = activeIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next += 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next -= 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = CASE_STUDIES.length - 1;
    else return;
    event.preventDefault();
    setIndex(next, true);
  };

  const handleScroll = () => {
    if (scrollFrame.current) return;
    scrollFrame.current = window.requestAnimationFrame(() => {
      scrollFrame.current = 0;
      const trackNode = trackRef.current;
      if (!trackNode || autoScrollTarget.current !== null) return;
      const center = trackNode.getBoundingClientRect().left + trackNode.clientWidth / 2;
      let closestIndex = activeIndex;
      let closestDistance = Number.POSITIVE_INFINITY;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      setActiveIndex((current) => current === closestIndex ? current : closestIndex);
    });
  };

  useEffect(() => {
    const onPointerMove = (event: globalThis.PointerEvent) => {
      const drag = pointerDrag.current;
      const trackNode = trackRef.current;
      if (!drag || drag.pointerId !== event.pointerId || !trackNode) return;
      const delta = event.clientX - drag.startX;
      if (!drag.moved && Math.abs(delta) > 6) {
        drag.moved = true;
        trackNode.classList.add("is-dragging");
      }
      if (drag.moved) {
        event.preventDefault();
        trackNode.scrollLeft = drag.startLeft - delta;
      }
    };

    const onPointerEnd = (event: globalThis.PointerEvent) => {
      const drag = pointerDrag.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      if (drag.moved) {
        suppressClick.current = true;
        window.setTimeout(() => { suppressClick.current = false; }, 250);
      }
      pointerDrag.current = null;
      trackRef.current?.classList.remove("is-dragging");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      if (scrollFrame.current) window.cancelAnimationFrame(scrollFrame.current);
      if (autoScrollFrame.current) window.cancelAnimationFrame(autoScrollFrame.current);
      autoScrollTarget.current = null;
      trackRef.current?.classList.remove("is-auto-scrolling");
    };
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    pauseAutoplay();
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    pointerDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  };

  const selectWorld = (index: number) => {
    pauseAutoplay();
    setActiveIndex(index);
    const trackNode = trackRef.current;
    const card = cardRefs.current[index];
    if (!trackNode || !card) return;
    const left = card.offsetLeft + card.offsetWidth / 2 - trackNode.clientWidth / 2;
    trackNode.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="work"
      className="selected-work-section border-t border-hairline-dark bg-deep-charcoal text-cream"
      onFocusCapture={() => setIsCaseSectionFocused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setIsCaseSectionFocused(false);
        }
      }}
    >
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <SectionHeader
          folio="03"
          eyebrow="Selected Work"
          title="Case studies & strategic outcomes"
          intro="Five engagements, with the context, scope, interventions, tools and outcomes kept together in each case file."
          tone="dark"
        />

        <ProjectWorlds
          worldRef={projectWorldsRef}
          activeIndex={activeIndex}
          onSelect={selectWorld}
          autoPlaying={isAutoplayRunning}
          reduce={reduce}
          onPointerEnter={(event) => { if (shouldPauseOnHover(event.pointerType)) setIsWorkHovered(true); }}
          onPointerLeave={(event) => { if (event.pointerType === "mouse") setIsWorkHovered(false); }}
        />

        <div id="case-stack-start" tabIndex={-1} className="case-stack-start mt-12 flex flex-col gap-4 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-[1.1rem] font-semibold tracking-[-0.04em] text-cream">Choose a case</h3>
            <p id="case-stack-help" className="mt-1 max-w-[28rem] text-[0.76rem] leading-relaxed text-white/65">
              Swipe or drag the covers. Select a case to open the full story; arrow keys and the controls move between cases.
            </p>
          </div>
          <div className="case-stack-controls flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous case study"
              aria-controls="case-studies-accordion"
              disabled={activeIndex === 0}
              onClick={() => setIndex(activeIndex - 1)}
              className="case-nav-button"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              aria-controls="case-studies-accordion"
              disabled={activeIndex === CASE_STUDIES.length - 1}
              onClick={() => setIndex(activeIndex + 1)}
              className="case-nav-button"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            {!reduce && (
              <button
                type="button"
                aria-label={autoplayPaused ? "Resume automatic case rotation" : "Pause automatic case rotation"}
                aria-controls="case-studies-accordion"
                title={autoplayPaused ? "Resume automatic case rotation" : "Pause automatic case rotation"}
                onClick={toggleAutoplay}
                className="case-nav-button case-autoplay-button"
              >
                {autoplayPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
            )}
            <span className="ml-2 min-w-[3.6rem] text-right font-mono text-[0.68rem] text-white/70 tnum" aria-live={isAutoplayRunning ? "off" : "polite"} aria-atomic="true">
              {String(activeIndex + 1).padStart(2, "0")} / {String(CASE_STUDIES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div
          id="case-studies-accordion"
          ref={trackRef}
          role="region"
          aria-label="Interactive case-study stack"
          aria-describedby="case-stack-help"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerEnter={(event) => { if (shouldPauseOnHover(event.pointerType)) setIsWorkHovered(true); }}
          onPointerLeave={(event) => { if (event.pointerType === "mouse") setIsWorkHovered(false); }}
          onWheel={(event) => {
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) pauseAutoplay();
          }}
          onTouchStart={pauseAutoplay}
          onClickCapture={handleClickCapture}
          className="case-study-stack mt-5 flex gap-4 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline-offset-4"
        >
          {CASE_STUDIES.map((study, index) => (
            <CaseRow
              key={study.id}
              study={study}
              index={index}
              isOpen={openId === study.id}
              isActive={activeIndex === index}
              onToggle={() => toggle(study, index)}
              setCardRef={(node) => { cardRefs.current[index] = node; }}
              setTriggerRef={(node) => { triggerRefs.current[index] = node; }}
            />
          ))}
        </div>

        <p className="mt-3 text-[0.68rem] leading-relaxed text-white/58">
          Results describe selected projects and time periods. Past performance is not a promise of future outcomes.
        </p>
      </div>
    </section>
  );
}

function shouldPauseOnHover(pointerType: string) {
  return pointerType === "mouse" && window.matchMedia("(min-width: 768px) and (hover: hover)").matches;
}

function ProjectWorlds({
  worldRef,
  activeIndex,
  onSelect,
  autoPlaying,
  reduce,
  onPointerEnter,
  onPointerLeave,
}: {
  worldRef: Ref<HTMLDivElement>;
  activeIndex: number;
  onSelect: (index: number) => void;
  autoPlaying: boolean;
  reduce: boolean;
  onPointerEnter: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerLeave: (event: ReactPointerEvent<HTMLDivElement>) => void;
}) {
  const selected = CASE_STUDIES[activeIndex];
  const world = PROJECT_WORLDS[selected.id];

  return (
    <div
      ref={worldRef}
      className={`project-world ${world.className}`}
      role="group"
      aria-label="Project worlds"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="project-world-topline">
        <p className="eyebrow text-lime">Project worlds <span aria-hidden="true">/</span> select a case</p>
        <p className="project-world-instruction">Select a company to preview its case</p>
      </div>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={selected.id}
          className="project-world-scene"
          initial={reduce ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: -18 }}
          transition={reduce ? { duration: 0 } : { duration: 0.28, ease: EASE_OUT }}
        >
          <div className="project-world-mark" aria-hidden="true">{world.mark}</div>
          <figure className="project-world-art">
            <img
              src={world.image}
              alt={world.imageAlt}
              width={1264}
              height={848}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="project-world-copy" aria-live={autoPlaying ? "off" : "polite"} aria-atomic="true">
            <p className="project-world-name">{world.name}</p>
            <p className="project-world-metric">{world.metric}</p>
            <p className="project-world-metric-label">{world.metricLabel}</p>
            <p className="project-world-summary">{world.summary}</p>
          </div>
          <div className="project-world-grid" aria-hidden="true" />
          <a href="#case-stack-start" className="project-world-jump">
            View case details <ArrowRight size={15} aria-hidden="true" />
          </a>
        </motion.div>
      </AnimatePresence>
      <div className="project-world-selectors" role="group" aria-label="Select a project">
        {CASE_STUDIES.map((study, index) => (
          <button
            type="button"
            key={study.id}
            data-work-world
            aria-pressed={activeIndex === index}
            onClick={() => onSelect(index)}
            onKeyDown={(event) => {
              if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
              event.preventDefault();
              const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
              const next = (index + direction + CASE_STUDIES.length) % CASE_STUDIES.length;
              onSelect(next);
              event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
            }}
            className="project-world-tab"
          >
            <span>{String(index + 1).padStart(2, "0")}</span> {study.title.replace(" (Egypt)", "")}
          </button>
        ))}
      </div>
    </div>
  );
}

function CaseRow({
  study,
  index,
  isOpen,
  isActive,
  onToggle,
  setCardRef,
  setTriggerRef,
}: {
  study: CaseStudy;
  index: number;
  isOpen: boolean;
  isActive: boolean;
  onToggle: () => void;
  setCardRef: (node: HTMLElement | null) => void;
  setTriggerRef: (node: HTMLButtonElement | null) => void;
}) {
  const reduce = usePrefersReducedMotion();
  const [dragOver, setDragOver] = useState(false);

  return (
    <motion.article
      ref={setCardRef}
      data-cursor="view"
      initial={reduce ? false : { y: 14, clipPath: "inset(0 0 100% 0 round 22px)" }}
      whileInView={{ y: 0, clipPath: "inset(0 0 0 0 round 22px)" }}
      viewport={{ once: true, margin: "-5% 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.66, delay: Math.min(index * 0.04, 0.16), ease: EASE_OUT }}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setDragOver(true); }}
      onPointerLeave={() => setDragOver(false)}
      className={`case-stack-card ${isActive ? "is-active" : ""} ${isOpen ? "is-open" : ""} ${dragOver ? "is-hovered" : ""}`}
    >
      <button
        ref={setTriggerRef}
        type="button"
        id={`case-study-trigger-${study.id}`}
        aria-expanded={isOpen}
        aria-controls={`case-study-details-${study.id}`}
        onClick={onToggle}
        className="case-study-trigger"
      >
        <span className="case-study-topline">
          <span>{String(index + 1).padStart(2, "0")} / {study.subtitle}</span>
          <Mark open={isOpen} />
        </span>
        <span className="case-study-title" role="heading" aria-level={3}>{study.title}</span>
        <span className="case-study-period">
          {PROJECT_PERIODS[study.id] ? `${study.subtitle} · ${PROJECT_PERIODS[study.id]}` : study.subtitle}
        </span>
        <span className="case-study-outcome">{study.outcomes[0]}</span>
        <span className="case-study-expand">{isOpen ? "Collapse details" : "Expand details"} <span aria-hidden="true">→</span></span>
        <span className="case-study-watermark" aria-hidden="true">{PROJECT_WORLDS[study.id].mark}</span>
      </button>

      <motion.div
        id={`case-study-details-${study.id}`}
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                height: { duration: 0.48, ease: EASE_IO },
                opacity: { duration: isOpen ? 0.36 : 0.18, ease: EASE_OUT },
              }
        }
        className="case-study-details overflow-hidden"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="case-study-details-inner">
          <Field label="Context & Objective">
            <p>{study.context}</p>
          </Field>

          <Field label="Scope of Engagement">
            <ul className="case-detail-list">
              {study.scope.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Field>

          <Field label="Strategic Interventions">
            <ol className="case-intervention-list">
              {study.interventions.map((item, interventionIndex) => (
                <li key={item}>
                  <span>{String(interventionIndex + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </Field>

          <Field label="Technical Stack & Core Tools">
            <div className="case-tool-tags">
              {study.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
          </Field>

          <div className="case-outcomes">
            <p className="eyebrow">Measurable Outcomes</p>
            <ul>
              {study.outcomes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="case-detail-field">
      <h4>{label}</h4>
      {children}
    </div>
  );
}
