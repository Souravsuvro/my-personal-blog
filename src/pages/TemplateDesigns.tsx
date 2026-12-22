import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import SocialShareButtons from "../components/SocialShareButtons";
import { SITE_URL, shareUrl } from "../data/siteLinks";

type Category = "All" | "Portfolio" | "Landing" | "Dashboard" | "Commerce" | "Blog";

type Template = {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  price: number;
  desc: string;
  codeSnippet: string;
  previewHtml: string;
};

const templates: Template[] = [
  {
    id: "folio-editorial",
    title: "Editorial folio",
    category: "Portfolio",
    price: 0,
    desc: "Serif display, hairline rules, and a work index that reads like a journal.",
    codeSnippet: `export function Hero() {
  return (
    <section className="min-h-screen grid place-items-center px-6">
      <div className="max-w-3xl text-center">
        <p className="text-sm tracking-[0.2em] uppercase text-gray-400">Studio</p>
        <h1 className="mt-4 text-6xl leading-[0.95]">Work that earns the scroll.</h1>
      </div>
    </section>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:Georgia,serif;background:#0b0c10;color:#f4f4f5;min-height:100vh;display:grid;place-items:center}
.k{letter-spacing:.2em;text-transform:uppercase;font-size:12px;color:#9ca3af;font-family:system-ui}
h1{font-size:clamp(2.5rem,6vw,4rem);line-height:.95;margin:.75rem 0 0;text-align:center;max-width:18ch}
</style></head><body><div><p class="k">Studio</p><h1>Work that earns the scroll.</h1></div></body></html>`,
  },
  {
    id: "saas-quiet",
    title: "Quiet SaaS landing",
    category: "Landing",
    price: 0,
    desc: "Proof-first landing: one claim, three metrics, one action.",
    codeSnippet: `export function ProofBar() {
  const stats = [
    { k: "12wk", v: "typical engagement" },
    { k: "4", v: "products in market" },
    { k: "UK", v: "timezone overlap" },
  ];
  return (
    <ul className="grid grid-cols-3 border-y border-gray-800">
      {stats.map((s) => (
        <li key={s.k} className="px-6 py-8">
          <div className="text-4xl">{s.k}</div>
          <div className="mt-2 text-sm text-gray-400">{s.v}</div>
        </li>
      ))}
    </ul>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#111;color:#fff}
ul{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #333;border-bottom:1px solid #333;list-style:none;padding:0;margin:2rem 0}
li{padding:1.5rem} .k{font-size:2rem} .v{color:#9ca3af;font-size:13px;margin-top:8px}
</style></head><body><ul>
<li><div class="k">12wk</div><div class="v">typical engagement</div></li>
<li><div class="k">4</div><div class="v">products in market</div></li>
<li><div class="k">UK</div><div class="v">timezone overlap</div></li>
</ul></body></html>`,
  },
  {
    id: "ops-console",
    title: "Ops console",
    category: "Dashboard",
    price: 0,
    desc: "Dense but calm admin: tabular numbers, status chips, no chrome noise.",
    codeSnippet: `export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <p className="text-xs uppercase tracking-widest text-gray-400">{label}</p>
      <p className="mt-3 font-mono text-3xl tabular-nums">{value}</p>
    </article>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#0a0a0a;color:#e5e5e5;padding:1.5rem}
.card{border:1px solid #333;border-radius:12px;background:#171717;padding:1.25rem;max-width:220px}
.l{font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#a3a3a3}
.v{font-family:ui-monospace,monospace;font-size:1.75rem;margin-top:.75rem}
</style></head><body><div class="card"><div class="l">Active users</div><div class="v">1,284</div></div></body></html>`,
  },
  {
    id: "store-grid",
    title: "Store grid",
    category: "Commerce",
    price: 0,
    desc: "Product cards with price, status, and a single buy action.",
    codeSnippet: `export function ProductCard({ name, price }: { name: string; price: string }) {
  return (
    <article>
      <div className="aspect-[4/5] rounded-lg bg-gray-800" />
      <div className="mt-3 flex items-baseline justify-between">
        <h3 className="text-sm">{name}</h3>
        <span className="font-mono text-sm tabular-nums">{price}</span>
      </div>
    </article>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#0c0c0c;color:#fafafa;padding:1.5rem}
.img{aspect-ratio:4/5;background:#262626;border-radius:8px;max-width:180px}
.row{display:flex;justify-content:space-between;margin-top:12px;font-size:14px}
</style></head><body><div class="img"></div><div class="row"><span>Oak side table</span><span>£240</span></div></body></html>`,
  },
  {
    id: "essay-blog",
    title: "Essay blog",
    category: "Blog",
    price: 0,
    desc: "Long-form reading measure, footnotes-ready.",
    codeSnippet: `export function Essay({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-[68ch] py-24">
      <h1 className="text-5xl leading-[1.05]">{title}</h1>
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-gray-400">{children}</div>
    </article>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:Georgia,serif;background:#fafaf9;color:#1c1917;padding:3rem 1.5rem}
article{max-width:68ch;margin:0 auto} h1{font-size:2.5rem;line-height:1.05} p{font-size:1.125rem;line-height:1.7;color:#57534e}
</style></head><body><article><h1>On shipping the quiet parts</h1><p>The interface is the product people decide on.</p></article></body></html>`,
  },
  {
    id: "agency-index",
    title: "Agency index",
    category: "Portfolio",
    price: 0,
    desc: "Numbered case list with hover reveal of outcome.",
    codeSnippet: `export function CaseRow({ n, title, outcome }: { n: string; title: string; outcome: string }) {
  return (
    <a className="flex items-baseline justify-between gap-6 border-b border-gray-800 py-6">
      <span className="font-mono text-xs text-gray-400">{n}</span>
      <span className="flex-1 text-2xl">{title}</span>
      <span className="hidden text-sm text-gray-400 md:block">{outcome}</span>
    </a>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#0a0a0a;color:#f4f4f5;padding:2rem}
a{display:flex;justify-content:space-between;padding:1.25rem 0;border-bottom:1px solid #333;text-decoration:none;color:inherit}
.n{font-family:monospace;font-size:12px;color:#a3a3a3}
</style></head><body><a><span class="n">01</span><span>MarketFlick AI</span><span class="n">Live demo</span></a></body></html>`,
  },
  {
    id: "resume-plain",
    title: "Plain résumé",
    category: "Portfolio",
    price: 0,
    desc: "Printable one-pager: name, role, selected work with live URLs, no fake metrics.",
    codeSnippet: `export function Resume() {
  return (
    <article className="mx-auto max-w-2xl py-16">
      <h1 className="text-4xl">Sourav Sarker Suvra</h1>
      <p className="mt-2 text-sm text-gray-500">Full-stack product engineer · UK / Bangladesh</p>
      <h2 className="mt-10 text-xs uppercase tracking-widest text-gray-400">Selected work</h2>
      <ul className="mt-4 space-y-3 text-sm">
        <li>MarketFlick AI landing — React, TypeScript</li>
        <li>Personal finance dashboard — Next.js</li>
      </ul>
    </article>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fafafa;color:#111;padding:2.5rem 1.5rem}
h1{font-size:2rem;margin:0} .m{color:#6b7280;font-size:14px;margin-top:8px}
h2{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#9ca3af;margin:2rem 0 .75rem}
li{font-size:14px;margin:.4rem 0}
</style></head><body><h1>Sourav Sarker Suvra</h1><p class="m">Full-stack product engineer · UK / Bangladesh</p><h2>Selected work</h2><ul><li>MarketFlick AI landing</li><li>Personal finance dashboard</li></ul></body></html>`,
  },
  {
    id: "case-study-sheet",
    title: "Case-study sheet",
    category: "Blog",
    price: 0,
    desc: "Problem, approach, stack, outcome — the same structure used on /work pages.",
    codeSnippet: `export function CaseSheet({ title }: { title: string }) {
  return (
    <article className="grid gap-8 md:grid-cols-3">
      <div><h2 className="text-xs uppercase tracking-wide text-gray-500">Problem</h2><p>{title}</p></div>
      <div><h2 className="text-xs uppercase tracking-wide text-gray-500">Approach</h2><p>Proof-first layout.</p></div>
      <div><h2 className="text-xs uppercase tracking-wide text-gray-500">Outcome</h2><p>Public demo URL.</p></div>
    </article>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#0c0c0c;color:#eee;padding:2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem}
h2{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#9ca3af} p{font-size:14px}
</style></head><body>
<div><h2>Problem</h2><p>Explain value in ten seconds.</p></div>
<div><h2>Approach</h2><p>Proof-first layout.</p></div>
<div><h2>Outcome</h2><p>Public demo URL.</p></div>
</body></html>`,
  },
];

