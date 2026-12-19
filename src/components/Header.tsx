import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useActiveSection, useScrollY } from "../lib/scroll";
import { EASE_OUT, scrollToSection, track, usePrefersReducedMotion } from "../lib/motion";
import Magnetic from "./ui/Magnetic";

const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "operating-system", label: "Blueprint" },
  { id: "services", label: "Services" },
  { id: "timeline", label: "Timeline" },
  { id: "credentials", label: "Credentials" },
  { id: "growth-notes", label: "Notes" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

const DESKTOP_NAV = [
  { id: "work", label: "Work" },
  { id: "operating-system", label: "Blueprint" },
  { id: "timeline", label: "Timeline" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

const SECTION_TARGET: Record<string, string> = {
  work: "case-stack-start",
};

function sectionTarget(id: string) {
  return SECTION_TARGET[id] ?? id;
}
const BOOKING_URL = "https://calendly.com/seelianvesh/30min";

function isUnmodifiedPrimaryClick(event: ReactMouseEvent<HTMLAnchorElement>) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/** Keep an exiting menu out of the tab order and accessibility tree. */
function PresenceAwareNav(props: ComponentProps<typeof motion.nav>) {
  const isPresent = useIsPresent();
  return <motion.nav {...props} aria-hidden={!isPresent} inert={!isPresent} />;
}

export default function Header() {
  const reduce = usePrefersReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();
  const y = useScrollY();
  const compact = y > 24;

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 1280px)").matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const navigateToSection = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isUnmodifiedPrimaryClick(event)) return;

    // Keep the anchor's native fragment behavior if the target or enhancement
    // is unavailable. The custom scroll is only an enhancement to a real link.
    if (!scrollToSection(id)) return;
    event.preventDefault();

    if (menuOpen) {
      setMenuOpen(false);
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
    }
  };

  const closeMenuAndRestoreFocus = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuToggleRef.current?.focus());
  };

  const bookCall = (location: string) => {
    track("book_call_click", { location, link_url: BOOKING_URL });
  };

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div className="mx-auto max-w-[1360px]">
        <div
          className={`site-header-bar pointer-events-auto relative flex items-center justify-between gap-3 rounded-full border px-3 shadow-[0_18px_55px_-34px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-[min-height,box-shadow] duration-300 sm:gap-4 sm:px-5 ${
            compact ? "min-h-[58px]" : "min-h-[66px]"
          }`}
        >
          <a
            href="#home"
            id="nav-logo"
            onClick={(event) => navigateToSection(event, "home")}
            className="group flex shrink-0 items-center gap-2.5 rounded-full py-2 pl-1 text-left"
            aria-label="Anvesh Seeli, back to top"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-[0.78rem] font-extrabold tracking-[-0.08em] text-ink transition-transform duration-300 group-hover:rotate-6">
              AS
            </span>
            <span className="hidden text-[0.85rem] font-semibold tracking-[-0.045em] text-cream sm:inline">
              Anvesh Seeli
            </span>
          </a>

          <nav className="site-primary-nav hidden items-center gap-0.5 rounded-full p-1 xl:flex" aria-label="Primary">
            {DESKTOP_NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${sectionTarget(item.id)}`}
                  id={`nav-item-${item.id}`}
                  onClick={(event) => navigateToSection(event, sectionTarget(item.id))}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative isolate rounded-full px-2.5 py-2 text-[0.68rem] font-medium transition-colors duration-200 2xl:px-3 ${
                    isActive ? "text-ink" : "text-white/72 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-lime"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 390, damping: 32, mass: 0.6 }
                      }
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
            <a
              href="/articles/"
              id="nav-item-articles"
              className="rounded-full px-2.5 py-2 text-[0.68rem] font-medium text-white/72 transition-colors hover:text-white 2xl:px-3"
            >
              Articles
            </a>
          </nav>

          <div className="hidden shrink-0 xl:block">
            <Magnetic>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="nav-cta"
                onClick={() => bookCall("header_desktop")}
                className="portfolio-lime-button px-4 py-3 text-[0.7rem] sm:px-5"
              >
                Book a Call
                <ArrowRight size={14} strokeWidth={1.8} />
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            id="mobile-menu-toggle"
            ref={menuToggleRef}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/[0.08] text-cream transition-colors hover:border-lime hover:bg-lime hover:text-ink xl:hidden"
          >
            {menuOpen ? <X size={19} strokeWidth={1.8} /> : <Menu size={19} strokeWidth={1.8} />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <PresenceAwareNav
              id="mobile-navigation"
              key="mobile-menu"
              aria-label="Mobile"
              initial={reduce ? false : { opacity: 0, y: -8, clipPath: "inset(0 0 100% 0 round 24px)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0 round 24px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, clipPath: "inset(0 0 100% 0 round 24px)" }}
              transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT }}
              className="site-mobile-nav pointer-events-auto mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-[24px] border p-3 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.65)] xl:hidden"
            >
              <div className="flex flex-col">
                {NAV.map((item, index) => (
                  <a
                    key={item.id}
                    href={`#${sectionTarget(item.id)}`}
                    id={`mobile-nav-item-${item.id}`}
                    aria-current={active === item.id ? "location" : undefined}
                    onClick={(event) => navigateToSection(event, sectionTarget(item.id))}
                    className={`flex min-h-12 items-center justify-between rounded-2xl px-4 py-3 text-[0.96rem] font-semibold tracking-[-0.04em] transition-colors ${
                      active === item.id ? "bg-lime text-ink" : "text-cream hover:bg-white/[0.08]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[0.66rem] font-semibold tracking-[0.08em] opacity-60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                ))}
                <a
                  href="/articles/"
                  id="mobile-nav-item-articles"
                  onClick={closeMenuAndRestoreFocus}
                  className="flex min-h-12 items-center justify-between rounded-2xl px-4 py-3 text-[0.96rem] font-semibold tracking-[-0.04em] text-cream transition-colors hover:bg-white/[0.08]"
                >
                  <span>Articles</span>
                  <span className="text-[0.66rem] font-semibold tracking-[0.08em] opacity-60">
                    {String(NAV.length + 1).padStart(2, "0")}
                  </span>
                </a>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="mobile-nav-cta"
                  onClick={() => {
                    bookCall("header_mobile");
                    closeMenuAndRestoreFocus();
                  }}
                  className="portfolio-lime-button mt-3 min-h-12 justify-between px-5 py-3.5"
                >
                  Book a Call
                  <ArrowRight size={16} />
                </a>
              </div>
            </PresenceAwareNav>
          )}
        </AnimatePresence>

        <nav
          id="no-js-mobile-navigation"
          aria-label="Page sections"
          className="no-js-mobile-navigation pointer-events-auto mt-2 max-h-[calc(100dvh-6.5rem)] flex-col gap-1 overflow-y-auto overscroll-contain rounded-[24px] border border-white/15 bg-[#132018] p-3 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.65)]"
        >
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${sectionTarget(item.id)}`}
              className="min-h-12 rounded-2xl px-4 py-3 text-[0.94rem] font-semibold text-cream"
            >
              {item.label}
            </a>
          ))}
          <a href="/articles/" className="min-h-12 rounded-2xl px-4 py-3 text-[0.94rem] font-semibold text-cream">
            Articles
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-lime-button mt-2 min-h-12 justify-between px-5 py-4"
          >
            Book a Call
            <ArrowRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
