import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import { GROWTH_NOTES } from "../data";
import { useStagger } from "../lib/motion";

const ARTICLE_LINKS: Record<string, string> = {
  "note-1": "/articles/geo-incrementality-testing",
  "note-2": "/articles/sampling-led-acquisition",
  "note-3": "/articles/ga4-gtm-tracking-audit",
};

/**
 * Field notes. Three paragraphs, numbered like a printed column, with a rule
 * that extends and the whole card lifting a few pixels on hover.
 */
export default function GrowthNotes() {
  const { container, item } = useStagger(0.09);

  return (
    <section id="growth-notes" className="border-t border-hairline">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <SectionHeader
          folio="09"
          eyebrow="Strategic Insights"
          title="Growth Notes"
          intro="Brief observations on modern marketing architecture, measurement, and channel velocity."
        />

        <motion.div
          id="growth-notes-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8% 0px -12% 0px" }}
          className="mt-11 grid gap-4 md:grid-cols-3"
        >
          {GROWTH_NOTES.map((note, index) => (
            <motion.article
              key={note.id}
              variants={item}
              className="portfolio-card group relative flex flex-col overflow-hidden p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_24px_64px_-36px_rgba(28,28,28,0.3)] sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                <span className="font-mono text-[10px] tracking-[0.18em] text-terracotta tnum">
                  VOL. {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                  Observation
                </span>
              </div>

              <h3 className="mt-6 font-serif text-[1.2rem] font-medium leading-snug text-ink">
                &ldquo;{note.title}&rdquo;
              </h3>

              <p className="mt-4 font-body text-[0.96rem] leading-relaxed text-muted-ink">
                {note.content}
              </p>
              <a
                href={ARTICLE_LINKS[note.id]}
                className="group/link mt-6 inline-flex min-h-11 items-center gap-2 self-start text-[0.74rem] font-semibold text-ink underline-offset-4 transition-colors hover:text-muted-ink hover:underline"
              >
                Read the related field note
                <span aria-hidden="true" className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