const categories: Category[] = ["All", "Portfolio", "Landing", "Dashboard", "Commerce", "Blog"];

type BlockKind = "hero" | "stats" | "work" | "cta" | "footer";
type Block = { id: string; kind: BlockKind; label: string };

const BLOCK_CATALOG: Omit<Block, "id">[] = [
  { kind: "hero", label: "Hero" },
  { kind: "stats", label: "Proof bar" },
  { kind: "work", label: "Work index" },
  { kind: "cta", label: "Project CTA" },
  { kind: "footer", label: "Footer" },
];

const BLOCK_HTML: Record<BlockKind, string> = {
  hero: `<section style="min-height:70vh;display:grid;place-items:center;padding:1.5rem;text-align:center">
  <div>
    <p style="letter-spacing:.2em;text-transform:uppercase;font-size:12px;color:#9ca3af">Studio</p>
    <h1 style="font-size:clamp(2.5rem,6vw,4rem);line-height:.95;margin:.75rem 0 0">Work that earns the scroll.</h1>
  </div>
</section>`,
  stats: `<ul style="display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #333;border-bottom:1px solid #333;list-style:none;padding:0;margin:0">
  <li style="padding:1.5rem"><div style="font-size:2rem">12wk</div><div style="color:#9ca3af;font-size:13px;margin-top:8px">typical engagement</div></li>
  <li style="padding:1.5rem"><div style="font-size:2rem">4</div><div style="color:#9ca3af;font-size:13px;margin-top:8px">products in market</div></li>
  <li style="padding:1.5rem"><div style="font-size:2rem">UK</div><div style="color:#9ca3af;font-size:13px;margin-top:8px">timezone overlap</div></li>
</ul>`,
  work: `<ol style="list-style:none;padding:0;margin:0">
  <li style="display:flex;justify-content:space-between;border-bottom:1px solid #333;padding:1.25rem 0"><span style="font-family:monospace;font-size:12px;color:#9ca3af">01</span><span>MarketFlick AI</span></li>
  <li style="display:flex;justify-content:space-between;border-bottom:1px solid #333;padding:1.25rem 0"><span style="font-family:monospace;font-size:12px;color:#9ca3af">02</span><span>Oxilar Bangladesh</span></li>
</ol>`,
  cta: `<section style="padding:3rem 1.5rem;text-align:center">
  <a href="/#contact" style="display:inline-flex;height:44px;align-items:center;padding:0 1.25rem;background:#fff;color:#000;text-decoration:none;border-radius:8px;font-weight:600">Start a project</a>
</section>`,
  footer: `<footer style="padding:2rem 1.5rem;border-top:1px solid #333;font-size:13px;color:#9ca3af;display:flex;justify-content:space-between">
  <span>© Sourav Suvra</span><span>UK / Bangladesh</span>
</footer>`,
};

