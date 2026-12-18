import { useEffect, useRef, useState } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import type Lenis from "lenis";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import EntitySection from "./components/EntitySection";
import BrandStrip from "./components/BrandStrip";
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
import { setLenis } from "./lib/motion";
import { startScrollTracking } from "./lib/scroll";

const SECTION_IDS = [
  "home",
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
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("resume") !== "gate") return;
    const timer = window.setTimeout(() => {
      (window as unknown as { openResumeGate?: () => void }).openResumeGate?.();
    }, 350);
    window.history.replaceState({}, "", "/");
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => startScrollTracking(SECTION_IDS), []);

  return (
    <LenisRoot>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <BrandStrip />
        <About />
        <EntitySection />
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
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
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
