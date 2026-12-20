import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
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

type DesktopDestination =
  | { id: string; label: string; detail: string }
  | { href: string; label: string; detail: string; anchorId?: string };

type DesktopNavItem = {
  id: string;
  label: string;
  activeIds?: string[];
  children?: DesktopDestination[];
};

const DESKTOP_NAV: DesktopNavItem[] = [
  {
    id: "about",
    label: "About",
    activeIds: ["about", "about-anvesh-seeli", "timeline", "credentials"],
    children: [
      { id: "about-anvesh-seeli", label: "About Anvesh", detail: "Background and operating profile" },
      { id: "timeline", label: "Career timeline", detail: "Roles, dates, and impact" },
      { id: "credentials", label: "Education & credentials", detail: "Academic and technical foundation" },
    ],
  },
  { id: "work", label: "Work" },
  {
    id: "capabilities",
    label: "Capabilities",
    activeIds: ["capabilities", "operating-system"],
    children: [
      { id: "operating-system", label: "Growth Blueprint", detail: "Diagnose. Prove. Improve. Repeat." },
    ],
  },
  {
    id: "services",
    label: "Services",
    children: [
      { id: "service-audit", label: "Performance Marketing Audit", detail: "Find waste and unlock headroom" },
      { id: "service-sprint", label: "Growth Strategy Sprint", detail: "Build a focused 90-day plan" },
      { id: "service-measurement", label: "Measurement & Attribution Audit", detail: "Make the numbers trustworthy" },
      { id: "service-fractional", label: "Fractional Performance Support", detail: "Add senior growth capacity" },
    ],
  },
  {
    id: "growth-notes",
    label: "Insights",
    activeIds: ["growth-notes", "faq"],
    children: [
      { id: "growth-notes", label: "Growth Notes", detail: "Short operator perspectives" },
      { href: "/articles/", anchorId: "nav-item-articles", label: "Articles", detail: "Field notes and practical guides" },
      { id: "faq", label: "FAQs", detail: "Answers about scope and fit" },
    ],
  },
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
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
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
      setOpenDesktopMenu(null);
      if (window.matchMedia("(min-width: 1024px)").matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const closeDesktopMenu = () => setOpenDesktopMenu(null);
    window.addEventListener("resize", closeDesktopMenu, { passive: true });
    return () => window.removeEventListener("resize", closeDesktopMenu);
  }, []);

  const navigateToSection = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isUnmodifiedPrimaryClick(event)) return;

    // Keep the anchor's native fragment behavior if the target or enhancement
    // is unavailable. The custom scroll is only an enhancement to a real link.
    if (!scrollToSection(id)) return;
    event.preventDefault();
    setOpenDesktopMenu(null);

    if (menuOpen) {
      setMenuOpen(false);
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
    }
  };

  const closeMenuAndRestoreFocus = () => {
    setMenuOpen(false);
    setOpenDesktopMenu(null);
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

          <nav className="site-primary-nav hidden items-center gap-0.5 rounded-full p-1 lg:flex" aria-label="Primary">
            {DESKTOP_NAV.map((item) => {
              const isActive = item.activeIds?.includes(active) ?? active === item.id;
              const isOpen = openDesktopMenu === item.id;
              const submenuId = `desktop-submenu-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`site-nav-item ${isOpen ? "is-open" : ""}`}
                  onMouseEnter={() => {
                    if (item.children) setOpenDesktopMenu(item.id);
                  }}
                  onMouseLeave={(event) => {
                    if (!event.currentTarget.contains(document.activeElement)) {
                      setOpenDesktopMenu((current) => current === item.id ? null : current);
                    }
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setOpenDesktopMenu((current) => current === item.id ? null : current);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Escape" || !isOpen) return;
                    event.preventDefault();
                    event.stopPropagation();
                    setOpenDesktopMenu(null);
                    event.currentTarget.querySelector<HTMLButtonElement>(".site-nav-toggle")?.focus();
                  }}
                >
                  <div className={`site-nav-trigger ${isActive ? "is-current" : ""}`}>
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-pill"
                        className="site-nav-active-pill"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 390, damping: 32, mass: 0.6 }
                        }
                      />
                    )}
                    <a
                      href={`#${sectionTarget(item.id)}`}
                      id={`nav-item-${item.id}`}
                      onClick={(event) => navigateToSection(event, sectionTarget(item.id))}
                      aria-current={isActive ? "location" : undefined}
                      className="site-nav-link"
                    >
                      {item.label}
                    </a>
                    {item.children && (
                      <button
                        type="button"
                        id={`desktop-nav-toggle-${item.id}`}
                        className="site-nav-toggle"
                        aria-label={`${isOpen ? "Close" : "Open"} ${item.label} subsections`}
                        aria-expanded={isOpen}
                        aria-controls={submenuId}
                        onClick={() => setOpenDesktopMenu((current) => current === item.id ? null : item.id)}
                      >
                        <ChevronDown size={12} strokeWidth={2} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {item.children && (
                    <div
                      id={submenuId}
                      className="site-desktop-dropdown"
                      role="group"
                      aria-label={`${item.label} subsections`}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="site-desktop-dropdown-surface">
                        <p className="site-dropdown-eyebrow">Explore {item.label}</p>
                        {item.children.map((destination) => {
                          const isSection = "id" in destination;
                          const destinationId = isSection ? destination.id : undefined;
                          const href = isSection
                            ? `#${sectionTarget(destination.id)}`
                            : destination.href;
                          const handleClick = isSection
                            ? (event: ReactMouseEvent<HTMLAnchorElement>) => navigateToSection(event, sectionTarget(destination.id))
                            : () => setOpenDesktopMenu(null);

                          return (
                            <a
                              key={isSection ? destination.id : destination.href}
                              id={isSection
                                ? `desktop-subitem-${item.id}-${destination.id}`
                                : destination.anchorId ?? `desktop-subitem-${item.id}-link`}
                              href={href}
                              aria-current={isSection && active === destination.id ? "location" : undefined}
                              onClick={handleClick}
                              className="site-desktop-dropdown-link"
                            >
                              <span className="site-dropdown-copy">
                                <strong>{destination.label}</strong>
                                <small>{destination.detail}</small>
                              </span>
                              <ArrowRight className="site-dropdown-arrow" size={14} aria-hidden="true" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="site-header-cta hidden shrink-0 lg:block">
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
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/[0.08] text-cream transition-colors hover:border-lime hover:bg-lime hover:text-ink lg:hidden"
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
              className="site-mobile-nav pointer-events-auto mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-[24px] border p-3 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.65)] lg:hidden"
            >
              <div className="flex flex-col">
                {NAV.map((item, index) => {
                  const isActive = item.id === "about"
                    ? active === "about" || active === "about-anvesh-seeli"
                    : active === item.id;

                  return (
                    <a
                      key={item.id}
                      href={`#${sectionTarget(item.id)}`}
                      id={`mobile-nav-item-${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(event) => navigateToSection(event, sectionTarget(item.id))}
                      className={`flex min-h-12 items-center justify-between rounded-2xl px-4 py-3 text-[0.96rem] font-semibold tracking-[-0.04em] transition-colors ${
                        isActive ? "bg-lime text-ink" : "text-cream hover:bg-white/[0.08]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[0.66rem] font-semibold tracking-[0.08em] opacity-60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </a>
                  );
                })}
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
