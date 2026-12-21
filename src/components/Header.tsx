import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useActiveSection } from "../lib/scroll";
import { EASE_OUT, scrollToSection, track, usePrefersReducedMotion } from "../lib/motion";
import type { SitePage } from "../lib/pages";
import Magnetic from "./ui/Magnetic";

const NAV = [
  { id: "home", label: "Home", href: "/", page: "home" as SitePage, activeIds: ["home"] },
  { id: "work", label: "Work", href: "/work/", page: "work" as SitePage, activeIds: ["work"] },
  { id: "about", label: "About", href: "/about/", page: "about" as SitePage, activeIds: ["about-anvesh-seeli", "about", "timeline", "credentials"] },
  { id: "capabilities", label: "Expertise", href: "/services/", page: "services" as SitePage, activeIds: ["capabilities", "operating-system", "services", "service-audit", "service-sprint", "service-measurement", "service-fractional", "faq"] },
  { id: "contact", label: "Contact", href: "/#contact", activeIds: ["contact"] },
];

type DesktopDestination = {
  href: string;
  label: string;
  detail: string;
  sectionId?: string;
  anchorId?: string;
};

type DesktopNavItem = {
  id: string;
  label: string;
  href: string;
  page?: SitePage;
  activeIds: string[];
  children?: DesktopDestination[];
};

const DESKTOP_NAV: DesktopNavItem[] = [
  {
    id: "about",
    label: "About",
    href: "/about/",
    page: "about",
    activeIds: ["about-anvesh-seeli", "about", "timeline", "credentials"],
    children: [
      { href: "/about/#about-anvesh-seeli", sectionId: "about-anvesh-seeli", label: "About Anvesh", detail: "Background and operating profile" },
      { href: "/about/#timeline", sectionId: "timeline", label: "Career timeline", detail: "Roles, dates, and impact" },
      { href: "/about/#credentials", sectionId: "credentials", label: "Education & credentials", detail: "Academic and technical foundation" },
    ],
  },
  { id: "work", label: "Work", href: "/work/", page: "work", activeIds: ["work"] },
  {
    id: "capabilities",
    label: "Capabilities",
    href: "/services/#capabilities",
    activeIds: ["capabilities", "operating-system"],
    children: [
      { href: "/services/#operating-system", sectionId: "operating-system", label: "Growth Blueprint", detail: "Diagnose. Prove. Improve. Repeat." },
    ],
  },
  {
    id: "services",
    label: "Services",
    href: "/services/#services",
    activeIds: ["services", "service-audit", "service-sprint", "service-measurement", "service-fractional", "faq"],
    children: [
      { href: "/services/#service-audit", sectionId: "service-audit", label: "Performance Marketing Audit", detail: "Find waste and unlock headroom" },
      { href: "/services/#service-sprint", sectionId: "service-sprint", label: "Growth Strategy Sprint", detail: "Build a focused 90-day plan" },
      { href: "/services/#service-measurement", sectionId: "service-measurement", label: "Measurement & Attribution Audit", detail: "Make the numbers trustworthy" },
      { href: "/services/#service-fractional", sectionId: "service-fractional", label: "Fractional Performance Support", detail: "Add senior growth capacity" },
    ],
  },
  {
    id: "growth-notes",
    label: "Insights",
    href: "/articles/",
    activeIds: ["growth-notes"],
    children: [
      { href: "/#growth-notes", sectionId: "growth-notes", label: "Growth Notes", detail: "Short operator perspectives" },
      { href: "/articles/", anchorId: "nav-item-articles", label: "Articles", detail: "Field notes and practical guides" },
    ],
  },
  { id: "contact", label: "Contact", href: "/#contact", activeIds: ["contact"] },
];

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

