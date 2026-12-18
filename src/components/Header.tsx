import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { useActiveSection, useScrollY } from "../lib/scroll";
import { EASE_OUT, scrollToSection, scrollToTop, track } from "../lib/motion";
import Magnetic from "./ui/Magnetic";

const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "operating-system", label: "Process" },
  { id: "services", label: "Services" },
  { id: "timeline", label: "Timeline" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

const BOOKING_URL = "https://calendly.com/seelianvesh/30min";

export default function Header() {
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();
  const y = useScrollY();
  const compact = y > 24;

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const go = (id: string) => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    scrollToSection(id);
    if (wasOpen) menuToggleRef.current?.focus();
  };

  const bookCall = (location: string) => {
    track("book_call_click", { location, link_url: BOOKING_URL });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div className="mx-auto max-w-[1320px]">
        <div
          className={`pointer-events-auto relative flex items-center justify-between gap-4 rounded-full border border-black/[0.06] bg-white/90 px-3 shadow-[0_10px_38px_-24px_rgba(28,28,28,0.34)] backdrop-blur-xl transition-[padding,box-shadow] duration-300 sm:px-5 ${
            compact ? "min-h-[58px]" : "min-h-[66px]"
          }`}
        >
          <a
            href="#home"
            id="nav-logo"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full py-2 pl-1 text-left"
            aria-label="Anvesh Seeli, back to top"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-[0.82rem] font-extrabold tracking-[-0.08em] text-ink transition-transform duration-300 group-hover:rotate-6">
              AS
            </span>
            <span className="hidden text-[0.88rem] font-semibold tracking-[-0.045em] text-ink sm:inline">
              Anvesh Seeli
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 rounded-full bg-[#F4F4F1] p-1 lg:flex" aria-label="Primary">
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  id={`nav-item-${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    go(item.id);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative isolate rounded-full px-3.5 py-2 text-[0.72rem] font-medium transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-muted-ink hover:text-ink"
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
              className="rounded-full px-3.5 py-2 text-[0.72rem] font-medium text-muted-ink transition-colors hover:text-ink"
            >
              Articles
            </a>
          </nav>

          <div className="hidden shrink-0 lg:block">
            <Magnetic>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="nav-cta"
                onClick={() => bookCall("header_desktop")}
                className="portfolio-lime-button px-5 py-3 text-[0.72rem]"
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
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-[#F2F3EF] text-ink transition-colors hover:bg-lime lg:hidden"
          >
            {menuOpen ? <X size={18} strokeWidth={1.8} /> : <span className="text-xl leading-none">☰</span>}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              key="mobile-menu"
              aria-label="Mobile"
              initial={reduce ? false : { opacity: 1, y: -8, clipPath: "inset(0 0 100% 0 round 24px)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0 round 24px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, clipPath: "inset(0 0 100% 0 round 24px)" }}
              transition={reduce ? { duration: 0 } : { duration: 0.34, ease: EASE_OUT }}
              className="mt-2 overflow-hidden rounded-[24px] border border-black/[0.06] bg-white p-3 shadow-[0_20px_60px_-30px_rgba(28,28,28,0.3)] lg:hidden"
            >
              <div className="flex flex-col">
                {NAV.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    id={`mobile-nav-item-${item.id}`}
                    aria-current={active === item.id ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      go(item.id);
                    }}
                    initial={reduce ? false : { opacity: 1, x: -10, clipPath: "inset(0 100% 0 0)" }}
                    animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0)" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.38, delay: index * 0.045, ease: EASE_OUT }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-[1.02rem] font-semibold tracking-[-0.04em] text-ink hover:bg-[#F4F4F1]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[0.68rem] font-semibold tracking-[0.08em] text-muted-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.a>
                ))}
                <a
                  href="/articles/"
                  id="mobile-nav-item-articles"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-[1.02rem] font-semibold tracking-[-0.04em] text-ink hover:bg-[#F4F4F1]"
                >
                  <span>Articles</span>
                  <span className="text-[0.68rem] font-semibold tracking-[0.08em] text-muted-ink">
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
                    setMenuOpen(false);
                    menuToggleRef.current?.focus();
                  }}
                  className="portfolio-lime-button mt-3 justify-between px-5 py-4"
                >
                  Book a Call
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <nav
          id="no-js-mobile-navigation"
          aria-label="Page sections"
          className="no-js-mobile-navigation pointer-events-auto mt-2 flex-col gap-1 rounded-[24px] border border-black/[0.06] bg-white p-3 shadow-[0_20px_60px_-30px_rgba(28,28,28,0.3)]"
        >
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-2xl px-4 py-3 text-[0.94rem] font-semibold text-ink"
            >
              {item.label}
            </a>
          ))}
          <a href="/articles/" className="rounded-2xl px-4 py-3 text-[0.94rem] font-semibold text-ink">
            Articles
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-lime-button mt-2 justify-between px-5 py-4"
          >
            Book a Call
            <ArrowRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
