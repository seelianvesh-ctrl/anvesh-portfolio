import { useEffect, useRef, useState } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import type Lenis from "lenis";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandStrip from "./components/BrandStrip";
import EntitySection from "./components/EntitySection";
import About from "./components/About";
import SelectedWork from "./components/SelectedWork";
import Capabilities from "./components/Capabilities";
import OperatingSystem from "./components/OperatingSystem";
import Services from "./components/Services";
import Timeline from "./components/Timeline";
import Credentials from "./components/Credentials";
import GrowthNotes from "./components/GrowthNotes";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import ResumeGateModal from "./components/ResumeGateModal";
import CustomCursor from "./components/ui/CustomCursor";
import ScrollProgress from "./components/ui/ScrollProgress";
import ChapterRail from "./components/ui/ChapterRail";
import {
  scrollToElement,
  scrollToTop,
  setLenis,
  usePrefersReducedMotion,
} from "./lib/motion";
import { startScrollTracking } from "./lib/scroll";

const SECTION_IDS = [
  "home",
  "about-anvesh-seeli",
  "about",
  "work",
  "capabilities",
  "operating-system",
  "services",
  "timeline",
  "credentials",
  "growth-notes",
  "faq",
  "contact",
];

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const systemPrefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReducedMotion !== systemPrefersReducedMotion) return;
    document.documentElement.classList.remove("no-js");
    document.documentElement.classList.add("js");
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("resume") !== "gate") return;
    const timer = window.setTimeout(() => {
      (window as unknown as { openResumeGate?: () => void }).openResumeGate?.();
    }, 350);
    window.history.replaceState({}, "", "/");
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => startScrollTracking(SECTION_IDS), []);

  useEffect(() => {
    const restoreFragment = () => {
      let id = "";
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }

      const target = id ? document.getElementById(id) : null;
      if (target) scrollToElement(target);
      else if (!id) scrollToTop();
    };

    const restoreInitialFragment = () => {
      if (window.location.hash) window.requestAnimationFrame(restoreFragment);
    };

    window.addEventListener("popstate", restoreFragment);
    window.addEventListener("hashchange", restoreFragment);
    restoreInitialFragment();
    return () => {
      window.removeEventListener("popstate", restoreFragment);
      window.removeEventListener("hashchange", restoreFragment);
    };
  }, []);

  return (
    <LenisRoot>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <BrandStrip />
        <EntitySection />
        <About />
        <SelectedWork />
        <Capabilities />
        <OperatingSystem />
        <Services />
        <Timeline />
        <Credentials />
        <GrowthNotes />
        <FAQ />
        <Contact />
      </main>
      <ChapterRail />
      <ResumeGateModal resumeUrl="/resume.pdf" />
    </LenisRoot>
  );
}

function LenisRoot({ children }: { children: React.ReactNode }) {
  const [smoothScroll, setSmoothScroll] = useState(false);
  const [ready, setReady] = useState(false);
  const lenisRef = useRef<LenisRef | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSmoothScroll(!preference.matches);
    update();
    setReady(true);
    if (typeof preference.addEventListener === "function") {
      preference.addEventListener("change", update);
      return () => preference.removeEventListener("change", update);
    }
    preference.addListener(update);
    return () => preference.removeListener(update);
  }, []);

  useEffect(() => {
    const instance = lenisRef.current?.lenis as Lenis | undefined;
    setLenis(instance ?? null);
    return () => setLenis(null);
  }, [ready, smoothScroll]);

  if (!ready || !smoothScroll) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ lerp: 0.1, wheelMultiplier: 0.9, smoothWheel: true }}
    >
      {children}
    </ReactLenis>
  );
}