export default function Header({ page }: { page: SitePage }) {
  const reduce = usePrefersReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHovered, setMenuHovered] = useState(false);
  const [compact, setCompact] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const compactRef = useRef(false);
  const active = useActiveSection();
  const { scrollY, scrollYProgress } = useScroll();
  const mobileMenuExpanded = menuOpen || menuHovered;
  const progressCircumference = 2 * Math.PI * 8.5;
  const progressDashOffset = useTransform(scrollYProgress, [0, 1], [progressCircumference, 0]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextCompact = latest > 24;
    if (compactRef.current === nextCompact) return;
    compactRef.current = nextCompact;
    setCompact(nextCompact);
  });

  useEffect(() => {
    const initialCompact = scrollY.get() > 24;
    compactRef.current = initialCompact;
    setCompact(initialCompact);
  }, [scrollY]);

  useEffect(() => {
    if (!mobileMenuExpanded) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      setMenuHovered(false);
      menuToggleRef.current?.focus();
    };
    const onResize = () => {
      setOpenDesktopMenu(null);
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setMenuOpen(false);
        setMenuHovered(false);
      }
    };

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuExpanded]);

  useEffect(() => {
    const closeDesktopMenu = () => setOpenDesktopMenu(null);
    window.addEventListener("resize", closeDesktopMenu, { passive: true });
    return () => window.removeEventListener("resize", closeDesktopMenu);
  }, []);

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setMenuHovered(false);
  };

  const navigateToHref = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    if (!isUnmodifiedPrimaryClick(event)) return;

    setOpenDesktopMenu(null);
    const destination = new URL(href, window.location.href);
    const staysOnPage = destination.origin === window.location.origin &&
      destination.pathname === window.location.pathname;

    if (staysOnPage && destination.hash) {
      let id = "";
      try {
        id = decodeURIComponent(destination.hash.slice(1));
      } catch {
        id = destination.hash.slice(1);
      }

      // Keep ordinary link behavior as the fallback if a target is unavailable.
      if (id && scrollToSection(id)) {
        event.preventDefault();
        closeMobileMenu();
        if (mobileMenuExpanded) window.requestAnimationFrame(() => menuToggleRef.current?.focus());
        return;
      }
    }

    closeMobileMenu();
  };

  const toggleMobileMenu = () => {
    if (mobileMenuExpanded) {
      setMenuOpen(false);
      setMenuHovered(false);
      return;
    }
    setMenuOpen(true);
  };

  const bookCall = (location: string) => {
    track("book_call_click", { location, link_url: BOOKING_URL });
  };

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div className="mx-auto max-w-[1360px]">
        <div
          className={`site-header-bar pointer-events-auto relative flex items-center justify-between gap-3 rounded-full border px-3 shadow-[0_18px_55px_-34px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-[min-height,width,box-shadow] duration-300 sm:gap-4 sm:px-5 ${
            compact ? "min-h-[58px]" : "min-h-[66px]"
          } ${mobileMenuExpanded ? "is-mobile-expanded" : ""}`}
        >
          <a
            href={page === "home" ? "#home" : "/"}
            id="nav-logo"
            onClick={(event) => navigateToHref(event, page === "home" ? "#home" : "/")}
            className="group hidden shrink-0 items-center gap-2.5 rounded-full py-2 pl-1 text-left lg:flex"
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
              const isActive = item.page === page || item.activeIds.includes(active);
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
                      href={item.href}
                      id={`nav-item-${item.id}`}
                      onClick={(event) => navigateToHref(event, item.href)}
                      aria-current={isActive ? (item.page === page ? "page" : "location") : undefined}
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
                        {item.children.map((destination) => (
                            <a
                              key={destination.sectionId ?? destination.href}
                              id={destination.anchorId ?? `desktop-subitem-${item.id}-${destination.sectionId ?? "link"}`}
                              href={destination.href}
                              aria-current={destination.sectionId === active ? "location" : undefined}
                              onClick={(event) => navigateToHref(event, destination.href)}
                              className="site-desktop-dropdown-link"
                            >
                              <span className="site-dropdown-copy">
                                <strong>{destination.label}</strong>
                                <small>{destination.detail}</small>
                              </span>
                              <ArrowRight className="site-dropdown-arrow" size={14} aria-hidden="true" />
                            </a>
                        ))}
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

          <div
            className={`site-mobile-dock flex lg:hidden ${mobileMenuExpanded ? "is-expanded" : ""}`}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setMenuHovered(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setMenuHovered(false);
            }}
          >
            <a
              href={page === "home" ? "#home" : "/"}
              id="mobile-nav-item-home"
              aria-current={page === "home" && active === "home" ? "location" : undefined}
              onClick={(event) => navigateToHref(event, page === "home" ? "#home" : "/")}
              className={`site-mobile-home-link ${active === "home" ? "is-active" : ""}`}
            >
              <svg className="site-mobile-progress" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="site-mobile-progress-track" cx="12" cy="12" r="8.5" />
                <motion.circle
                  className="site-mobile-progress-value"
                  cx="12"
                  cy="12"
                  r="8.5"
                  strokeDasharray={progressCircumference}
                  transform="rotate(-90 12 12)"
                  style={{ strokeDashoffset: progressDashOffset }}
                />
                <circle className="site-mobile-progress-core" cx="12" cy="12" r="2.2" />
              </svg>
              <span>Home</span>
            </a>

            <AnimatePresence initial={false}>
              {mobileMenuExpanded && (
                <PresenceAwareNav
                  id="mobile-navigation"
                  key="mobile-menu"
                  aria-label="Primary mobile"
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -6 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
                  className="site-mobile-links"
                >
                  {NAV.filter((item) => item.id !== "home").map((item) => {
                    const isActive = item.page === page || item.activeIds.includes(active);
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        id={`mobile-nav-item-${item.id}`}
                        aria-current={isActive ? (item.page === page ? "page" : "location") : undefined}
                        onClick={(event) => navigateToHref(event, item.href)}
                        className={`site-mobile-nav-link ${isActive ? "is-active" : ""}`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </PresenceAwareNav>
              )}
            </AnimatePresence>

            <button
              type="button"
              id="mobile-menu-toggle"
              ref={menuToggleRef}
              onClick={toggleMobileMenu}
              aria-label={mobileMenuExpanded ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuExpanded}
              aria-controls={mobileMenuExpanded ? "mobile-navigation" : undefined}
              className="site-mobile-menu-toggle"
            >
              {mobileMenuExpanded ? <X size={18} strokeWidth={1.9} /> : <Menu size={19} strokeWidth={1.9} />}
            </button>
          </div>
        </div>

        <nav
          id="no-js-mobile-navigation"
          aria-label="Page sections"
          className="no-js-mobile-navigation pointer-events-auto mt-2 max-h-[calc(100dvh-6.5rem)] flex-col gap-1 overflow-y-auto overscroll-contain rounded-[24px] border border-white/15 bg-[#132018] p-3 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.65)]"
        >
          {NAV.map((item) => (
            <a
              key={item.id}
              href={item.id === "home" && page === "home" ? "#home" : item.href}
              className="min-h-12 rounded-2xl px-4 py-3 text-[0.94rem] font-semibold text-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
