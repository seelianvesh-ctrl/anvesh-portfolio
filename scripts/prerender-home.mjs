import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "dist", "index.html");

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

const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  appType: "custom",
  logLevel: "error",
  server: {
    middlewareMode: true,
    hmr: false,
  },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  // This markup is hydrated by the browser. Use renderToString rather than
  // renderToStaticMarkup so adjacent text nodes retain React's separators.
  const markup = renderToString(
    createElement(StrictMode, null, createElement(App)),
  );
  const builtHtml = fs.readFileSync(output, "utf8");
  const prerendered = replaceRootContents(builtHtml, markup);

  const decodeEntities = (value) => value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
  const toText = (value) => decodeEntities(value.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
  const headingMatches = [...markup.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  const headingText = headingMatches[0] ? toText(headingMatches[0][1]) : "";
  const pageText = toText(markup);

  if (headingMatches.length !== 1 || headingText !== "Performance Marketing & Growth.") {
    throw new Error(
      `prerender: expected one Performance Marketing & Growth. H1, found ${headingMatches.length}: ${headingText}`,
    );
  }

  for (const required of [
    "Anvesh Seeli",
    "Domino's Pizza India",
    "Entity Profile",
    "CAC ↓22%",
    "ROAS 3.4x",
    "CVR ↑25%",
    "₹7Cr+",
    "Let's engineer your growth pipeline.",
    "hi@anveshseeli.com",
  ]) {
    if (!pageText.includes(required)) {
      throw new Error(`prerender: required visible content missing: ${required}`);
    }
  }

  fs.writeFileSync(output, prerendered);
  console.log("Prerendered the complete homepage into dist/index.html.");
  console.log("One semantic H1, entity text, stats, contact details and all sections are in HTML.");
} finally {
  await vite.close();
}
