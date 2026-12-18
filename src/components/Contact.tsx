import { motion } from "motion/react";
import {
  ArrowUpRight,
  Calendar,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { scrollToSection, useReveal, track } from "../lib/motion";
import Magnetic from "./ui/Magnetic";

const BOOKING_URL = "https://calendly.com/seelianvesh/30min";

/**
 * Closing panel: the three ways to start, set as pill rows that light up in
 * lime on hover. Same links and analytics events as before.
 */
export default function Contact() {
  const heading = useReveal({ distance: 16 });
  const rows = useReveal({ distance: 16, delay: 0.08 });

  return (
    <section id="contact" className="dark-band relative bg-deep-charcoal text-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <motion.div
          {...heading}
          className="grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-6">
            <p className="eyebrow text-[#E2D9CC]/70">Collaboration</p>
            <h2
              id="contact-heading"
              className="display-2 mt-5 max-w-[32rem] text-cream"
            >
              Let&apos;s engineer your <span className="highlight-marker highlight-marker-dark">growth pipeline.</span>
            </h2>
            <p className="mt-6 max-w-[32rem] text-[0.96rem] leading-relaxed text-white/72 sm:text-[1rem]">
              Whether you want to audit a high-spend account, fix measurement
              that is misleading your budgets, or require fractional growth
              management, let&apos;s explore how we can align your spend with
              business margins.
            </p>
          </div>

          <div
            id="contact-touchpoints"
            className="flex min-w-0 flex-col lg:col-span-6 lg:pl-6"
          >
            <Magnetic className="w-full">
              <Row
                id="calendly-button"
                href={BOOKING_URL}
                external
                icon={<Calendar size={16} strokeWidth={1.25} />}
                kicker="Introductory Session"
                label="Book a 30-Min Call"
                onClick={() =>
                  track("book_call_click", {
                    location: "contact_section",
                    link_url: BOOKING_URL,
                  })
                }
              />
            </Magnetic>
            <Magnetic className="w-full">
              <Row
                id="email-button"
                href="mailto:hi@anveshseeli.com"
                icon={<Mail size={16} strokeWidth={1.25} />}
                kicker="Direct Inquiry"
                label="hi@anveshseeli.com"
                onClick={() => track("email_click")}
              />
            </Magnetic>
            <Magnetic className="w-full">
              <Row
                id="linkedin-button"
                href="https://www.linkedin.com/in/anvesh-seeli/"
                external
                icon={<Linkedin size={16} strokeWidth={1.25} />}
                kicker="Professional Network"
                label="LinkedIn Profile"
                onClick={() => track("linkedin_click")}
              />
            </Magnetic>
          </div>
        </motion.div>

        <motion.div
          {...rows}
          className="mt-14 border-t border-white/10 pt-8"
        >
          <p className="eyebrow text-white/60">Elsewhere</p>
          <div id="social-links" className="mt-5 flex flex-wrap gap-3">
            <Chip
              id="instagram-link"
              href="https://www.instagram.com/the_performanceengineer/"
              icon={<Instagram size={14} strokeWidth={1.25} />}
              label="Instagram"
              onClick={() => track("instagram_click")}
            />
            <Chip
              id="github-link"
              href="https://github.com/seelianvesh-ctrl"
              icon={<Github size={14} strokeWidth={1.25} />}
              label="GitHub"
              onClick={() => track("github_click")}
            />
            <Chip
              id="boldpro-link"
              href="https://in.bold.pro/my/anvesh-seeli-240819164718"
              icon={<Globe size={14} strokeWidth={1.25} />}
              label="Bold.pro"
              onClick={() => track("boldpro_click")}
            />
          </div>
        </motion.div>
      </div>

      <div className="border-t border-white/10 bg-ink">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 px-5 py-8 text-white/60 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div className="flex flex-col gap-1.5 md:flex-row md:items-center md:gap-4">
            <span className="font-serif text-[1.05rem] font-medium text-cream">
              Anvesh Seeli
            </span>
            <span className="hidden h-4 w-px bg-[#E2D9CC]/20 md:block" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
              Performance Marketing &amp; Growth Consultant
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.14em]">
            <span>Based in India.</span>
            <a
              href="#home"
              onClick={(event) => {
                if (
                  event.button === 0 &&
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey &&
                  scrollToSection("home")
                ) {
                  event.preventDefault();
                }
              }}
              className="group flex items-center gap-2 transition-colors duration-200 hover:text-white"
              aria-label="Back to top"
            >
              Back to Top
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-1"
              >
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  id,
  href,
  icon,
  kicker,
  label,
  onClick,
  external = false,
}: {
  id: string;
  href: string;
  icon: React.ReactNode;
  kicker: string;
  label: string;
  onClick: () => void;
  external?: boolean;
}) {
  return (
    <a
      id={id}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className="group flex w-full items-center justify-between gap-4 rounded-full border border-white/15 bg-white/[0.035] px-4 py-3.5 transition-[background-color,border-color,transform] duration-250 hover:border-lime hover:bg-lime sm:px-5"
    >
      <span className="flex min-w-0 items-center gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors duration-200 group-hover:border-ink group-hover:text-ink">
          {icon}
        </span>
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.11em] text-white/60 transition-colors duration-200 group-hover:text-ink/70">
            {kicker}
          </span>
          <span className="truncate text-[0.9rem] font-semibold tracking-[-0.025em] text-white transition-colors duration-200 group-hover:text-ink sm:text-[0.98rem]">
            {label}
          </span>
        </span>
      </span>
      <ArrowUpRight
        size={18}
        strokeWidth={1.7}
        className="shrink-0 text-white/65 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
      />
    </a>
  );
}

function Chip({
  id,
  href,
  icon,
  label,
  onClick,
}: {
  id: string;
  href: string;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.035] px-4 py-2.5 text-[0.72rem] font-semibold text-white/80 transition-[background-color,border-color,color] duration-200 hover:border-lime hover:bg-lime hover:text-ink"
    >
      <span className="transition-colors duration-200 group-hover:text-ink">
        {icon}
      </span>
      {label}
    </a>
  );
}
