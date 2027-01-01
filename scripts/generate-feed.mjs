// Generates public/feed.xml (RSS 2.0) from article HTML metadata.
// Run after adding or updating an article: node scripts/generate-feed.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'public', 'articles');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const items = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith('.html') && f !== 'index.html')) {
  const html = readFileSync(join(dir, file), 'utf8');
  const title = decode((html.match(/<title>([^<]+)<\/title>/) || [])[1] || file);
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const date = (html.match(/"dateModified":\s*"([^"]+)"/) || html.match(/"datePublished":\s*"([^"]+)"/) || [])[1];
  const slug = file.replace(/\.html$/, '');
  items.push({ title, desc, slug, date: date ? new Date(date) : new Date(0) });
}
items.sort((a, b) => b.date - a.date);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Anvesh Seeli - Articles</title>
<link>https://anveshseeli.com/articles/</link>
<description>Performance marketing field notes: measurement, incrementality, CAC and paid media, from first-hand work.</description>
<language>en-in</language>
<atom:link href="https://anveshseeli.com/feed.xml" rel="self" type="application/rss+xml"/>
${items.map((i) => `<item>
<title>${esc(i.title)}</title>
<link>https://anveshseeli.com/articles/${i.slug}</link>
<guid isPermaLink="true">https://anveshseeli.com/articles/${i.slug}</guid>
<description>${esc(i.desc)}</description>
<pubDate>${i.date.toUTCString()}</pubDate>
</item>`).join('\n')}
</channel>
</rss>
`;
writeFileSync(join(root, 'public', 'feed.xml'), xml);
console.log(`feed.xml written with ${items.length} items`);
