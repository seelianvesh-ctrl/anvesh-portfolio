/**
 * Content and crawlability regression check — `npm run check:content`.
 *
 * The homepage carries the full case-study section; profile and service detail
 * live on crawlable, server-rendered landing pages. This check guards the
 * intended architecture, internal links, metadata, schemas and sitemap.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import App from "../src/App";
import { CASE_STUDIES, FAQS, SERVICES } from "../src/data";
import type { SitePage } from "../src/lib/pages";

const PAGE_KEYS: SitePage[] = ["home", "about", "services"];
const pages = Object.fromEntries(
  PAGE_KEYS.map((page) => [page, renderToStaticMarkup(<App page={page} />)]),
) as Record<SitePage, string>;
const missing: string[] = [];

function assertIncludes(page: SitePage, terms: string[]) {
  for (const term of terms) {
    if (!pages[page].includes(term)) missing.push(`${page}: missing ${term}`);
  }
}

function plainText(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function metaContent(html: string, attribute: "name" | "property", value: string): string | null {
  const tags = Array.from(html.matchAll(/<meta\b[^>]*>/gi), (match) => match[0]);
  const tag = tags.find((candidate) => {
    const attr = candidate.match(new RegExp(`\\b${attribute}=(['"])(.*?)\\1`, "i"));
    return attr?.[2]?.toLowerCase() === value.toLowerCase();
  });
  return tag?.match(/\bcontent=(["'])(.*?)\1/i)?.[2]?.trim() || null;
}

function canonical(html: string) {
  return html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1] ??
    html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)?.[1] ?? null;
}

for (const page of PAGE_KEYS) {
  const h1Count = [...pages[page].matchAll(/<h1\b/g)].length;
  if (h1Count !== 1) missing.push(`${page}: expected one H1, found ${h1Count}`);
}

assertIncludes("home", [
  "Performance Marketing &amp; Growth",
  "Anvesh Seeli",
  "Domino&#x27;s Pizza India",
  "CAC ↓22%",
  "ROAS 3.4x",
  "CVR ↑25%",
  "₹7Cr+",
  "id=\"about-preview\"",
  "id=\"work\"",
  "id=\"services\"",
  "id=\"growth-notes\"",
  "id=\"contact\"",
  "id=\"case-studies-accordion\"",
  "Context &amp; Objective",
  "Scope of Engagement",
  "Technical Stack &amp; Core Tools",
  "Strategic Interventions",
  "Measurable Outcomes",
  "href=\"/about/\"",
  "href=\"/#work\"",
  "href=\"#work\"",
  "href=\"/services/\"",
  "href=\"/articles/\"",
  "id=\"nav-item-articles\"",
  "id=\"nav-cta\"",
  "id=\"mobile-menu-toggle\"",
  "id=\"book-call-hero\"",
  "id=\"download-resume-hero\"",
  "id=\"calendly-button\"",
  "id=\"email-button\"",
  "hi@anveshseeli.com",
]);

for (const oldDeepBlock of [
  'id="timeline"',
  'id="credentials-grid"',
  'id="operating-system"',
  'id="faq-accordions-list"',
]) {
  if (pages.home.includes(oldDeepBlock)) missing.push(`home: deep section should live on a detail page (${oldDeepBlock})`);
}

assertIncludes("about", [
  'id="about-anvesh-seeli"',
  'id="about"',
  'id="timeline"',
  'id="credentials"',
  "About Anvesh Seeli",
  "Professional History",
  "Education, Certifications &amp; Stack",
  "Domino&#x27;s Pizza India",
  "Mars Pet Nutrition",
  "IIM Calcutta",
  "NIT Calicut",
  "href=\"/#case-stack-start\"",
]);

for (const study of CASE_STUDIES) {
  if (!plainText(pages.home).includes(study.title)) missing.push(`home: missing case study ${study.title}`);
}

assertIncludes("services", [
  'id="capabilities"',
  'id="operating-system"',
  'id="services"',
  'id="faq"',
  'id="faq-accordions-list"',
  "Capabilities / the growth loop",
  "The Growth Blueprint",
  "Frequently Asked Questions",
]);
for (const service of SERVICES) {
  if (!plainText(pages.services).includes(service.title)) missing.push(`services: missing ${service.title}`);
}
for (const faq of FAQS) {
  if (!plainText(pages.services).includes(faq.question) || !plainText(pages.services).includes(faq.answer)) {
    missing.push(`services: visible FAQ copy missing or changed: ${faq.question}`);
  }
}

/** Accordion content must remain in the rendered HTML, even when collapsed. */
const accordionGroups = [
  { page: "home" as const, name: "case studies", triggerPrefix: "case-study-trigger-", panelPrefix: "case-study-details-", expected: CASE_STUDIES.length },
  { page: "services" as const, name: "capabilities", triggerPrefix: "capability-trigger-", panelPrefix: "capability-panel-", expected: 3 },
  { page: "services" as const, name: "FAQ", triggerPrefix: "faq-trigger-", panelPrefix: "faq-content-", expected: FAQS.length },
];
for (const group of accordionGroups) {
  const html = pages[group.page];
  const triggers = [...html.matchAll(new RegExp(`id=\"(${group.triggerPrefix}[^\"]+)\"`, "g"))];
  const panels = [...html.matchAll(new RegExp(`id=\"(${group.panelPrefix}[^\"]+)\"`, "g"))];
  if (triggers.length !== group.expected || panels.length !== group.expected) {
    missing.push(`${group.page}: ${group.name} needs ${group.expected} triggers and panels; found ${triggers.length} and ${panels.length}`);
  }
  for (const match of triggers) {
    const triggerId = match[1];
    const suffix = triggerId.slice(group.triggerPrefix.length);
    const start = html.lastIndexOf("<button", match.index);
    const end = html.indexOf(">", match.index) + 1;
    const trigger = html.slice(start, end);
    const panelId = `${group.panelPrefix}${suffix}`;
    if (!trigger.includes(`aria-controls=\"${panelId}\"`) || !trigger.includes('aria-expanded=\"false\"')) {
      missing.push(`${group.page}: ${triggerId} must reference ${panelId} and render closed by default`);
    }
    if (!html.includes(`id=\"${panelId}\"`)) missing.push(`${group.page}: missing panel ${panelId}`);
  }
}