const BLOCK_TSX: Record<BlockKind, string> = {
  hero: `<section className="min-h-[70vh] grid place-items-center px-6 text-center">
  <div>
    <p className="text-xs tracking-[0.2em] uppercase text-gray-400">Studio</p>
    <h1 className="mt-3 text-6xl leading-[0.95]">Work that earns the scroll.</h1>
  </div>
</section>`,
  stats: `<ul className="grid grid-cols-3 border-y border-gray-800">
  <li className="px-6 py-8"><div className="text-4xl">12wk</div><div className="mt-2 text-sm text-gray-400">typical engagement</div></li>
  <li className="px-6 py-8"><div className="text-4xl">4</div><div className="mt-2 text-sm text-gray-400">products in market</div></li>
  <li className="px-6 py-8"><div className="text-4xl">UK</div><div className="mt-2 text-sm text-gray-400">timezone overlap</div></li>
</ul>`,
  work: `<ol className="divide-y divide-gray-800">
  <li className="flex justify-between py-6"><span className="font-mono text-xs text-gray-400">01</span><span>MarketFlick AI</span></li>
  <li className="flex justify-between py-6"><span className="font-mono text-xs text-gray-400">02</span><span>Oxilar Bangladesh</span></li>
</ol>`,
  cta: `<section className="py-20 text-center">
  <a href="/#contact" className="inline-flex h-11 items-center rounded-lg bg-white px-5 font-semibold text-black">Start a project</a>
</section>`,
  footer: `<footer className="flex justify-between border-t border-gray-800 px-6 py-8 text-sm text-gray-400">
  <span>© Sourav Suvra</span><span>UK / Bangladesh</span>
</footer>`,
};

