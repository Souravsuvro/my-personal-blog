// Generates public/rss.xml from src/data/blogPosts.ts at build time.
// Run: node scripts/gen-rss.mjs  (also wired into `npm run build` via prebuild)
import { build } from "esbuild";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE =
  process.env.VITE_SITE_URL ||
  "https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app";

const tmp = join(mkdtempSync(join(tmpdir(), "rss-")), "blogPosts.mjs");

await build({
  entryPoints: [join(root, "src/data/blogPosts.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: tmp,
  logLevel: "silent",
  define: {
    "import.meta.env.VITE_UNSPLASH_ACCESS_KEY": '""',
    "import.meta.env.VITE_SUPABASE_URL": '""',
    "import.meta.env.VITE_SUPABASE_ANON_KEY": '""',
  },
});

const { blogPosts } = await import(pathToFileURL(tmp).href);

const escape = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rfc822 = (d) => new Date(d).toUTCString();

const items = blogPosts
  .map((p) => {
    const url = `${SITE}/blog/${p.slug}`;
    const image =
      typeof p.coverImage === "string" && p.coverImage.startsWith("http")
        ? `\n      <enclosure url="${escape(p.coverImage)}" type="image/png" />`
        : "";
    return `    <item>
      <title>${escape(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(p.publishedDate)}</pubDate>
      <description>${escape(p.excerpt)}</description>
      <category>${escape(p.categories?.[0] ?? "Blog")}</category>${image}
    </item>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sourav Sarker Suvra — Blog</title>
    <link>${SITE}/blog</link>
    <description>Technology insights, tutorials, and professional journey of a Full Stack Developer</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(new Date())}</lastBuildDate>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

writeFileSync(join(root, "public/rss.xml"), xml);
console.log(`rss.xml generated with ${blogPosts.length} items`);
