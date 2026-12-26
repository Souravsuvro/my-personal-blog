import React, { useMemo, useState } from "react";
import ContentPage from "../components/ContentPage";
import { SITE_URL } from "../data/siteLinks";

/* ---------- shared bits ---------- */

const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white";

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
      {label}
    </span>
    {children}
  </label>
);

const CodeOut: React.FC<{ code: string; label?: string }> = ({ code, label }) => {
  const [copied, setCopied] = useState(false);
  return (
    <div>
      {label && <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>}
      <div className="relative">
        <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 pr-20 text-xs leading-relaxed text-slate-100 dark:bg-black">
          {code}
        </pre>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="absolute right-2 top-2 rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
};

const Card: React.FC<{ title: string; hint?: string; children: React.ReactNode }> = ({
  title,
  hint,
  children,
}) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>
    {hint && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{hint}</p>}
    <div className="mt-4">{children}</div>
  </section>
);

/* ---------- 1. Meta tag generator ---------- */

const MetaGenerator: React.FC = () => {
  const [title, setTitle] = useState("Sourav Suvra — Full-stack product engineer");
  const [desc, setDesc] = useState(
    "Conversion-focused websites, web apps, and AI-assisted product features. React, TypeScript, practical AI delivery.",
  );
  const [url, setUrl] = useState(SITE_URL);
  const [image, setImage] = useState(`${SITE_URL}/og-image.png`);
  const [handle, setHandle] = useState("@S_Sarker_Suvro");

  const snippet = useMemo(() => {
    return [
      `<title>${title}</title>`,
      `<meta name="description" content="${desc}">`,
      `<link rel="canonical" href="${url}/">`,
      ``,
      `<!-- Open Graph -->`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:url" content="${url}/">`,
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="${desc}">`,
      image ? `<meta property="og:image" content="${image}">` : ``,
      ``,
      `<!-- Twitter -->`,
      `<meta name="twitter:card" content="summary_large_image">`,
      handle ? `<meta name="twitter:site" content="${handle}">` : ``,
      `<meta name="twitter:title" content="${title}">`,
      `<meta name="twitter:description" content="${desc}">`,
      image ? `<meta name="twitter:image" content="${image}">` : ``,
    ]
      .filter((l) => l !== "")
      .join("\n");
  }, [title, desc, url, image, handle]);

  return (
    <Card title="Meta tag generator" hint="Paste-ready <head> snippet with SERP + social previews.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Title (keep under 60 chars)">
          <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field>
        <Field label="Canonical URL">
          <input className={inputCls} value={url} onChange={(e) => setUrl(e.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Meta description (under ~155 chars)">
            <textarea
              className={inputCls}
              rows={2}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </Field>
        </div>
        <Field label="OG image URL (1200×630)">
          <input className={inputCls} value={image} onChange={(e) => setImage(e.target.value)} />
        </Field>
        <Field label="Twitter/X handle (optional)">
          <input className={inputCls} value={handle} onChange={(e) => setHandle(e.target.value)} />
        </Field>
      </div>
      <div className="mt-4">
        <CodeOut code={snippet} label="HTML to paste into <head>" />
      </div>
    </Card>
  );
};

/* ---------- 2. Schema markup generator ---------- */

type SchemaType = "Person" | "Organization" | "FAQPage" | "Article";

const SchemaGenerator: React.FC = () => {
  const [type, setType] = useState<SchemaType>("Person");
  const [name, setName] = useState("Sourav Sarker Suvra");
  const [jobTitle, setJobTitle] = useState("Full-stack product engineer");
  const [pageUrl, setPageUrl] = useState(SITE_URL);
  const [sameAs, setSameAs] = useState(
    "https://github.com/Souravsuvro, https://www.linkedin.com/in/sourav007/, https://x.com/S_Sarker_Suvro",
  );
  const [email, setEmail] = useState("suravsuvra007@gmail.com");
  const [headline, setHeadline] = useState("");
  const [author, setAuthor] = useState("Sourav Sarker Suvra");
  const [datePublished, setDatePublished] = useState("");
  const [faqPairs, setFaqPairs] = useState([
    { q: "What services do you offer?", a: "Product/marketing websites, web applications, and AI-assisted product features." },
    { q: "How do I start a project?", a: "Use the contact form or email to brief the scope; replies usually within one business day." },
  ]);

  const schema = useMemo(() => {
    let data: Record<string, unknown> = {};
    if (type === "Person" || type === "Organization") {
      data = {
        "@type": type,
        name,
        url: pageUrl,
        ...(type === "Person" ? { jobTitle } : {}),
        ...(email ? { email } : {}),
        ...(sameAs.trim()
          ? { sameAs: sameAs.split(",").map((s) => s.trim()).filter(Boolean) }
          : {}),
      };
    } else if (type === "Article") {
      data = {
        "@type": "Article",
        headline: headline || name,
        description: "",
        author: { "@type": "Person", name: author },
        ...(datePublished ? { datePublished } : {}),
        mainEntityOfPage: pageUrl,
      };
    } else {
      data = {
        "@type": "FAQPage",
        mainEntity: faqPairs
          .filter((p) => p.q.trim() && p.a.trim())
          .map((p) => ({
            "@type": "Question",
            name: p.q,
            acceptedAnswer: { "@type": "Answer", text: p.a },
          })),
      };
    }
    return JSON.stringify({ "@context": "https://schema.org", ...data }, null, 2);
  }, [type, name, jobTitle, pageUrl, sameAs, email, headline, author, datePublished, faqPairs]);

  const snippet = `<script type="application/ld+json">\n${schema}\n</script>`;

  return (
    <Card title="Schema markup generator" hint="JSON-LD for Person, Organization, FAQ, and Article — the markup answer engines extract.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Schema type">
          <select className={inputCls} value={type} onChange={(e) => setType(e.target.value as SchemaType)}>
            <option value="Person">Person</option>
            <option value="Organization">Organization</option>
            <option value="FAQPage">FAQ Page</option>
            <option value="Article">Article</option>
          </select>
        </Field>
        <Field label={type === "Article" ? "Author name" : "Name"}>
          <input
            className={inputCls}
            value={type === "Article" ? author : name}
            onChange={(e) => (type === "Article" ? setAuthor(e.target.value) : setName(e.target.value))}
          />
        </Field>
        {(type === "Person" || type === "Organization") && (
          <>
            <Field label="Job title">
              <input className={inputCls} value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
            </Field>
            <Field label="Email">
              <input className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Page URL">
                <input className={inputCls} value={pageUrl} onChange={(e) => setPageUrl(e.target.value)} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="sameAs URLs (comma-separated — GitHub, LinkedIn, etc.)">
                <textarea
                  className={inputCls}
                  rows={2}
                  value={sameAs}
                  onChange={(e) => setSameAs(e.target.value)}
                />
              </Field>
            </div>
          </>
        )}
        {type === "Article" && (
          <>
            <Field label="Headline">
              <input className={inputCls} value={headline} onChange={(e) => setHeadline(e.target.value)} />
            </Field>
            <Field label="Date published (YYYY-MM-DD)">
              <input className={inputCls} value={datePublished} onChange={(e) => setDatePublished(e.target.value)} placeholder="2026-12-21" />
            </Field>
          </>
        )}
        {type === "FAQPage" && (
          <div className="sm:col-span-2 space-y-3">
            {faqPairs.map((p, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
                <input
                  className={inputCls}
                  placeholder="Question"
                  value={p.q}
                  onChange={(e) =>
                    setFaqPairs((prev) => prev.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)))
                  }
                />
                <textarea
                  className={`${inputCls} mt-2`}
                  rows={2}
                  placeholder="Answer"
                  value={p.a}
                  onChange={(e) =>
                    setFaqPairs((prev) => prev.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)))
                  }
                />
              </div>
            ))}
            <button
              type="button"
              className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
              onClick={() => setFaqPairs((p) => [...p, { q: "", a: "" }])}
            >
              + Add question
            </button>
          </div>
        )}
      </div>
      <div className="mt-4">
        <CodeOut code={snippet} label="JSON-LD to paste before </body> or in <head>" />
      </div>
    </Card>
  );
};

/* ---------- 3. llms.txt generator ---------- */

const LlmsGenerator: React.FC = () => {
  const [siteName, setSiteName] = useState("Sourav Sarker Suvra — Full-stack Product Engineer");
  const [summary, setSummary] = useState(
    "Portfolio and business site of a full-stack product engineer building conversion-focused websites, web applications, and AI-assisted product features with React, TypeScript, and modern deployment pipelines.",
  );
  const [links, setLinks] = useState(
    "Home | https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app/\nServices | https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app/services\nBlog | https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app/blog",
  );

  const output = useMemo(() => {
    const linkLines = links
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const [label, url] = l.split("|").map((s) => s.trim());
        return url ? `- [${label}](${url})` : `- ${label}`;
      })
      .join("\n");
    return `# ${siteName}\n\n> ${summary}\n\n## Key pages\n\n${linkLines}\n`;
  }, [siteName, summary, links]);

  const download = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "llms.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <Card title="llms.txt generator" hint="One file that tells ChatGPT, Claude, and Perplexity who you are and what to cite.">
      <div className="grid gap-3">
        <Field label="Site / entity name">
          <input className={inputCls} value={siteName} onChange={(e) => setSiteName(e.target.value)} />
        </Field>
        <Field label="One-paragraph summary (the part AI will quote)">
          <textarea className={inputCls} rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} />
        </Field>
        <Field label="Key pages — one per line as: Title | https://url">
          <textarea className={inputCls} rows={5} value={links} onChange={(e) => setLinks(e.target.value)} />
        </Field>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <CodeOut code={output} />
        </div>
      </div>
      <button
        type="button"
        onClick={download}
        className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
      >
        Download llms.txt
      </button>
    </Card>
  );
};

