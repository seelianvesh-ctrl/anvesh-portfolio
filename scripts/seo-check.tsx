/**
 * Content regression check — `npm run check:content`.
 *
 * Renders the homepage to static markup and asserts that every headline,
 * section anchor, analytics hook and structured-data string from the previous
 * version is still present. Run it after any copy or layout change so the SEO
 * surface cannot quietly regress.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import App from "../src/App";
import { CASE_STUDIES, FAQS } from "../src/data";

const html = renderToStaticMarkup(<App />);

const brandStripIndex = html.indexOf('id="brand-logos-container"');
const entitySectionIndex = html.indexOf('<section id="about-anvesh-seeli"');
const thesisSectionIndex = html.indexOf('<section id="about"');
const narrativeOrderIsCorrect =
  brandStripIndex >= 0 &&
  brandStripIndex < entitySectionIndex &&
  entitySectionIndex < thesisSectionIndex;
if (!narrativeOrderIsCorrect) {
  throw new Error("Homepage order must be BrandStrip → Entity Profile → Growth Thesis");
}

const mustInclude = [
  // hero + copy fidelity
  "Performance Marketing &amp; Growth",
  "I help consumer brands improve acquisition, media efficiency, and",
  "Mars Pet Nutrition · Domino&#x27;s Pizza India · IIM Calcutta MBA",
  "CAC ↓22%",
  "ROAS 3.4x",
  "CVR ↑25%",
  "₹7Cr+",
  // section anchors
  'id="about"',
  'id="about-anvesh-seeli"',
  'id="capabilities"',
  'id="work"',
  'id="operating-system"',
  'id="services"',
  'id="timeline"',
  'id="credentials"',
  'id="growth-notes"',
  'id="faq"',
  'id="contact"',
  'id="main"',
  'id="hero-identity"',
  // nav + analytics ids
  'id="nav-item-articles"',
  'id="nav-cta"',
  'id="mobile-menu-toggle"',
  'id="book-call-hero"',
  'id="download-resume-hero"',
  'id="calendly-button"',
  'id="email-button"',
  "hi@anveshseeli.com",
  "https://calendly.com/seelianvesh/30min",
  "/articles/",
  // section labels
  "Strategic Thesis",
  "Entity Profile",
  "Capabilities",
  "Selected Work",
  "Operating System",
  "Services",
  "Professional History",
  "Credentials",
  "Strategic Insights",
  "Clarifications",
  "Collaboration",
  // case study payload — all five must render, not just the open one
  "Domino&#x27;s India",
  "Mars Pet Nutrition",
  "Brane Enterprises",
  "Prione / Cloudtail",
  "Jumia Egypt",
  "Context &amp; Objective",
  "Scope of Engagement",
  "Technical Stack &amp; Core Tools",
  "Strategic Interventions",
  "Measurable Outcomes",
  // FAQ: every answer must be in the DOM
  "Who is Anvesh Seeli?",
  "What does a performance marketing consultant do?",
  "How do I contact or hire Anvesh Seeli?",
];

const missing = mustInclude.filter((needle) => !html.includes(needle));

const entitySection = html.match(/<section\b[^>]*id="about-anvesh-seeli"[^>]*>([\s\S]*?)<\/section>/)?.[1] || "";
const entityParagraphs = [...entitySection.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((match) =>
  match[1]
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim(),
);
const expectedEntityParagraphs = [
  "Anvesh Seeli is a performance marketing and growth professional based in India. He has worked across consumer, commerce and digital businesses including Domino's Pizza India, Mars Pet Nutrition, Brane Enterprises, Prione / Cloudtail, Jumia Egypt and Simply Grow Technologies.",
  "His work focuses on paid media, Google Ads, Meta Ads, Performance Max, GA4/GTM measurement, attribution clean-up, geo-incrementality, CAC optimization, CRM, D2C growth, social commerce and commerce-led acquisition. He combines an engineering background from NIT Calicut with an MBA from IIM Calcutta to approach growth as a measurable unit-economics problem.",
];
for (const paragraph of expectedEntityParagraphs) {
  if (!entityParagraphs.includes(paragraph)) {
    missing.push(`Entity Profile paragraph changed or missing: ${paragraph}`);
  }
}

// heading outline
const headings = [...html.matchAll(/<(h1|h2|h3)[^>]*>([\s\S]*?)<\/\1>/g)].map(
  (match) => `${match[1]}: ${match[2].replace(/<[^>]+>/g, "").trim()}`,
);

const h1Count = headings.filter((h) => h.startsWith("h1:")).length;

/**
 * Every accordion trigger must have a matching panel, an explicit expanded
 * state, and an accessible controls relationship. Keep all case-study and FAQ
 * copy rendered even when its panel is closed so the no-JS document stays
 * complete and searchable.
 */
