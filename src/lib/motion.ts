/**
 * Shared motion language.
 *
 * One easing family for the whole site (out-quint for reveals, in-out-quart for
 * size changes) so movement feels authored rather than assembled. Every helper
 * degrades to a plain fade when the visitor asks for reduced motion.
 */
import { useEffect, useRef, useState } from "react";
import type Lenis from "lenis";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IO: [number, number, number, number] = [0.65, 0, 0.35, 1];

/** JavaScript equivalent of the shared cubic-bezier used by the interface. */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sample = (a: number, b: number, t: number) =>
    3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t ** 2 + t ** 3;
  const derivative = (a: number, b: number, t: number) =>
    3 * a * (1 - t) ** 2 + 6 * (b - a) * (1 - t) * t + 3 * (1 - b) * t ** 2;

  return (progress: number) => {
    let t = progress;
    for (let i = 0; i < 5; i += 1) {
      const error = sample(x1, x2, t) - progress;
      const slope = derivative(x1, x2, t);
      if (Math.abs(error) < 0.00001 || Math.abs(slope) < 0.00001) break;
      t -= error / slope;
    }
    return sample(y1, y2, Math.max(0, Math.min(1, t)));
  };
}

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export const DUR = {
  quick: 0.32,
  base: 0.62,
  slow: 0.95,
} as const;

/** Trigger point used by every scroll reveal on the page. */
export const VIEWPORT = { once: true, margin: "-8% 0px -12% 0px" } as const;

/**
 * Read the OS motion preference after hydration so server-rendered motion props
 * match the browser's first render. The HTML `no-js` fallback keeps reveals
 * visible until this preference has been applied.
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setPrefersReducedMotion(preference.matches);
      document.documentElement.classList.toggle("reduce-motion", preference.matches);
    };
    update();
    if (typeof preference.addEventListener === "function") {
      preference.addEventListener("change", update);
      return () => preference.removeEventListener("change", update);
    }
    preference.addListener(update);
    return () => preference.removeListener(update);
  }, []);

  return prefersReducedMotion;
}

type RevealOptions = {
  /** Travel distance in px. */
  distance?: number;
  /** Seconds. */
  delay?: number;
  /** Seconds. */
  duration?: number;
  /** Cross-fade from below instead of a straight rise. */
  from?: "below" | "left" | "none";
};

/**
 * One-shot entrance with a masked edge and a short directional settle.
 * Reduced-motion visitors receive the final state immediately, without waiting
 * for an in-view observer or seeing content start hidden.
 */
export function useReveal({
  distance = 14,
  delay = 0,
  duration = DUR.base,
  from = "below",
}: RevealOptions = {}) {
  const reduce = usePrefersReducedMotion();

  if (reduce) {
    return {
      initial: false,
      animate: { opacity: 1, x: 0, y: 0, clipPath: "inset(0 0 0 0)" },
      transition: { duration: 0 },
    } as const;
  }

  const hidden =
    from === "left"
      ? { opacity: 1, x: -distance, clipPath: "inset(0 100% 0 0)" }
      : from === "none"
        ? { opacity: 1, clipPath: "inset(0 0 100% 0)" }
        : { opacity: 1, y: distance, clipPath: "inset(100% 0 0 0)" };

  return {
    initial: hidden,
    whileInView: { opacity: 1, x: 0, y: 0, clipPath: "inset(0 0 0 0)" },
    viewport: VIEWPORT,
    transition: { duration, delay, ease: EASE_OUT },
  } as const;
}

/**
 * Staggered container/child variants for grouped lists
 * (credentials, notes, capability items).
 */
export function useStagger(step = 0.08) {
  const reduce = usePrefersReducedMotion();

  return {
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: reduce ? 0 : step } },
    },
    item: reduce
      ? { hidden: {}, visible: { transition: { duration: 0 } } }
      : {
          hidden: { opacity: 1, y: 18, clipPath: "inset(100% 0 0 0)" },
          visible: {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0 0 0)",
            transition: { duration: DUR.base, ease: EASE_OUT },
          },
        },
  } as const;
}

/**
 * Tracks which of the given elements is currently crossing the reading line
 * (roughly a third down the viewport). Used for the capability index and the
 * case-file ledger.
 */
export function useActiveIndex(count: number, offset = 0.34) {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * offset;
      let next = 0;
      refs.current.forEach((el, index) => {
        if (el && el.getBoundingClientRect().top - line <= 0) next = index;
      });
      setActive((prev) => (prev === next ? prev : next));
    };

    const request = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [count, offset]);

  const setRef = (index: number) => (el: HTMLElement | null) => {
    refs.current[index] = el;
  };

  return { active, setRef };
}

/** GA4 helper — every interaction event on the page routes through here. */
export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void })
    .gtag;
  if (typeof gtag === "function") gtag("event", event, params);
}

/** Smooth-scrolls an element beneath the floating masthead. */
export function scrollToElement(el: HTMLElement | null, offset = 112) {
  if (!el) return false;

  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (lenisInstance) {
    try {
      lenisInstance.scrollTo(el, {
        offset: -offset,
        duration: reduced ? 0 : 0.82,
        easing: cubicBezier(...EASE_OUT),
      });
      return true;
    } catch {
      // Keep the anchor usable if Lenis is not ready or has been torn down.
    }
  }

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  try {
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  } catch {
    el.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
  }
  return true;
}

export function scrollToTop() {
  if (lenisInstance) {
    try {
      lenisInstance.scrollTo(0, {
        duration: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 0.82,
        easing: cubicBezier(...EASE_OUT),
      });
      return;
    } catch {
      // Fall through to native scrolling below.
    }
  }
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}

/**
 * Enhances a real fragment link: record a history entry, then scroll beneath
 * the fixed header. Callers leave the browser's native anchor behavior intact
 * if this function returns false (for example, if a target is missing).
 */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;

  const hash = `#${encodeURIComponent(id)}`;
  if (window.location.hash !== hash) {
    const destination = `${window.location.pathname}${window.location.search}${hash}`;
    try {
      window.history.pushState(
        { ...(window.history.state ?? {}), portfolioSection: id },
        "",
        destination,
      );
    } catch {
      return false;
    }
  }

  return scrollToElement(el);
}
