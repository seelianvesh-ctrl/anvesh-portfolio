import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pages = [
  {
    key: "home",
    file: "dist/index.html",
    route: "/",
    requirements: [
      "Performance Marketing &amp; Growth",
      "Domino&#x27;s Pizza India",
      "Anvesh Seeli",
      "CAC ↓22%",
      "ROAS 3.4x",
      "CVR ↑25%",
      "₹7Cr+",
      "/about/",
      "/work/",
      "/services/",
      "hi@anveshseeli.com",
    ],
  },
  {
    key: "about",
    file: "dist/about/index.html",
    route: "/about/",
    requirements: [
      "About Anvesh Seeli",
      "Operating profile",
      "Domino&#x27;s Pizza India",
      "Mars Pet Nutrition",
      "Professional History",
      "Credentials",
      "IIM Calcutta",
      "NIT Calicut",
    ],
  },
  {
    key: "work",
    file: "dist/work/index.html",
    route: "/work/",
    requirements: [
      "Performance marketing case studies.",
      "Domino&#x27;s India",
      "Mars Pet Nutrition",
      "Brane Enterprises",
      "Prione / Cloudtail",
      "Jumia Egypt",
      "Measurable Outcomes",
    ],
  },
  {
    key: "services",
    file: "dist/services/index.html",
    route: "/services/",
    requirements: [
      "A practical system for profitable growth.",
      "Performance Marketing Audit",
      "Growth Strategy Sprint",
      "Measurement &amp; Attribution Audit",
      "Fractional Performance Support",
      "Who is Anvesh Seeli?",
      "What services does Anvesh Seeli offer?",
    ],
  },
];

const BASE_URL = "https://anveshseeli.com";

function replaceRootContents(html, markup) {
  const rootStart = html.indexOf('<div id="root"');
  if (rootStart < 0) throw new Error("prerender: #root opening tag not found");

  const openEnd = html.indexOf(">", rootStart) + 1;
  if (!openEnd) throw new Error("prerender: #root opening tag is malformed");

  const tags = /<\/?div\b[^>]*>/gi;
  tags.lastIndex = openEnd;
  let depth = 1;
  let rootClose = -1;
  let match;

  while ((match = tags.exec(html))) {
    if (match[0].startsWith("</")) depth -= 1;
    else if (!match[0].endsWith("/>")) depth += 1;
    if (depth === 0) {
      rootClose = match.index;
      break;
    }
  }

  if (rootClose < 0) throw new Error("prerender: #root closing tag not found");

  const rootOpen = html
    .slice(rootStart, openEnd)
    .replace('id="root"', 'id="root" data-prerendered="true"');

  return `${html.slice(0, rootStart)}${rootOpen}${markup}${html.slice(rootClose)}`;
}

function personNode() {
  return {
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: "Anvesh Seeli",
    jobTitle: "Performance Marketing & Growth Professional",
    description: "Performance marketing and growth professional based in India, specializing in paid media strategy, marketing measurement and attribution, geo-incrementality, CAC optimization, CRM, social commerce and D2C growth.",
    url: BASE_URL,
    image: `${BASE_URL}/anvesh-seeli.jpg`,
    sameAs: [
      "https://www.linkedin.com/in/anvesh-seeli/",
      "https://www.instagram.com/the_performanceengineer/",
      "https://github.com/seelianvesh-ctrl",
      "https://in.bold.pro/my/anvesh-seeli-240819164718",
    ],
    knowsAbout: [
      "Performance marketing",
      "Growth marketing",
      "Google Ads",
      "Meta Ads",
      "GA4",
      "Google Tag Manager",
      "Attribution",
      "Geo-incrementality",
      "CAC optimization",
      "D2C growth",
      "CRM",
      "Social commerce",
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "IIM Calcutta" },
      { "@type": "CollegeOrUniversity", name: "NIT Calicut" },
    ],
    address: { "@type": "PostalAddress", addressCountry: "India" },
  };
}

function pageSchema(page, { CASE_STUDIES, FAQS, SERVICES }) {
  const website = { "@id": `${BASE_URL}/#website` };
  const person = { "@id": `${BASE_URL}/#person` };

  if (page === "about") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "@id": `${BASE_URL}/about/#webpage`,
          url: `${BASE_URL}/about/`,
          name: "About Anvesh Seeli",
          description: "Anvesh Seeli's career, operating approach, education and credentials in performance marketing and growth.",
          isPartOf: website,
          mainEntity: person,
        },
        personNode(),
      ],
    };
  }

  if (page === "work") {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${BASE_URL}/work/#webpage`,
      url: `${BASE_URL}/work/`,
      name: "Performance marketing case studies",
      description: "Selected performance marketing and growth case studies from Anvesh Seeli.",
      isPartOf: website,
      author: person,
      mainEntity: {
        "@type": "ItemList",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: CASE_STUDIES.length,
        itemListElement: CASE_STUDIES.map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${study.title}: ${study.subtitle}`,
          url: `${BASE_URL}/work/#case-study-trigger-${study.id}`,
        })),
      },
    };
  }

  if (page === "services") {
    const serviceNodes = SERVICES.map((service) => ({
      "@type": "Service",
      "@id": `${BASE_URL}/services/#service-${service.id}`,
      name: service.title,
      description: `${service.bestFor} ${service.whatYouGet.join(" ")}`,
      provider: person,
      areaServed: { "@type": "Country", name: "India" },
    }));
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${BASE_URL}/services/#webpage`,
          url: `${BASE_URL}/services/`,
          name: "Performance marketing and growth services",
          description: "Performance marketing audits, growth strategy sprints, measurement and attribution reviews, and fractional growth support.",
          isPartOf: website,
          mainEntity: { "@id": `${BASE_URL}/services/#service-list` },
        },
        {
          "@type": "ItemList",
          "@id": `${BASE_URL}/services/#service-list`,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: serviceNodes.length,
          itemListElement: serviceNodes.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: service,
          })),
        },
        ...serviceNodes,
        {
          "@type": "FAQPage",
          "@id": `${BASE_URL}/services/#faq`,
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
        personNode(),
      ],
    };
  }

  throw new Error(`prerender: no page schema defined for ${page}`);
}