/* ---------- 4. robots.txt generator ---------- */

const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
];

const RobotsGenerator: React.FC = () => {
  const [sitemap, setSitemap] = useState(`${SITE_URL}/sitemap.xml`);
  const [allowAll, setAllowAll] = useState(true);
  const [selected, setSelected] = useState<Set<string>>(new Set(AI_BOTS));

  const output = useMemo(() => {
    const parts = ["User-agent: *", "Allow: /", ""];
    if (allowAll) {
      parts.push("# AI answer-engine crawlers — explicitly welcome");
      for (const bot of AI_BOTS) {
        if (selected.has(bot)) parts.push(`User-agent: ${bot}`, "Allow: /", "");
      }
    }
    if (sitemap.trim()) parts.push(`Sitemap: ${sitemap.trim()}`);
    return parts.join("\n");
  }, [sitemap, allowAll, selected]);

  const toggle = (bot: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(bot)) next.delete(bot);
      else next.add(bot);
      return next;
    });
  };

  return (
    <Card title="robots.txt generator" hint="Control which AI crawlers can read your site — blocking them hides you from AI answers.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Sitemap URL">
          <input className={inputCls} value={sitemap} onChange={(e) => setSitemap(e.target.value)} />
        </Field>
        <Field label="AI crawler access">
          <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              checked={allowAll}
              onChange={(e) => setAllowAll(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            Explicitly allow AI answer-engine crawlers
          </label>
        </Field>
      </div>
      {allowAll && (
        <div className="mt-3 flex flex-wrap gap-2">
          {AI_BOTS.map((bot) => (
            <button
              key={bot}
              type="button"
              onClick={() => toggle(bot)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                selected.has(bot)
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400"
              }`}
            >
              {bot}
            </button>
          ))}
        </div>
      )}
      <div className="mt-4">
        <CodeOut code={output} />
      </div>
    </Card>
  );
};

/* ---------- 5. AIEO readiness checklist ---------- */

const AIEO_CHECKS = [
  { id: "gsc", label: "Verified in Google Search Console", why: "Google needs to know you exist" },
  { id: "bing", label: "Verified in Bing Webmaster Tools", why: "ChatGPT search runs on Bing's index" },
  { id: "sitemap", label: "XML sitemap submitted", why: "Helps crawlers find every page" },
  { id: "robots", label: "robots.txt allows AI crawlers", why: "GPTBot, ClaudeBot, PerplexityBot not blocked" },
  { id: "llms", label: "llms.txt published", why: "Direct summary for LLM answer engines" },
  { id: "faq", label: "FAQPage schema on key pages", why: "Answer engines lift Q&A pairs directly" },
  { id: "org", label: "Organization/Person schema + sameAs", why: "Merges your identity across the web" },
  { id: "vitals", label: "Core Web Vitals pass (PageSpeed)", why: "Slow pages lose rankings and citations" },
  { id: "facts", label: "Factual, extractable content", why: "Direct answers, real numbers, named entities" },
  { id: "https", label: "HTTPS everywhere", why: "Table stakes for indexing and trust" },
];

const AieoChecker: React.FC = () => {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const score = Math.round((checked.size / AIEO_CHECKS.length) * 100);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const verdict =
    score >= 80 ? "Strong AI visibility — maintain it." : score >= 50 ? "Decent base — close the gaps below." : "Early stage — start with indexing, then schema.";

  return (
    <Card title="AIEO readiness score" hint="Check what your site already has — this is the same checklist behind this site's setup.">
      <div className="mb-4">
        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
            style={{ width: `${score}%` }}
          />
        </div>
        <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          {score}% — {verdict}
        </p>
      </div>
      <ul className="space-y-2">
        {AIEO_CHECKS.map((c) => (
          <li key={c.id}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-slate-50 dark:hover:bg-white/5">
              <input
                type="checkbox"
                checked={checked.has(c.id)}
                onChange={() => toggle(c.id)}
                className="mt-1 h-4 w-4 rounded border-slate-300"
              />
              <span>
                <span className="block text-sm font-medium text-slate-800 dark:text-slate-100">{c.label}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">{c.why}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </Card>
  );
};

/* ---------- 6. AEO content brief generator ---------- */

type Brief = {
  titleOptions?: string[];
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  outline?: string[];
  faqs?: { q: string; a: string }[];
  keyFacts?: string[];
  schemaDraft?: string;
  aipNotes?: string;
};

const BriefGenerator: React.FC = () => {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("inform and rank");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<Brief | null>(null);

  const generate = async () => {
    if (!topic.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/content-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, audience, goal }),
      });
      const data = (await res.json()) as { brief?: Brief; error?: string };
      if (!res.ok || !data.brief) throw new Error(data.error ?? "Generation failed");
      setBrief(data.brief);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card
      title="AEO content brief generator"
      hint="Topic in → titles, keywords, outline, FAQs, key facts, and FAQPage schema out. Optimized for Google + AI answer engines."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-3">
          <Field label="Topic or working title">
            <input
              className={inputCls}
              placeholder="e.g. How to reduce cart abandonment for Shopify stores"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </Field>
        </div>
        <Field label="Audience (optional)">
          <input
            className={inputCls}
            placeholder="e.g. indie e-commerce founders"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
          />
        </Field>
        <Field label="Goal (optional)">
          <input
            className={inputCls}
            placeholder="e.g. generate leads, rank for X"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
        </Field>
        <div className="flex items-end">
          <button
            type="button"
            onClick={() => void generate()}
            disabled={busy || !topic.trim()}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            {busy ? "Generating…" : "Generate brief"}
          </button>
        </div>
      </div>
      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
      {brief && (
        <div className="mt-5 space-y-4 border-t border-slate-200 pt-4 dark:border-white/10">
          {brief.titleOptions && brief.titleOptions.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Title options
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {brief.titleOptions.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}
          {(brief.primaryKeyword || (brief.secondaryKeywords ?? []).length > 0) && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Keywords
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                <strong>Primary:</strong> {brief.primaryKeyword}
                {brief.secondaryKeywords?.length ? (
                  <>
                    {" "}
                    <strong>Secondary:</strong> {brief.secondaryKeywords.join(", ")}
                  </>
                ) : null}
              </p>
            </div>
          )}
          {brief.outline && brief.outline.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Outline
              </p>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {brief.outline.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
          )}
          {brief.faqs && brief.faqs.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Suggested FAQs (AEO-ready)
              </p>
              <div className="mt-1 space-y-2">
                {brief.faqs.map((f, i) => (
                  <details key={i} className="rounded-lg border border-slate-200 px-3 py-2 dark:border-white/10">
                    <summary className="cursor-pointer text-sm font-medium text-slate-800 dark:text-slate-100">
                      {f.q}
                    </summary>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}
          {brief.keyFacts && brief.keyFacts.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Key citable facts
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {brief.keyFacts.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}
          {brief.schemaDraft && (
            <CodeOut code={brief.schemaDraft} label="FAQPage JSON-LD" />
          )}
          {brief.aipNotes && (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <strong>AIEO notes:</strong> {brief.aipNotes}
            </p>
          )}
        </div>
      )}
    </Card>
  );
};

/* ---------- page ---------- */

const SeoTools: React.FC = () => (
  <ContentPage
    title="Free SEO & AIEO Tools"
    path="/seo-tools"
    description="Free, working generators for meta tags, schema markup, llms.txt, and robots.txt — plus an AI-search readiness checker. No signup, runs in your browser."
    keywords="free SEO tools, meta tag generator, schema generator, llms.txt generator, robots.txt generator, AIEO checker"
    schemaMarkup={{
      "@type": "WebApplication",
      name: "Free SEO & AIEO Tools",
      applicationCategory: "DeveloperApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    }}
  >
    <p>
      Working tools, not links — everything runs locally in your browser. For the curated
      directory of external free tools see{" "}
      <a href="/growth" className="text-indigo-600 dark:text-indigo-300">SEO &amp; AIEO Toolkit</a>.
    </p>
    <div className="space-y-6">
      <MetaGenerator />
      <SchemaGenerator />
      <LlmsGenerator />
      <RobotsGenerator />
      <BriefGenerator />
      <AieoChecker />
    </div>
  </ContentPage>
);

export default SeoTools;
