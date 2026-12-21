/**
 * Shared active-section tracking.
 *
 * Use a thin IntersectionObserver band at the reading line so mobile scrolling
 * doesn't trigger a component render or scan every section on every frame.
 */
import { useEffect, useState } from "react";

type SectionListener = (id: string) => void;

const sectionListeners = new Set<SectionListener>();
const activeSections = new Set<string>();

let sectionIds: string[] = [];
let activeId = "";
let sectionObserver: IntersectionObserver | null = null;
let frame = 0;

function setActiveSection(next: string) {
  if (!next || next === activeId) return;
  activeId = next;
  sectionListeners.forEach((listener) => listener(next));
}

function measureActiveSection() {
  frame = 0;
  if (!sectionIds.length) return;

  const line = window.innerHeight * 0.34;
  let next = sectionIds[0];

  for (const id of sectionIds) {
    const element = document.getElementById(id);
    if (!element) continue;
    if (element.getBoundingClientRect().top - line <= 0) next = id;
  }

  setActiveSection(next);
}

function scheduleMeasure() {
  if (frame) return;
  frame = requestAnimationFrame(measureActiveSection);
}

function observeSections() {
  sectionObserver?.disconnect();
  activeSections.clear();

  const viewportHeight = Math.max(1, window.innerHeight);
  const topInset = Math.round(viewportHeight * 0.34);
  const bottomInset = Math.max(0, viewportHeight - topInset - 2);

  sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const id = (entry.target as HTMLElement).id;
      if (entry.isIntersecting) activeSections.add(id);
      else activeSections.delete(id);
    }

    for (let index = sectionIds.length - 1; index >= 0; index -= 1) {
      const candidate = sectionIds[index];
      if (activeSections.has(candidate)) {
        setActiveSection(candidate);
        return;
      }
    }

    // When scrolling upward across a gap, move back to the previous section
    // as soon as the active section leaves the reading line from below.
    const crossedUpward = entries.some((entry) => {
      const id = (entry.target as HTMLElement).id;
      return (
        id === activeId &&
        !entry.isIntersecting &&
        entry.rootBounds !== null &&
        entry.boundingClientRect.top >= entry.rootBounds.bottom
      );
    });
    if (crossedUpward) {
      const previousIndex = sectionIds.indexOf(activeId) - 1;
      if (previousIndex >= 0) setActiveSection(sectionIds[previousIndex]);
    }
  }, {
    rootMargin: `-${topInset}px 0px -${bottomInset}px 0px`,
    threshold: 0,
  });

  for (const id of sectionIds) {
    const element = document.getElementById(id);
    if (element) sectionObserver.observe(element);
  }
}

/** Begins tracking; returns a disposer. Safe to call more than once. */
export function startScrollTracking(ids: string[]) {
  sectionIds = ids;
  measureActiveSection();

  if (typeof IntersectionObserver !== "undefined") {
    observeSections();
    window.addEventListener("resize", observeSections, { passive: true });
    return () => {
      window.removeEventListener("resize", observeSections);
      sectionObserver?.disconnect();
      sectionObserver = null;
      activeSections.clear();
    };
  }

  window.addEventListener("scroll", scheduleMeasure, { passive: true });
  window.addEventListener("resize", scheduleMeasure, { passive: true });
  scheduleMeasure();
  return () => {
    window.removeEventListener("scroll", scheduleMeasure);
    window.removeEventListener("resize", scheduleMeasure);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
}

export function subscribeSections(listener: SectionListener) {
  sectionListeners.add(listener);
  return () => {
    sectionListeners.delete(listener);
  };
}

/** Id of the section currently under the reading line. */
export function useActiveSection() {
  const [id, setId] = useState(activeId);
  useEffect(() => {
    const unsubscribe = subscribeSections(setId);
    setId(activeId);
    return unsubscribe;
  }, []);
  return id;
}