const accordionGroups = [
  {
    name: "case studies",
    triggerPrefix: "case-study-trigger-",
    panelPrefix: "case-study-details-",
    expected: CASE_STUDIES.length,
  },
  {
    name: "capabilities",
    triggerPrefix: "capability-trigger-",
    panelPrefix: "capability-panel-",
    expected: 3,
  },
  {
    name: "FAQ",
    triggerPrefix: "faq-trigger-",
    panelPrefix: "faq-content-",
    expected: FAQS.length,
  },
];
for (const group of accordionGroups) {
  const triggers = [...html.matchAll(new RegExp(`id="(${group.triggerPrefix}[^\"]+)"`, "g"))];
  const panels = [...html.matchAll(new RegExp(`id="(${group.panelPrefix}[^\"]+)"`, "g"))];
  if (triggers.length !== group.expected || panels.length !== group.expected) {
    missing.push(
      `${group.name} accordion: expected ${group.expected} triggers and panels, found ${triggers.length} and ${panels.length}`,
    );
  }

  for (const match of triggers) {
    const triggerId = match[1];
    const suffix = triggerId.slice(group.triggerPrefix.length);
    const start = html.lastIndexOf("<button", match.index);
    const end = html.indexOf(">", match.index) + 1;
    const trigger = html.slice(start, end);
    const panelId = `${group.panelPrefix}${suffix}`;
    if (!trigger.includes(`aria-controls="${panelId}"`) || !trigger.includes('aria-expanded="false"')) {
      missing.push(`${triggerId} must reference ${panelId} and render collapsed by default`);
    }
    if (!html.includes(`id="${panelId}"`)) {
      missing.push(`${triggerId} is missing panel ${panelId}`);
    }
  }
}

/**
 * Sitemap coverage.
 *
 * Every article published under public/articles/ must be listed in sitemap.xml,
 * otherwise it can only be discovered by crawling internal links. This is how
 * /articles/marketing-audit went missing.
 */
const publicDir = path.resolve(process.cwd(), "public");
const sitemap = readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
const onDisk = readdirSync(path.join(publicDir, "articles"))
  .filter((file) => file.endsWith(".html") && file !== "index.html")
  .map((file) => `/articles/${file.replace(/\.html$/, "")}`);

const notListed = onDisk.filter((slug) => !sitemap.includes(`<loc>https://anveshseeli.com${slug}</loc>`));

/**
 * Brand marks should be local assets, not dependent on a third-party logo API.
 */
const brandLogoFiles = [
  "dominos.png",
  "mars.png",
  "pedigree.png",
  "whiskas.png",
  "sheba.png",
  "amazon.png",
  "jumia.png",
];
const missingBrandLogos = brandLogoFiles.filter(
  (file) =>
    !existsSync(path.join(publicDir, "brand-logos", file)) ||
    !html.includes(`src="/brand-logos/${file}"`),
);
if (missingBrandLogos.length) {
  missing.push(`brand logos missing from local assets or homepage markup:\n  ${missingBrandLogos.join("\n  ")}`);
}
if (
  !existsSync(path.join(publicDir, "anvesh-seeli-hero.webp")) ||
  !html.includes('src="/anvesh-seeli-hero.webp"')
) {
  missing.push("homepage hero must use the local high-resolution portrait asset");
}
if (!html.includes('class="dominos-wordmark"') || !html.includes("Domino&#x27;s")) {
  missing.push("Domino's brand ribbon should show its name as text alongside the logo");
}
if (/https?:\/\/logo\.clearbit\.com/i.test(html)) {
  missing.push("homepage must not request brand logos from the remote Clearbit logo API");
}

/**
 * Homepage FAQ structured data must stay in lockstep with the visible FAQ data.
 * A hand-maintained schema answer previously drifted from src/data.ts.
 */
