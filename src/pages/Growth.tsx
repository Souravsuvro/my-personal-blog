import React from "react";
import ContentPage from "../components/ContentPage";

type Tool = {
  title: string;
  href: string;
  blurb: string;
  tag: string;
};

const SEO_TOOLS: Tool[] = [
  {
    title: "Google Search Console",
    href: "https://search.google.com/search-console",
    tag: "Indexing & queries",
    blurb:
      "The single most important free SEO tool. Submit the sitemap, inspect URLs, and see the exact queries bringing impressions and clicks.",
  },
  {
    title: "Bing Webmaster Tools",
    href: "https://www.bing.com/webmasters",
    tag: "Indexing & AI search",
    blurb:
      "Bing powers ChatGPT search. Verifying here is the fastest free lever for AI-answer visibility — plus free IndexNow instant indexing.",
  },
  {
    title: "Ahrefs Webmaster Tools",
    href: "https://ahrefs.com/webmaster-tools",
    tag: "Backlinks & audits",
    blurb:
      "Free site audit + backlink checker for verified sites. The best free way to find broken links, missing meta, and who links to you.",
  },
  {
    title: "PageSpeed Insights",
    href: "https://pagespeed.web.dev",
    tag: "Core Web Vitals",
    blurb:
      "Measures LCP, INP, and CLS — the ranking signals Google actually uses. Run it on mobile and desktop before touching anything else.",
  },
  {
    title: "Google Rich Results Test",
    href: "https://search.google.com/test/rich-results",
    tag: "Structured data",
    blurb:
      "Validates FAQ, Article, and Organization schema. If markup has errors, rich results and AI extraction both suffer.",
  },
  {
    title: "Schema Markup Generator",
    href: "https://technicalseo.com/tools/schema-markup-generator/",
    tag: "Structured data",
    blurb:
      "Free generator for Person, Organization, FAQ, and Article JSON-LD — paste the output into any page to get eligible for rich results.",
  },
];

const AIEO_TACTICS: Tool[] = [
  {
    title: "llms.txt",
    href: "/llms.txt",
    tag: "Implemented here",
    blurb:
      "A plain-text site summary for LLM crawlers — who you are, key pages, citable facts. This site ships one at /llms.txt; add it to any project you want AI systems to understand.",
  },
  {
    title: "AI crawler access in robots.txt",
    href: "/robots.txt",
    tag: "Implemented here",
    blurb:
      "GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot and others are explicitly allowed. Blocking them hides you from ChatGPT, Claude, and Perplexity answers.",
  },
  {
    title: "FAQPage schema",
    href: "/faq",
    tag: "Implemented here",
    blurb:
      "Question-answer pairs in schema.org FAQPage format are what answer engines lift directly. Keep /faq factual and specific.",
  },
  {
    title: "Bing indexing",
    href: "https://www.bing.com/webmasters",
    tag: "Highest-leverage free step",
    blurb:
      "ChatGPT's search leans on Bing's index. Sites verified in Bing Webmaster Tools get crawled and cited far more often by AI assistants.",
  },
  {
    title: "Factual, extractable content",
    href: "/blog",
    tag: "Ongoing",
    blurb:
      "AI systems cite pages that state facts plainly: clear headings, direct answers in the first paragraph, real numbers, named entities. Write for extraction, not just readers.",
  },
  {
    title: "sameAs entity linking",
    href: "https://schema.org/sameAs",
    tag: "Implemented here",
    blurb:
      "Person/Organization schema with sameAs links to GitHub, LinkedIn, X, and ORCID lets AI systems merge your identities into one authoritative entity.",
  },
];