function homeSchema(html) {
  const scriptMatch = html.match(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
  if (!scriptMatch) throw new Error("prerender: homepage JSON-LD block is missing");
  const document = JSON.parse(scriptMatch[1]);
  if (Array.isArray(document["@graph"])) {
    document["@graph"] = document["@graph"].filter((node) => node["@type"] !== "FAQPage");
    document["@graph"].unshift({
      "@type": "WebPage",
      "@id": `${BASE_URL}/#webpage`,
      url: BASE_URL,
      name: "Anvesh Seeli | Performance Marketing & Growth Consultant",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#person` },
    });
  }
  return JSON.stringify(document, null, 2).replace(/</g, "\\u003c");
}

function validatePageSchema(html, page, { CASE_STUDIES, FAQS, SERVICES }) {
  const scriptMatch = html.match(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
  if (!scriptMatch) throw new Error(`prerender: ${page.key} JSON-LD block is missing`);
  const document = JSON.parse(scriptMatch[1]);
  const graph = Array.isArray(document["@graph"]) ? document["@graph"] : [document];
  const types = graph.map((node) => node["@type"]);
  const expectedByPage = {
    home: ["WebPage", "WebSite", "Person", "ProfessionalService"],
    about: ["AboutPage", "Person"],
    work: ["CollectionPage"],
    services: ["CollectionPage", "ItemList", "Service", "FAQPage", "Person"],
  };

  for (const expected of expectedByPage[page.key]) {
    if (!types.includes(expected)) {
      throw new Error(`prerender: ${page.key} JSON-LD is missing ${expected}`);
    }
  }
  if (page.key === "home" && types.includes("FAQPage")) {
    throw new Error("prerender: homepage must not contain FAQPage schema after FAQs move to /services/");
  }
  if (page.key === "work") {
    const itemList = document.mainEntity;
    if (itemList?.itemListElement?.length !== CASE_STUDIES.length) {
      throw new Error(`prerender: work ItemList should contain ${CASE_STUDIES.length} case studies`);
    }
  }
  if (page.key === "services") {
    const faqPage = graph.find((node) => node["@type"] === "FAQPage");
    const serviceCount = types.filter((type) => type === "Service").length;
    if (serviceCount !== SERVICES.length) {
      throw new Error(`prerender: services schema should contain ${SERVICES.length} Service nodes`);
    }
    if (faqPage?.mainEntity?.length !== FAQS.length) {
      throw new Error(`prerender: services FAQPage should contain ${FAQS.length} questions`);
    }
  }
}

const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true, hmr: false },
});

try {
  const [{ default: App }, data] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/data.ts"),
  ]);
  const routeRenderCache = new Map();

  for (const page of pages) {
    const previousRoute = routeRenderCache.get(page.route);
    let markup = previousRoute?.markup;
    if (!markup) {
      markup = renderToString(
        createElement(StrictMode, null, createElement(App, { page: page.key })),
      );
      routeRenderCache.set(page.route, { markup, html: null });
    }
    const output = path.join(root, page.file);
    let html = previousRoute?.html ?? fs.readFileSync(output, "utf8");

    if (page.key === "home") {
      const schemaJson = homeSchema(html);
      html = html.replace(
        /(<script\s+type="application\/ld\+json"[^>]*>)[\s\S]*?(<\/script>)/i,
        (_match, openTag, closeTag) => `${openTag}${schemaJson}${closeTag}`,
      );
    } else {
      const schema = pageSchema(page.key, data);
      const schemaJson = JSON.stringify(schema).replace(/</g, "\\u003c");
      const schemaPattern = /(<script\s+type="application\/ld\+json"[^>]*>)[\s\S]*?(<\/script>)/i;
      if (!schemaPattern.test(html)) {
        throw new Error(`prerender: JSON-LD block missing from ${page.file}`);
      }
      html = html.replace(
        schemaPattern,
        (_match, openTag, closeTag) => `${openTag}${schemaJson}${closeTag}`,
      );
    }
    routeRenderCache.set(page.route, { markup, html });

    const headingMatches = [...markup.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    const pageText = markup
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;|&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();

    if (headingMatches.length !== 1) {
      throw new Error(`prerender: ${page.key} must contain exactly one H1, found ${headingMatches.length}`);
    }
    for (const required of page.requirements) {
      if (!markup.includes(required) && !pageText.includes(required)) {
        throw new Error(`prerender: ${page.key} is missing required content: ${required}`);
      }
    }

    validatePageSchema(html, page, data);
    const prerendered = replaceRootContents(html, markup);
    fs.writeFileSync(output, prerendered);
    console.log(`Prerendered ${page.key} into ${page.file}.`);
  }
} finally {
  await vite.close();
}