const homepageSource = readFileSync(path.resolve(process.cwd(), "index.html"), "utf8");
const jsonLdScripts = [...homepageSource.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
let faqSchemaPairs: Array<{ question: string; answer: string }> | null = null;
let personSchema: { name?: string; url?: string; sameAs?: string[] } | null = null;
let websiteName: string | null = null;
let invalidHomepageJsonLd = false;
for (const match of jsonLdScripts) {
  try {
    const document = JSON.parse(match[1]);
    const graph = Array.isArray(document["@graph"]) ? document["@graph"] : [document];
    const person = graph.find((node: { [key: string]: unknown }) => node["@type"] === "Person");
    const website = graph.find((node: { [key: string]: unknown }) => node["@type"] === "WebSite");
    if (person && !personSchema) personSchema = person;
    if (website && !websiteName) websiteName = website.name;
    const faqPage = graph.find((node: { [key: string]: unknown }) => node["@type"] === "FAQPage");
    if (faqPage) {
      faqSchemaPairs = (faqPage.mainEntity || []).map((item: { name: string; acceptedAnswer?: { text?: string } }) => ({
        question: item.name,
        answer: item.acceptedAnswer?.text || "",
      }));
    }
  } catch {
    invalidHomepageJsonLd = true;
  }
}
const visibleFaqPairs = FAQS.map(({ question, answer }) => ({ question, answer }));
if (invalidHomepageJsonLd || !faqSchemaPairs) {
  missing.push("homepage must contain valid FAQPage structured data");
} else if (JSON.stringify(faqSchemaPairs) !== JSON.stringify(visibleFaqPairs)) {
  missing.push("homepage FAQPage structured data must exactly match the visible FAQ copy in src/data.ts");
}
if (websiteName !== "Anvesh Seeli" || personSchema?.name !== "Anvesh Seeli" || personSchema?.url !== "https://anveshseeli.com") {
  missing.push("homepage entity schema must consistently identify Anvesh Seeli");
}
const personProfiles = personSchema?.sameAs || [];
if (!personProfiles.includes("https://www.linkedin.com/in/anvesh-seeli/") || personProfiles.some((url) => /calendly\\.com/i.test(url))) {
  missing.push("Person sameAs should link to identity profiles, not booking pages");
}

/**
 * SEO descriptions should be complete sentences, not strings cut off at a
 * character limit. Check both search snippets and social-card descriptions.
 */
function metaContent(html: string, attribute: "name" | "property", value: string): string | null {
  const tags: string[] = Array.from(html.matchAll(/<meta\b[^>]*>/gi), (match) => match[0]);
  const tag = tags.find((candidate) => {
    const attr = candidate.match(new RegExp(`\\b${attribute}=(['"])(.*?)\\1`, "i"));
    return attr?.[2]?.toLowerCase() === value.toLowerCase();
  });
  return tag?.match(/\bcontent=(["'])(.*?)\1/i)?.[2]?.trim() || null;
}

const incompleteDescriptions: string[] = [];
for (const slug of onDisk) {
  const articleHtml = readFileSync(path.join(publicDir, slug.replace(/^\//, "") + ".html"), "utf8");
  for (const [kind, content] of [
    ["meta description", metaContent(articleHtml, "name", "description")],
    ["social description", metaContent(articleHtml, "property", "og:description")],
  ] as const) {
    if (!content || content.length > 180 || !/[.!?]$/.test(content)) {
      incompleteDescriptions.push(`${slug} (${kind})`);
    }
  }
}
if (incompleteDescriptions.length) {
  missing.push(`incomplete article descriptions:\n  ${incompleteDescriptions.join("\n  ")}`);
}

/**
 * Unknown paths must reach the host's custom 404 page, not be rewritten to the
 * homepage with a successful response (a soft 404).
 */
const rootRedirects = readFileSync(path.resolve(process.cwd(), "_redirects"), "utf8");
const publicRedirects = readFileSync(path.join(publicDir, "_redirects"), "utf8");
if (rootRedirects !== publicRedirects) missing.push("root and public _redirects files must match");
if (/^\/\*\s+\/index\.html\s+200\s*$/m.test(publicRedirects)) {
  missing.push("_redirects must not rewrite unknown URLs to the homepage");
}
if (!existsSync(path.join(publicDir, "404.html"))) {
  missing.push("public/404.html must exist for unmatched URLs");
}

/**
 * Internal linking.
 *
 * Every article should link to at least two sibling articles. Before this was
 * enforced, fifteen of sixteen articles linked to none.
 */
const thinLinking = onDisk.filter((slug) => {
  const file = readFileSync(path.join(publicDir, slug.replace(/^\//, "") + ".html"), "utf8");
  const targets = new Set(
    [...file.matchAll(/href="\/articles\/([a-z0-9-]+)"/g)].map((match) => match[1]),
  );
  targets.delete(slug.replace("/articles/", ""));
  return targets.size < 2;
});

console.log("markup length:", html.length);
console.log("h1 count:", h1Count);
console.log("--- heading outline ---");
console.log(headings.join("\n"));
console.log("--- sitemap coverage ---");
console.log(`articles on disk: ${onDisk.length}`);
console.log(notListed.length ? `NOT IN SITEMAP:\n  ${notListed.join("\n  ")}` : "every article is listed");

console.log("--- internal linking ---");
console.log(
  thinLinking.length
    ? `under-linked (<2 sibling links):\n  ${thinLinking.join("\n  ")}`
    : "every article links to at least 2 siblings",
);

console.log("--- missing strings ---");
console.log(missing.length ? missing.join("\n") : "none");

if (missing.length || h1Count !== 1 || notListed.length || thinLinking.length) {
  process.exitCode = 1;
}