const ToolCard: React.FC<{ tool: Tool }> = ({ tool }) => (
  <li className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      {tool.href.startsWith("/") ? (
        <a href={tool.href} className="font-semibold text-indigo-600 dark:text-indigo-300">
          {tool.title}
        </a>
      ) : (
        <a
          href={tool.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-indigo-600 dark:text-indigo-300"
        >
          {tool.title} ↗
        </a>
      )}
      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
        {tool.tag}
      </span>
    </div>
    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{tool.blurb}</p>
  </li>
);

const Growth: React.FC = () => (
  <ContentPage
    title="SEO & AIEO Toolkit"
    path="/growth"
    description="Free SEO tools and AI-engine-optimization tactics that actually move rankings and get your site cited by ChatGPT, Claude, Perplexity, and Google AI answers."
    keywords="free SEO tools, AIEO, AI engine optimization, answer engine optimization, llms.txt, schema markup, backlinks"
    schemaMarkup={{
      "@type": "CollectionPage",
      name: "SEO & AIEO Toolkit",
      description: "Free SEO and AI visibility tools and tactics",
    }}
  >
    <p>
      This is the working toolkit behind this site's own growth setup — every item is free and
      verified. SEO gets you ranked; <strong>AIEO</strong> (AI Engine Optimization) gets you{" "}
      <em>cited</em> when someone asks ChatGPT, Claude, Gemini, or Perplexity a question your
      work answers. Want to generate the files yourself? Try the{" "}
      <a href="/seo-tools" className="font-medium text-indigo-600 dark:text-indigo-300">
        free SEO &amp; AIEO tools
      </a>{" "}
      — meta tags, schema, llms.txt, robots.txt, all in your browser.
    </p>
    <p>
      More free tools: <a href="/swot" className="font-medium text-indigo-600 dark:text-indigo-300">AI SWOT &amp; gap analysis</a>{" "}
      for any business, and the{" "}
      <a href="/marketing" className="font-medium text-indigo-600 dark:text-indigo-300">marketing toolkit</a>{" "}
      with UTM builder, bio generator, outreach emails and the AI Growth Engine's live trending topics.
    </p>

    <section>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Free SEO tools</h2>
      <ul className="mt-3 space-y-3">
        {SEO_TOOLS.map((t) => (
          <ToolCard key={t.href + t.title} tool={t} />
        ))}
      </ul>
    </section>

    <section>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        AIEO — getting cited by AI answers
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Answer engines don't rank pages — they extract facts. These tactics make your site the
        cleanest source to quote.
      </p>
      <ul className="mt-3 space-y-3">
        {AIEO_TACTICS.map((t) => (
          <ToolCard key={t.href + t.title} tool={t} />
        ))}
      </ul>
    </section>

    <section>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">The honest priority order</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
        <li>
          <strong>Verify in Google Search Console + Bing Webmaster Tools</strong> — nothing else
          matters until both indexes know you exist.
        </li>
        <li>
          <strong>Fix Core Web Vitals</strong> (PageSpeed Insights) — slow pages lose both rankings
          and AI citations.
        </li>
        <li>
          <strong>Ship FAQ + Organization schema</strong> — already done on this site; replicate it
          on yours.
        </li>
        <li>
          <strong>Add llms.txt + allow AI crawlers</strong> — done here at{" "}
          <a href="/llms.txt" className="text-indigo-600 dark:text-indigo-300">/llms.txt</a> and{" "}
          <a href="/robots.txt" className="text-indigo-600 dark:text-indigo-300">/robots.txt</a>.
        </li>
        <li>
          <strong>Publish extractable content</strong> — direct answers, real numbers, named
          entities. This is what earns backlinks <em>and</em> AI citations over time.
        </li>
      </ol>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
        Want this set up on your own project? The{" "}
        <a href="/builder" className="text-indigo-600 dark:text-indigo-300">AI Site Builder</a>{" "}
        generates sites with these patterns built in, or{" "}
        <a href="/services" className="text-indigo-600 dark:text-indigo-300">book a service</a> and
        I'll wire it up properly.
      </p>
    </section>
  </ContentPage>
);

export default Growth;
