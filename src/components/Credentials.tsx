import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import { useStagger } from "../lib/motion";

const EDUCATION = [
  {
    period: "2019 – 2021",
    qualification: "MBA — Marketing & Organizational Behavior",
    institution: "Indian Institute of Management (IIM) Calcutta",
  },
  {
    period: "2013 – 2017",
    qualification: "B.Tech — Mechanical Engineering",
    institution: "National Institute of Technology (NIT) Calicut",
  },
];

const CERTIFICATIONS = [
  "Google Ads — Measurement Certification",
  "Google Ads — Display Certification",
  "Google Ads — Apps Certification",
  "Google Ads — AI-Powered Performance Ads",
  "Fundamentals of Digital Marketing (Google)",
  "Lean Six Sigma Green Belt — KPMG",
];

const TECHNICAL_STACK = [
  "Google Ads",
  "Meta Ads",
  "Performance Max",
  "YouTube Ads",
  "DV360",
  "Programmatic Display",
  "Instagram Shop",
  "Google Analytics 4 (GA4)",
  "SQL",
  "Power BI",
  "Amplitude",
  "Singular (MMP)",
  "Cube",
  "Marketing-Mix Modeling (MMM)",
];

/**
 * Education, certifications and tooling remain grouped into three clear cards,
 * with the complete credential copy kept as real HTML.
 */
export default function Credentials() {
  const { container, item } = useStagger(0.05);

  return (
    <section id="credentials" className="credentials-section border-t border-hairline bg-band/55">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <SectionHeader
          folio="08"
          eyebrow="Credentials"
          title="Education, Certifications & Stack"
        />

        <motion.div
          id="credentials-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8% 0px -12% 0px" }}
          className="mt-11 grid gap-4 lg:grid-cols-3"
        >
          <motion.div variants={item} className="portfolio-card p-5 sm:p-6">
            <p className="eyebrow border-b border-hairline pb-3">
              Academic Background
            </p>
            <div className="mt-7 flex flex-col gap-8">
              {EDUCATION.map((entry) => (
                <div key={entry.qualification} className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-terracotta tnum">
                    {entry.period}
                  </span>
                  <h3 className="font-serif text-[1.15rem] font-medium leading-snug text-ink">
                    {entry.qualification}
                  </h3>
                  <p className="font-body text-[0.95rem] italic text-muted-ink">
                    {entry.institution}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="portfolio-card p-5 sm:p-6"
          >
            <p className="eyebrow border-b border-hairline pb-3">
              Certifications
            </p>
            <ul className="mt-3">
              {CERTIFICATIONS.map((certification) => (
                <li
                  key={certification}
                  className="border-b border-hairline py-3.5 font-body text-[0.95rem] leading-snug text-ink last:border-b-0"
                >
                  {certification}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={item}
            className="portfolio-card p-5 sm:p-6"
          >
            <p className="eyebrow border-b border-hairline pb-3">
              Technical Stack &amp; Tooling
            </p>
            <div id="tech-stack-tags" className="mt-6 flex flex-wrap gap-2">
              {TECHNICAL_STACK.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-black/15 bg-[#F7F8F4] px-3 py-1.5 text-[0.7rem] font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-lime hover:text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