const uid = () => Math.random().toString(36).slice(2, 9);

const TemplateDesigns: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(100);
  const [selected, setSelected] = useState<Template | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([
    { id: uid(), kind: "hero", label: "Hero" },
    { id: uid(), kind: "stats", label: "Proof bar" },
    { id: uid(), kind: "cta", label: "Project CTA" },
  ]);
  const [past, setPast] = useState<Block[][]>([]);
  const [future, setFuture] = useState<Block[][]>([]);
  const [dragId, setDragId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  const filtered = useMemo(
    () =>
      templates.filter(
        (t) =>
          (selectedCategory === "All" || t.category === selectedCategory) &&
          t.title.toLowerCase().includes(search.toLowerCase()) &&
          t.price <= maxPrice,
      ),
    [selectedCategory, search, maxPrice],
  );

  const copy = (key: string, code: string) => {
    void navigator.clipboard.writeText(code);
    setCopied(key);
    window.setTimeout(() => setCopied(null), 1600);
  };

  const download = (name: string, code: string, ext = "tsx") => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const commit = (next: Block[]) => {
    setPast((p) => [...p, blocks].slice(-30));
    setFuture([]);
    setBlocks(next);
  };

  const generatedHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Draft — Sourav Suvra</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0b0c10; color: #f4f4f5; }
    a { color: inherit; }
  </style>
</head>
<body>
${blocks.map((b) => BLOCK_HTML[b.kind]).join("\n")}
</body>
</html>`;

  const generatedTsx = `export function Page() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
${blocks
    .map((b) =>
      BLOCK_TSX[b.kind]
        .split("\n")
        .map((l) => `      ${l}`)
        .join("\n"),
    )
    .join("\n")}
    </main>
  );
}
`;

  const shareCode = async (code: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Template draft", text: code.slice(0, 200) + "…" });
        return;
      } catch {
        /* fall through */
      }
    }
    copy("share", code);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-gray-950 dark:text-white md:px-6">
      <SEO
        title="Template Designs — Live sandbox builder"
        description="Professional frontend templates with live iframe preview, drag-and-drop page builder, and one-click export to code editors and sandboxes."
        url={`${SITE_URL}/templates`}
      />
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Templates" }]} />
        <Link to="/" className="mb-8 inline-flex text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
          ← Home
        </Link>
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl">Template Designs</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-gray-400">
            Production-ready patterns. Preview live, assemble a page, export HTML or TSX. Commission custom work via AI Desk.
          </p>
          <SocialShareButtons
            title="Template Designs — Sourav Suvra"
            url={shareUrl("/templates")}
            description="Free UI templates and a live page builder."
          />
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 lg:flex-row lg:items-center">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search templates"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as Category)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-3 text-sm text-slate-600 dark:text-gray-400">
            <span className="whitespace-nowrap">Max ${maxPrice}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-28 accent-indigo-600"
            />
          </label>
        </div>

        {/* Catalog */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <article
              key={t.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <iframe
                title={t.title}
                srcDoc={t.previewHtml}
                sandbox=""
                className="h-40 w-full border-0 bg-black"
              />
              <div className="p-5">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold">{t.title}</h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium dark:bg-gray-800">
                    {t.price === 0 ? "Free" : `$${t.price}`}
                  </span>
                </div>
                <p className="mb-4 text-sm text-slate-600 dark:text-gray-400">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(t)}
                    className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm hover:bg-slate-50 dark:border-gray-700 dark:hover:bg-gray-800"
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => copy(t.id, t.codeSnippet)}
                    className="flex-1 rounded-xl bg-slate-900 py-2.5 text-sm text-white hover:bg-slate-800 dark:bg-gray-800 dark:hover:bg-gray-700"
                  >
                    {copied === t.id ? "Copied" : "Copy"}
                  </button>
                  <Link
                    to="/tools"
                    className="flex-1 rounded-xl bg-indigo-600 py-2.5 text-center text-sm text-white hover:bg-indigo-500"
                  >
                    Brief
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Live page builder</h2>
              <p className="mt-2 max-w-xl text-slate-600 dark:text-gray-400">
                Drag to reorder blocks, preview desktop/mobile, export HTML or TSX.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => { if (past.length) { setFuture((f) => [blocks, ...f]); setBlocks(past[past.length - 1]); setPast((p) => p.slice(0, -1)); } }} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-gray-700">Undo</button>
              <button type="button" onClick={() => { if (future.length) { setPast((p) => [...p, blocks]); setBlocks(future[0]); setFuture((f) => f.slice(1)); } }} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-gray-700">Redo</button>
              <button type="button" onClick={() => setPreviewMode((m) => (m === "desktop" ? "mobile" : "desktop"))} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-gray-700">{previewMode}</button>
              <button type="button" onClick={() => download("page-draft", generatedHtml, "html")} className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white dark:bg-gray-800">Export HTML</button>
              <button type="button" onClick={() => download("Page", generatedTsx, "tsx")} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white">Export TSX</button>
              <button type="button" onClick={() => shareCode(generatedTsx)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-gray-700">Share</button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
            <aside className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Blocks</p>
              {BLOCK_CATALOG.map((b) => (
                <button
                  key={b.kind}
                  type="button"
                  onClick={() => commit([...blocks, { id: uid(), kind: b.kind, label: b.label }])}
                  className="block w-full rounded-lg border border-slate-100 px-3 py-2 text-left text-sm hover:bg-slate-50 dark:border-gray-800 dark:hover:bg-gray-800"
                >
                  + {b.label}
                </button>
              ))}
            </aside>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {blocks.map((b, bi) => {
                  const move = (dir: -1 | 1) => {
                    const to = bi + dir;
                    if (to < 0 || to >= blocks.length) return;
                    const next = [...blocks];
                    [next[bi], next[to]] = [next[to], next[bi]];
                    commit(next);
                  };
                  return (
                    <div
                      key={b.id}
                      draggable
                      onDragStart={() => setDragId(b.id)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (!dragId || dragId === b.id) return;
                        const from = blocks.findIndex((x) => x.id === dragId);
                        const to = blocks.findIndex((x) => x.id === b.id);
                        if (from < 0 || to < 0) return;
                        const next = [...blocks];
                        const [item] = next.splice(from, 1);
                        next.splice(to, 0, item);
                        commit(next);
                        setDragId(null);
                      }}
                      className="flex items-center gap-1 rounded-full border border-slate-200 bg-white py-1 pl-3 pr-1 text-sm dark:border-gray-700 dark:bg-gray-900"
                    >
                      <span className="cursor-grab text-slate-400" aria-hidden="true">⋮⋮</span>
                      {b.label}
                      <button type="button" onClick={() => move(-1)} disabled={bi === 0} className="rounded-full px-1.5 py-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-gray-800" aria-label={`Move ${b.label} earlier`}>←</button>
                      <button type="button" onClick={() => move(1)} disabled={bi === blocks.length - 1} className="rounded-full px-1.5 py-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-gray-800" aria-label={`Move ${b.label} later`}>→</button>
                      <button type="button" onClick={() => commit(blocks.filter((x) => x.id !== b.id))} className="rounded-full px-1.5 py-0.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/40" aria-label={`Remove ${b.label}`}>×</button>
                    </div>
                  );
                })}
              </div>

              <div className={`mx-auto overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-lg dark:border-gray-800 ${previewMode === "mobile" ? "max-w-sm" : "w-full"}`}>
                <iframe title="Live draft" srcDoc={generatedHtml} sandbox="" className="h-[520px] w-full border-0" />
              </div>
            </div>
          </div>
        </section>

        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
            <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-6 dark:bg-gray-900" onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold">{selected.title}</h3>
                <button type="button" onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-700">Close</button>
              </div>
              <iframe title={selected.title} srcDoc={selected.previewHtml} sandbox="" className="mb-4 h-56 w-full rounded-xl border-0 bg-black" />
              <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-100">{selected.codeSnippet}</pre>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => copy("modal", selected.codeSnippet)} className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white">{copied === "modal" ? "Copied" : "Copy code"}</button>
                <button type="button" onClick={() => download(selected.id, selected.codeSnippet)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm dark:border-gray-700">Download</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


export default TemplateDesigns;