/** Keep the home and service FAQ data in one source of truth. */
const publicDir = path.resolve(process.cwd(), "public");
const homeSource = readFileSync(path.resolve(process.cwd(), "index.html"), "utf8");
const homeJsonLd = [...homeSource.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
let personSchema: { name?: string; url?: string; sameAs?: string[] } | null = null;
let websiteName: string | null = null;
let hasHomeFaqSchema = false;
for (const match of homeJsonLd) {
  try {
    const document = JSON.parse(match[1]);
    const graph = Array.isArray(document["@graph"]) ? document["@graph"] : [document];
    const person = graph.find((node: { [key: string]: unknown }) => node["@type"] === "Person");
    const website = graph.find((node: { [key: string]: unknown }) => node["@type"] === "WebSite");
    if (person && !personSchema) personSchema = person;
    if (website && !websiteName) websiteName = website.name;
    if (graph.some((node: { [key: string]: unknown }) => node["@type"] === "FAQPage")) hasHomeFaqSchema = true;
  } catch {
    missing.push("home: invalid JSON-LD");
  }
}
if (websiteName !== "Anvesh Seeli" || personSchema?.name !== "Anvesh Seeli" || personSchema?.url !== "https://anveshseeli.com") {
  missing.push("home: Website and Person schema must identify Anvesh Seeli consistently");
}
if (!personSchema?.sameAs?.includes("https://www.linkedin.com/in/anvesh-seeli/")) {
  missing.push("home: Person sameAs should include the LinkedIn identity profile");
}
if (hasHomeFaqSchema) missing.push("home: FAQPage schema must move with its visible FAQ content to /services/");

const routeTemplates = [
  { file: "about/index.html", url: "https://anveshseeli.com/about/" },
  { file: "services/index.html", url: "https://anveshseeli.com/services/" },
];
const routeCanonicals = new Set<string>();
for (const route of routeTemplates) {
  const html = readFileSync(path.resolve(process.cwd(), route.file), "utf8");
  const title = html.match(/<title>(.*?)<\/title>/i)?.[1] ?? "";
  const description = metaContent(html, "name", "description");
  const socialDescription = metaContent(html, "property", "og:description");
  const twitterTitle = metaContent(html, "name", "twitter:title");
  const twitterDescription = metaContent(html, "name", "twitter:description");
  const routeCanonical = canonical(html);
  if (!title) missing.push(`${route.file}: missing page title`);
  if (!description || description.length > 180 || !/[.!?]$/.test(description)) missing.push(`${route.file}: incomplete or long meta description`);
  if (!socialDescription || socialDescription.length > 180 || !/[.!?]$/.test(socialDescription)) missing.push(`${route.file}: incomplete or long social description`);
  if (!twitterTitle || twitterTitle !== title) missing.push(`${route.file}: Twitter title must match the page title`);
  if (!twitterDescription || twitterDescription.length > 180 || !/[.!?]$/.test(twitterDescription)) missing.push(`${route.file}: incomplete or long Twitter description`);
  if (routeCanonical !== route.url) missing.push(`${route.file}: canonical should be ${route.url}`);
  if (routeCanonical && routeCanonicals.has(routeCanonical)) missing.push(`${route.file}: duplicate canonical ${routeCanonical}`);
  if (routeCanonical) routeCanonicals.add(routeCanonical);
  if (!/<script\s+type=["']application\/ld\+json["'][^>]*>\s*\{/.test(html)) missing.push(`${route.file}: JSON-LD block missing`);
  if (html.includes('{"__GENERATED_PAGE_SCHEMA__":true}')) missing.push(`${route.file}: unexpanded schema placeholder remains`);
}

/** Sitemap coverage for landing pages and every published article. */
const sitemap = readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
const expectedRoutes = ["/", "/about/", "/services/", "/articles/"];
for (const route of expectedRoutes) {
  if (!sitemap.includes(`<loc>https://anveshseeli.com${route}</loc>`)) missing.push(`sitemap: missing ${route}`);
}
if (sitemap.includes("https://anveshseeli.com/work/")) missing.push("sitemap: legacy /work/ URL should not be listed after work moves home");
if (existsSync(path.resolve(process.cwd(), "work/index.html"))) missing.push("work: remove the dedicated route now that case studies live on the homepage");
const onDiskArticles = readdirSync(path.join(publicDir, "articles"))
  .filter((file) => file.endsWith(".html") && file !== "index.html")
  .map((file) => `/articles/${file.replace(/\.html$/, "")}`);
const unlistedArticles = onDiskArticles.filter((slug) => !sitemap.includes(`<loc>https://anveshseeli.com${slug}</loc>`));
if (unlistedArticles.length) missing.push(`sitemap: article(s) not listed:\n  ${unlistedArticles.join("\n  ")}`);

const incompleteDescriptions: string[] = [];
for (const slug of onDiskArticles) {
  const file = readFileSync(path.join(publicDir, slug.replace(/^\//, "") + ".html"), "utf8");
  for (const [kind, content] of [
    ["meta description", metaContent(file, "name", "description")],
    ["social description", metaContent(file, "property", "og:description")],
  ] as const) {
    if (!content || content.length > 180 || !/[.!?]$/.test(content)) incompleteDescriptions.push(`${slug} (${kind})`);
  }
}
if (incompleteDescriptions.length) missing.push(`articles with incomplete descriptions:\n  ${incompleteDescriptions.join("\n  ")}`);

const underLinkedArticles = onDiskArticles.filter((slug) => {
  const file = readFileSync(path.join(publicDir, slug.replace(/^\//, "") + ".html"), "utf8");
  const targets = new Set([...file.matchAll(/href="\/articles\/([a-z0-9-]+)"/g)].map((match) => match[1]));
  targets.delete(slug.replace("/articles/", ""));
  return targets.size < 2;
});
if (underLinkedArticles.length) missing.push(`articles with fewer than two sibling links:\n  ${underLinkedArticles.join("\n  ")}`);

const rootRedirects = readFileSync(path.resolve(process.cwd(), "_redirects"), "utf8");
const publicRedirects = readFileSync(path.join(publicDir, "_redirects"), "utf8");
if (rootRedirects !== publicRedirects) missing.push("root and public _redirects files must match");
if (!/^\/work\s+\/#work\s+301\s*$/m.test(publicRedirects) || !/^\/work\/\s+\/#work\s+301\s*$/m.test(publicRedirects)) {
  missing.push("_redirects: legacy /work and /work/ should redirect to the homepage work section");
}
if (/^\/\*\s+\/index\.html\s+200\s*$/m.test(publicRedirects)) missing.push("_redirects must not rewrite unknown URLs to the homepage");
if (!existsSync(path.join(publicDir, "404.html"))) missing.push("public/404.html must exist for unmatched URLs");

console.log("--- homepage / dedicated landing pages ---");
for (const page of PAGE_KEYS) {
  const outline = [...pages[page].matchAll(/<(h1|h2|h3)[^>]*>([\s\S]*?)<\/\1>/g)]
    .map((match) => `${match[1]}: ${plainText(match[2])}`);
  console.log(`${page}: ${pages[page].length} chars, ${outline.length} headings`);
  console.log(outline.slice(0, 8).join(" | "));
}
console.log("--- sitemap coverage ---");
console.log(`published articles: ${onDiskArticles.length}; every page and article is listed`);
console.log("--- missing strings / structural issues ---");
console.log(missing.length ? missing.join("\n") : "none");
if (missing.length) process.exitCode = 1;
