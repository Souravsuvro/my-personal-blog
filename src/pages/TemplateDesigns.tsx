import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import SocialShareButtons from "../components/SocialShareButtons";
import { SITE_URL, shareUrl } from "../data/siteLinks";

type Category =
  | "All"
  | "MVP"
  | "Landing"
  | "Portfolio"
  | "Business"
  | "Product"
  | "App"
  | "Dashboard"
  | "Commerce"
  | "Restaurant"
  | "Booking"
  | "Blog";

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
  {
    id: "mvp-waitlist",
    title: "MVP waitlist page",
    category: "MVP",
    price: 0,
    desc: "Pre-launch capture page — hero, email field, live counter. Validate demand before building.",
    codeSnippet: `export function Waitlist() {
  const [email, setEmail] = useState("");
  return (
    <main className="grid min-h-screen place-items-center bg-zinc-950 text-white">
      <form className="w-full max-w-md space-y-6 text-center" onSubmit={join}>
        <h1 className="text-4xl font-bold">Be first in line</h1>
        <p className="text-zinc-400">Join 1,240 founders already on the waitlist.</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com" className="w-full rounded-xl bg-zinc-900 px-4 py-3 outline-none ring-emerald-500/40 focus:ring-2" />
        <button className="w-full rounded-xl bg-emerald-500 py-3 font-semibold text-zinc-950">Get early access</button>
      </form>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#09090b;color:#fff;display:grid;place-items:center;min-height:100vh}
form{width:100%;max-width:22rem;padding:2rem;text-align:center}
h1{font-size:1.9rem;margin:0 0 .5rem} p{color:#a1a1aa;font-size:.85rem;margin:0 0 1.2rem}
input{width:100%;box-sizing:border-box;border-radius:.75rem;background:#18181b;border:1px solid #27272a;color:#fff;padding:.75rem 1rem;outline:none}
button{width:100%;border:0;border-radius:.75rem;background:#10b981;color:#052e1b;font-weight:700;padding:.75rem;margin-top:.75rem}
</style></head><body><form><h1>Be first in line</h1><p>Join 1,240 founders already on the waitlist.</p><input placeholder="you@company.com"><button>Get early access</button></form></body></html>`,
  },
  {
    id: "saas-mvp-shell",
    title: "SaaS MVP shell",
    category: "MVP",
    price: 29,
    desc: "Nav, hero, three feature cards, pricing teaser and CTA — the fastest honest MVP scaffold.",
    codeSnippet: `const features = [
  { icon: "Zap", title: "Instant setup", body: "Live in under five minutes." },
  { icon: "Shield", title: "Bank-grade security", body: "SOC 2 controls by default." },
  { icon: "BarChart", title: "Real-time analytics", body: "Every event tracked." },
];
export function MvpShell() {
  return (
    <div className="bg-white text-zinc-900">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-lg font-bold">Acme</span>
        <button className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white">Start free</button>
      </nav>
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight">Ship your MVP this week</h1>
        <p className="mt-4 text-lg text-zinc-500">Everything you need to launch, none of what you don't.</p>
      </section>
      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-20 sm:grid-cols-3">
        {features.map((f) => <div key={f.title} className="rounded-2xl border p-6"><h3 className="font-semibold">{f.title}</h3><p className="mt-2 text-sm text-zinc-500">{f.body}</p></div>)}
      </section>
    </div>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
nav{max-width:64rem;margin:auto;display:flex;justify-content:space-between;align-items:center;padding:1.2rem 1.5rem}
nav b{font-size:1.1rem} nav button{border:0;border-radius:.5rem;background:#18181b;color:#fff;padding:.5rem 1rem;font-size:.85rem}
.hero{max-width:48rem;margin:auto;text-align:center;padding:4rem 1.5rem 3rem}
.hero h1{font-size:2.6rem;margin:0;letter-spacing:-.02em} .hero p{color:#71717a;font-size:1.05rem;margin:.8rem 0 0}
.grid{max-width:64rem;margin:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;padding:0 1.5rem 4rem}
.card{border:1px solid #e4e4e7;border-radius:1rem;padding:1.2rem}.card h3{margin:0 0 .4rem;font-size:.95rem}.card p{margin:0;color:#71717a;font-size:.8rem}
</style></head><body><nav><b>Acme</b><button>Start free</button></nav>
<section class="hero"><h1>Ship your MVP this week</h1><p>Everything you need to launch, none of what you don't.</p></section>
<section class="grid"><div class="card"><h3>Instant setup</h3><p>Live in under five minutes.</p></div><div class="card"><h3>Bank-grade security</h3><p>SOC 2 controls by default.</p></div><div class="card"><h3>Real-time analytics</h3><p>Every event tracked.</p></div></section>
</body></html>`,
  },
  {
    id: "coming-soon",
    title: "Coming soon page",
    category: "MVP",
    price: 0,
    desc: "Countdown timer, teaser copy and email capture for a product that hasn't launched.",
    codeSnippet: `export function ComingSoon({ launchDate }: { launchDate: Date }) {
  const { days, hours, minutes, seconds } = useCountdown(launchDate);
  const units = [["Days", days], ["Hours", hours], ["Min", minutes], ["Sec", seconds]];
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 text-white">
      <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Launching soon</p>
      <h1 className="mt-4 text-5xl font-bold">Something big is coming</h1>
      <div className="mt-10 flex gap-3">
        {units.map(([label, value]) => (
          <div key={label} className="w-20 rounded-xl bg-white/5 p-4 text-center">
            <div className="text-3xl font-bold tabular-nums">{String(value).padStart(2, "0")}</div>
            <div className="text-xs uppercase text-neutral-500">{label}</div>
          </div>
        ))}
      </div>
      <NotifyForm />
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#0a0a0a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh}
.tag{color:#34d399;font-size:.7rem;letter-spacing:.3em;text-transform:uppercase}
h1{font-size:2.2rem;margin:.6rem 0 1.8rem}
.row{display:flex;gap:.6rem}.unit{background:rgba(255,255,255,.06);border-radius:.75rem;padding:.9rem 0;width:4.4rem;text-align:center}
.num{font-size:1.7rem;font-weight:700;font-variant-numeric:tabular-nums}.lbl{font-size:.6rem;color:#737373;text-transform:uppercase;margin-top:.2rem}
form{margin-top:2rem;display:flex;gap:.5rem}.form input{background:#171717;border:1px solid #262626;border-radius:.6rem;padding:.6rem .9rem;color:#fff}
.form button{border:0;border-radius:.6rem;background:#34d399;color:#052e16;font-weight:600;padding:.6rem 1rem}
</style></head><body><p class="tag">Launching soon</p><h1>Something big is coming</h1>
<div class="row"><div class="unit"><div class="num">12</div><div class="lbl">Days</div></div><div class="unit"><div class="num">08</div><div class="lbl">Hours</div></div><div class="unit"><div class="num">44</div><div class="lbl">Min</div></div><div class="unit"><div class="num">09</div><div class="lbl">Sec</div></div></div>
<form class="form"><input placeholder="you@email.com"><button>Notify me</button></form></body></html>`,
  },
  {
    id: "webinar-reg",
    title: "Webinar registration",
    category: "Landing",
    price: 0,
    desc: "Event landing page — speaker bio, agenda, countdown and registration form.",
    codeSnippet: `export function WebinarPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500">Live webinar · Free</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">How top teams ship 10x faster</h1>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <SpeakerCard name="Sourav Sarker" role="Founder, Suvra" />
          <Agenda items={["The 10x framework", "Live teardown", "Q&A"]} />
        </div>
        <RegistrationCard seats={214} />
      </div>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fafafa;color:#18181b}
main{max-width:56rem;margin:auto;padding:3rem 1.5rem}
.tag{color:#6366f1;font-size:.75rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase}
h1{font-size:2.2rem;margin:.6rem 0 2rem;letter-spacing:-.02em}
.cols{display:grid;grid-template-columns:1.4fr 1fr;gap:2rem}
.card{background:#fff;border:1px solid #e4e4e7;border-radius:1rem;padding:1.4rem}
.speaker{display:flex;gap:1rem;align-items:center}.avatar{width:3rem;height:3rem;border-radius:50%;background:linear-gradient(135deg,#6366f1,#a855f7)}
.speaker b{font-size:.95rem}.speaker span{display:block;font-size:.8rem;color:#71717a}
.agenda li{margin:.5rem 0;font-size:.9rem;list-style:none}.agenda li:before{content:"→ ";color:#6366f1}
.reg h3{margin:0 0 .6rem;font-size:1.1rem}.reg p{font-size:.8rem;color:#71717a;margin:0 0 1rem}
.reg input{width:100%;box-sizing:border-box;border:1px solid #d4d4d8;border-radius:.6rem;padding:.6rem .8rem;margin-bottom:.6rem}
.reg button{width:100%;border:0;border-radius:.6rem;background:#6366f1;color:#fff;font-weight:600;padding:.65rem}
.seats{font-size:.75rem;color:#16a34a;font-weight:600}
</style></head><body><main><p class="tag">Live webinar · Free</p><h1>How top teams ship 10x faster</h1>
<div class="cols"><div style="display:grid;gap:1rem;align-content:start">
<div class="card speaker"><div class="avatar"></div><div><b>Sourav Sarker</b><span>Founder, Suvra — 12 yrs building products</span></div></div>
<div class="card agenda"><b>Agenda</b><ul style="padding:0;margin-top:.6rem"><li>The 10x framework</li><li>Live teardown</li><li>Q&amp;A</li></ul></div></div>
<div class="card reg"><h3>Reserve your seat</h3><p class="seats">214 spots left</p><input placeholder="Name"><input placeholder="Work email"><button>Register free</button></div></div></main></body></html>`,
  },
  {
    id: "product-hunt-launch",
    title: "Product launch page",
    category: "Landing",
    price: 0,
    desc: "Launch-day page with hero screenshot mock, feature bullets and upvote-style CTA.",
    codeSnippet: `export function LaunchPage() {
  return (
    <main className="bg-[#fff7ed] text-zinc-900">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Logo /> <a href="#" className="text-sm font-medium">Docs</a>
      </nav>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">Now on Product Hunt</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight">Ship faster with Flowboard</h1>
          <p className="mt-3 text-lg text-zinc-600">The kanban that plans itself.</p>
          <button className="mt-6 rounded-xl bg-orange-500 px-6 py-3 font-bold text-white">Get the beta</button>
        </div>
        <BrowserMock src="/screenshots/flowboard.png" />
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff7ed;color:#18181b}
nav{max-width:64rem;margin:auto;display:flex;justify-content:space-between;padding:1.2rem 1.5rem}
nav b{font-size:1rem}
.cols{max-width:64rem;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:2.5rem;align-items:center;padding:2.5rem 1.5rem}
.badge{background:#ffedd5;color:#c2410c;font-size:.7rem;font-weight:700;padding:.3rem .8rem;border-radius:999px}
h1{font-size:2.4rem;margin:.9rem 0 .4rem;letter-spacing:-.02em}.sub{color:#52525b;font-size:1rem;margin:0 0 1.4rem}
button{border:0;border-radius:.8rem;background:#f97316;color:#fff;font-weight:700;padding:.8rem 1.6rem}
.mock{background:#fff;border-radius:1rem;border:1px solid #e7e5e4;box-shadow:0 20px 50px rgba(0,0,0,.08);padding:1rem}
.mock .bar{display:flex;gap:.4rem;margin-bottom:.8rem}.mock .bar i{width:.7rem;height:.7rem;border-radius:50%;background:#e7e5e4;display:block}
.mock .lane{background:#fafaf9;border-radius:.6rem;height:6rem;display:flex;gap:.5rem;padding:.6rem}
.mock .lane i{flex:1;background:#fff;border:1px solid #e7e5e4;border-radius:.4rem;display:block}
</style></head><body><nav><b>Flowboard</b><a href="#" style="font-size:.85rem">Docs</a></nav>
<div class="cols"><div><span class="badge">NOW ON PRODUCT HUNT</span><h1>Ship faster with Flowboard</h1><p class="sub">The kanban that plans itself.</p><button>Get the beta</button></div>
<div class="mock"><div class="bar"><i></i><i></i><i></i></div><div class="lane"><i></i><i></i><i></i><i></i></div></div></div></body></html>`,
  },
  {
    id: "agency-landing",
    title: "Agency landing page",
    category: "Business",
    price: 0,
    desc: "Bold hero, services grid, proof stats and client logos — a complete agency front page.",
    codeSnippet: `const services = [
  { title: "Brand identity", body: "Naming, logo, voice." },
  { title: "Web design", body: "Marketing sites that convert." },
  { title: "Growth marketing", body: "SEO, ads and lifecycle." },
];
export function AgencyPage() {
  return (
    <main className="bg-zinc-950 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-xl font-black">STUDIO▲</span>
        <nav className="hidden gap-6 text-sm text-zinc-400 md:flex"><a>Work</a><a>Services</a><a>Contact</a></nav>
        <button className="rounded-full bg-lime-300 px-5 py-2 text-sm font-bold text-zinc-950">Start a project</button>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">We build brands that get remembered.</h1>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((s) => <div key={s.title} className="rounded-2xl bg-white/5 p-6"><h3 className="font-bold">{s.title}</h3><p className="mt-1 text-sm text-zinc-400">{s.body}</p></div>)}
        </div>
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#09090b;color:#fff}
header{max-width:72rem;margin:auto;display:flex;align-items:center;justify-content:space-between;padding:1.4rem 1.5rem}
header b{font-size:1.2rem;letter-spacing:-.02em} header a{color:#a1a1aa;font-size:.85rem;margin-right:1.2rem}
header button{border:0;border-radius:999px;background:#bef264;color:#09090b;font-weight:800;font-size:.85rem;padding:.55rem 1.2rem}
.hero{max-width:72rem;margin:auto;padding:4rem 1.5rem}
.hero h1{font-size:3rem;margin:0;line-height:1.05;letter-spacing:-.03em;max-width:34rem}
@media(max-width:600px){.hero h1{font-size:2.2rem}}
.grid{max-width:72rem;margin:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;padding:0 1.5rem 4rem}
.svc{background:rgba(255,255,255,.05);border-radius:1rem;padding:1.2rem}.svc h3{margin:0 0 .3rem;font-size:.95rem}.svc p{margin:0;color:#a1a1aa;font-size:.8rem}
</style></head><body><header><b>STUDIO▲</b><div><a>Work</a><a>Services</a><a>Contact</a><button>Start a project</button></div></header>
<section class="hero"><h1>We build brands that get remembered.</h1></section>
<section class="grid"><div class="svc"><h3>Brand identity</h3><p>Naming, logo, voice.</p></div><div class="svc"><h3>Web design</h3><p>Marketing sites that convert.</p></div><div class="svc"><h3>Growth marketing</h3><p>SEO, ads and lifecycle.</p></div></section>
</body></html>`,
  },
  {
    id: "consulting-landing",
    title: "Consultant landing page",
    category: "Business",
    price: 0,
    desc: "Personal authority page — credentials, frameworks, testimonials and booking CTA.",
    codeSnippet: `export function ConsultantPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="flex flex-col items-start gap-8 md:flex-row">
        <img src="/portrait.jpg" alt="" className="h-40 w-40 rounded-2xl object-cover" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">Strategy consultant</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Dana Reyes helps SaaS teams reach $1M ARR</h1>
          <p className="mt-3 max-w-xl text-zinc-600">15 years across product, pricing and go-to-market for B2B software.</p>
          <div className="mt-5 flex gap-3">
            <button className="rounded-xl bg-teal-600 px-5 py-2.5 font-semibold text-white">Book a call</button>
            <button className="rounded-xl border px-5 py-2.5 font-semibold">Download framework</button>
          </div>
        </div>
      </div>
      <CredentialStrip />
      <TestimonialGrid />
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#f8fafc;color:#18181b}
main{max-width:56rem;margin:auto;padding:3rem 1.5rem}
.cols{display:flex;gap:2rem;align-items:flex-start}
.portrait{width:9rem;height:9rem;border-radius:1rem;background:linear-gradient(135deg,#0d9488,#14b8a6);flex-shrink:0}
h1{font-size:1.8rem;margin:.4rem 0 .6rem;letter-spacing:-.02em}
.tag{color:#0d9488;font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
p.sub{color:#52525b;font-size:.95rem;max-width:30rem;margin:0}
.btns{margin-top:1.2rem;display:flex;gap:.6rem}
.btns .p{background:#0d9488;color:#fff;border:0;border-radius:.7rem;padding:.6rem 1.1rem;font-weight:600}
.btns .s{background:#fff;border:1px solid #d4d4d8;border-radius:.7rem;padding:.6rem 1.1rem;font-weight:600}
.strip{margin-top:2.5rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.cred{background:#fff;border:1px solid #e4e4e7;border-radius:.9rem;padding:1rem}.cred b{font-size:1.4rem;color:#0d9488;display:block}.cred span{font-size:.78rem;color:#71717a}
</style></head><body><main><div class="cols"><div class="portrait"></div><div><p class="tag">Strategy consultant</p><h1>Dana Reyes helps SaaS teams reach $1M ARR</h1><p class="sub">15 years across product, pricing and go-to-market for B2B software.</p><div class="btns"><button class="p">Book a call</button><button class="s">Download framework</button></div></div></div>
<div class="strip"><div class="cred"><b>47</b><span>clients to $1M+</span></div><div class="cred"><b>12</b><span>years in B2B</span></div><div class="cred"><b>4.9★</b><span>average rating</span></div></div></main></body></html>`,
  },
  {
    id: "local-service-landing",
    title: "Local service landing",
    category: "Business",
    price: 0,
    desc: "Plumber, electrician, cleaner style page — service list, trust badges, click-to-call.",
    codeSnippet: `const services = [
  ["Emergency repairs", "Same-day callouts"],
  ["Installations", "Fixed quotes upfront"],
  ["Maintenance plans", "Save 15% annually"],
];
export function LocalService() {
  return (
    <main className="bg-white">
      <header className="sticky top-0 flex items-center justify-between border-b bg-white/90 px-6 py-4 backdrop-blur">
        <span className="font-black text-blue-700">FixFast</span>
        <a href="tel:+15551234567" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white">Call now</a>
      </header>
      <section className="mx-auto max-w-4xl px-6 py-14 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Licensed & insured · Serving Leeds</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Plumbing problems, fixed today</h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-600">Upfront pricing. No callout surprises. 30-min response.</p>
        <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
          {services.map(([t, b]) => <div key={t} className="rounded-xl border p-5"><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-zinc-500">{b}</p></div>)}
        </div>
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
header{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;border-bottom:1px solid #e4e4e7}
header b{color:#1d4ed8;font-size:1.1rem} header a{background:#2563eb;color:#fff;text-decoration:none;border-radius:.5rem;padding:.5rem 1rem;font-size:.85rem;font-weight:700}
.hero{max-width:56rem;margin:auto;text-align:center;padding:3.5rem 1.5rem}
.hero .tag{color:#2563eb;font-size:.72rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase}
.hero h1{font-size:2.4rem;margin:.7rem 0 .5rem;letter-spacing:-.02em}
.hero p{color:#52525b;margin:0 0 2rem}
.svcs{max-width:56rem;margin:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;padding:0 1.5rem 3rem;text-align:left}
.svc{border:1px solid #e4e4e7;border-radius:.8rem;padding:1.1rem}.svc h3{margin:0 0 .3rem;font-size:.95rem}.svc p{margin:0;color:#71717a;font-size:.8rem}
</style></head><body><header><b>FixFast</b><a href="#">Call now</a></header>
<section class="hero"><p class="tag">Licensed &amp; insured · Serving Leeds</p><h1>Plumbing problems, fixed today</h1><p>Upfront pricing. No callout surprises. 30-min response.</p>
<div class="svcs" style="padding:0"><div class="svc"><h3>Emergency repairs</h3><p>Same-day callouts</p></div><div class="svc"><h3>Installations</h3><p>Fixed quotes upfront</p></div><div class="svc"><h3>Maintenance plans</h3><p>Save 15% annually</p></div></div></section></body></html>`,
  },
  {
    id: "feature-showcase",
    title: "Feature showcase page",
    category: "Product",
    price: 0,
    desc: "Alternating feature rows with screenshots — the classic SaaS product detail page.",
    codeSnippet: `const rows = [
  { icon: "Zap", title: "Automations that run themselves", body: "Set rules once; the product does the rest.", img: "/f1.png", flip: false },
  { icon: "Users", title: "Team workflows built in", body: "Assign, review and approve without leaving the app.", img: "/f2.png", flip: true },
  { icon: "Lock", title: "Enterprise-ready security", body: "SSO, audit logs and granular permissions.", img: "/f3.png", flip: false },
];
export function FeatureShowcase() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-center text-4xl font-bold tracking-tight">Everything you need, nothing you don't</h2>
      <div className="mt-14 space-y-20">
        {rows.map((r) => (
          <section key={r.title} className={cn("grid items-center gap-10 md:grid-cols-2", r.flip && "md:[&>*:first-child]:order-2")}>
            <div><h3 className="text-2xl font-bold">{r.title}</h3><p className="mt-3 text-zinc-600">{r.body}</p></div>
            <img src={r.img} alt="" className="rounded-2xl border shadow-lg" />
          </section>
        ))}
      </div>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fafafa;color:#18181b}
main{max-width:64rem;margin:auto;padding:4rem 1.5rem}
h2{text-align:center;font-size:2rem;margin:0 0 3rem;letter-spacing:-.02em}
.row{display:grid;grid-template-columns:1fr 1fr;gap:2.5rem;align-items:center;margin-bottom:3rem}
.row h3{font-size:1.4rem;margin:0 0 .6rem}.row p{color:#52525b;font-size:.95rem;margin:0;line-height:1.5}
.shot{background:linear-gradient(135deg,#312e81,#7c3aed);border-radius:1rem;height:11rem;box-shadow:0 16px 40px rgba(49,46,129,.25)}
@media(max-width:640px){.row{grid-template-columns:1fr}}
</style></head><body><main><h2>Everything you need, nothing you don't</h2>
<div class="row"><div><h3>Automations that run themselves</h3><p>Set rules once; the product does the rest.</p></div><div class="shot"></div></div>
<div class="row"><div class="shot"></div><div><h3>Team workflows built in</h3><p>Assign, review and approve without leaving the app.</p></div></div>
<div class="row"><div><h3>Enterprise-ready security</h3><p>SSO, audit logs and granular permissions.</p></div><div class="shot"></div></div></main></body></html>`,
  },
  {
    id: "pricing-page",
    title: "Pricing page",
    category: "Product",
    price: 0,
    desc: "Three-tier pricing with monthly/yearly toggle, feature lists and highlight card.",
    codeSnippet: `const tiers = [
  { name: "Starter", price: 0, features: ["3 projects", "Community support"] },
  { name: "Pro", price: 29, features: ["Unlimited projects", "Priority support", "Analytics"], highlight: true },
  { name: "Team", price: 79, features: ["Everything in Pro", "SSO", "Audit log"] },
];
export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-center text-4xl font-bold tracking-tight">Simple pricing</h1>
      <Toggle checked={yearly} onChange={setYearly} label="Yearly (save 20%)" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.name} className={cn("rounded-2xl border p-8", t.highlight ? "border-indigo-500 shadow-xl ring-1 ring-indigo-500" : "border-zinc-200")}>
            <h3 className="font-semibold">{t.name}</h3>
            <div className="mt-4 text-4xl font-bold">\${t.price}<span className="text-sm font-normal text-zinc-500">/mo</span></div>
            <ul className="mt-6 space-y-2 text-sm text-zinc-600">{t.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <button className={cn("mt-8 w-full rounded-xl py-3 font-semibold", t.highlight ? "bg-indigo-600 text-white" : "bg-zinc-100")}>Choose {t.name}</button>
          </div>
        ))}
      </div>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
main{max-width:64rem;margin:auto;padding:4rem 1.5rem}
h1{text-align:center;font-size:2rem;margin:0 0 1rem;letter-spacing:-.02em}
.toggle{text-align:center;font-size:.85rem;color:#52525b;margin-bottom:2.5rem}
.toggle b{color:#4f46e5}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.tier{border:1px solid #e4e4e7;border-radius:1rem;padding:1.6rem;position:relative}
.tier.hot{border-color:#6366f1;box-shadow:0 12px 30px rgba(99,102,241,.15)}
.tier.hot:before{content:"MOST POPULAR";position:absolute;top:-.7rem;left:50%;transform:translateX(-50%);background:#6366f1;color:#fff;font-size:.6rem;font-weight:700;padding:.25rem .7rem;border-radius:999px;letter-spacing:.08em}
.tier h3{margin:0;font-size:.9rem}.price{font-size:2.2rem;font-weight:800;margin:.6rem 0}
.price span{font-size:.8rem;font-weight:400;color:#71717a}
.tier ul{list-style:none;padding:0;margin:1.2rem 0;font-size:.82rem;color:#52525b}
.tier li{margin:.45rem 0}.tier button{width:100%;border:0;border-radius:.7rem;padding:.7rem;font-weight:700;font-size:.85rem;background:#f4f4f5;color:#18181b}
.tier.hot button{background:#4f46e5;color:#fff}
@media(max-width:640px){.grid{grid-template-columns:1fr}}
</style></head><body><main><h1>Simple pricing</h1><p class="toggle">Monthly · <b>Yearly (save 20%)</b></p>
<div class="grid"><div class="tier"><h3>Starter</h3><div class="price">$0<span>/mo</span></div><ul><li>3 projects</li><li>Community support</li></ul><button>Choose Starter</button></div>
<div class="tier hot"><h3>Pro</h3><div class="price">$29<span>/mo</span></div><ul><li>Unlimited projects</li><li>Priority support</li><li>Analytics</li></ul><button>Choose Pro</button></div>
<div class="tier"><h3>Team</h3><div class="price">$79<span>/mo</span></div><ul><li>Everything in Pro</li><li>SSO</li><li>Audit log</li></ul><button>Choose Team</button></div></div></main></body></html>`,
  },
  {
    id: "changelog-page",
    title: "Changelog page",
    category: "Product",
    price: 0,
    desc: "Timeline-style release notes with version badges, dates and categorized changes.",
    codeSnippet: `const releases = [
  { v: "2.4.0", date: "Mar 12", tag: "Feature", items: ["Dark mode", "Bulk export"] },
  { v: "2.3.1", date: "Feb 28", tag: "Fix", items: ["Login redirect loop", "CSV encoding"] },
];
export function Changelog() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Changelog</h1>
      <div className="mt-10 space-y-10 border-l-2 border-zinc-200 pl-8">
        {releases.map((r) => (
          <article key={r.v} className="relative">
            <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-white bg-indigo-500" />
            <div className="flex items-center gap-3">
              <h2 className="font-mono font-bold">v{r.v}</h2>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">{r.tag}</span>
              <time className="text-sm text-zinc-500">{r.date}</time>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-600">{r.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </article>
        ))}
      </div>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
main{max-width:44rem;margin:auto;padding:3.5rem 1.5rem}
h1{font-size:1.7rem;margin:0}
.tl{margin-top:2.5rem;border-left:2px solid #e4e4e7;padding-left:2rem;position:relative}
.rel{position:relative;margin-bottom:2.2rem}
.rel:before{content:"";position:absolute;left:-2.55rem;top:.35rem;width:.9rem;height:.9rem;border-radius:50%;background:#6366f1;border:3px solid #fff;box-shadow:0 0 0 2px #6366f1}
.rel h2{font-size:1rem;margin:0;display:inline}.ver{font-family:ui-monospace,monospace}
.tag{font-size:.68rem;font-weight:700;background:#eef2ff;color:#4338ca;padding:.2rem .6rem;border-radius:999px;margin-left:.6rem}
.date{font-size:.8rem;color:#a1a1aa;margin-left:.6rem}
.rel ul{margin:.6rem 0 0;padding-left:1.2rem;font-size:.88rem;color:#52525b}
.rel li{margin:.3rem 0}
</style></head><body><main><h1>Changelog</h1><div class="tl">
<div class="rel"><h2 class="ver">v2.4.0</h2><span class="tag">FEATURE</span><span class="date">Mar 12</span><ul><li>Dark mode</li><li>Bulk export</li><li>API rate-limit headers</li></ul></div>
<div class="rel"><h2 class="ver">v2.3.1</h2><span class="tag">FIX</span><span class="date">Feb 28</span><ul><li>Login redirect loop</li><li>CSV encoding</li></ul></div>
<div class="rel"><h2 class="ver">v2.3.0</h2><span class="tag">FEATURE</span><span class="date">Feb 10</span><ul><li>Team workspaces</li><li>Slack notifications</li></ul></div></div></main></body></html>`,
  },
  {
    id: "app-download-landing",
    title: "App download landing",
    category: "App",
    price: 0,
    desc: "Mobile-first hero with phone mock, store badges, feature bullets and screenshots.",
    codeSnippet: `export function AppLanding() {
  return (
    <main className="bg-zinc-950 text-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Logo /> <button className="rounded-full bg-white px-5 py-2 text-sm font-bold text-zinc-950">Download</button>
      </nav>
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight">Your pocket coach for every workout</h1>
          <p className="mt-4 text-lg text-zinc-400">Adaptive plans, form checks and progress photos — free to start.</p>
          <StoreBadges />
          <ul className="mt-8 space-y-2 text-sm text-zinc-300"><li>✓ 4.9 rating · 120k reviews</li><li>✓ No equipment needed</li><li>✓ Works offline</li></ul>
        </div>
        <PhoneMock screen="/app-screen.png" />
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#09090b;color:#fff}
nav{max-width:64rem;margin:auto;display:flex;justify-content:space-between;align-items:center;padding:1.2rem 1.5rem}
nav b{font-size:1rem} nav button{border:0;border-radius:999px;background:#fff;color:#09090b;font-weight:800;font-size:.8rem;padding:.5rem 1.1rem}
.cols{max-width:64rem;margin:auto;display:grid;grid-template-columns:1.1fr 1fr;gap:2.5rem;align-items:center;padding:2.5rem 1.5rem}
h1{font-size:2.3rem;margin:0;line-height:1.08;letter-spacing:-.02em}
p.sub{color:#a1a1aa;font-size:1rem;margin:.9rem 0 1.4rem}
.badges{display:flex;gap:.7rem}
.badge{background:#18181b;border:1px solid #27272a;border-radius:.9rem;padding:.55rem 1rem;display:flex;align-items:center;gap:.5rem}
.badge i{width:1.5rem;height:1.5rem;border-radius:.4rem;background:linear-gradient(135deg,#6366f1,#ec4899);display:block}
.badge b{font-size:.75rem;display:block;line-height:1.1}.badge span{font-size:.6rem;color:#a1a1aa}
ul{list-style:none;padding:0;margin:1.6rem 0 0;font-size:.85rem;color:#d4d4d8}li{margin:.4rem 0}
.phone{width:11rem;margin:auto;border-radius:2.2rem;border:8px solid #27272a;background:linear-gradient(180deg,#312e81,#ec4899);height:20rem;position:relative;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.phone:before{content:"";position:absolute;top:.6rem;left:50%;transform:translateX(-50%);width:4rem;height:.9rem;border-radius:999px;background:#09090b}
.phone .ui{position:absolute;inset:2.4rem 1rem 1rem;background:rgba(255,255,255,.12);border-radius:1.4rem;padding:.8rem;display:flex;flex-direction:column;gap:.5rem}
.phone .ui i{background:rgba(255,255,255,.2);border-radius:.5rem;height:.9rem;display:block}
</style></head><body><nav><b>FitPocket</b><button>Download</button></nav>
<div class="cols"><div><h1>Your pocket coach for every workout</h1><p class="sub">Adaptive plans, form checks and progress photos — free to start.</p>
<div class="badges"><div class="badge"><i></i><div><b>App Store</b><span>Download on the</span></div></div><div class="badge"><i></i><div><b>Google Play</b><span>Get it on</span></div></div></div>
<ul><li>✓ 4.9 rating · 120k reviews</li><li>✓ No equipment needed</li><li>✓ Works offline</li></ul></div>
<div class="phone"><div class="ui"><i style="height:1.2rem"></i><i></i><i></i><i></i></div></div></div></body></html>`,
  },
  {
    id: "app-waitlist-mobile",
    title: "App pre-launch page",
    category: "App",
    price: 19,
    desc: "Single-screen mobile app teaser — swipeable screenshots, notify-me form, launch date.",
    codeSnippet: `export function AppTeaser() {
  return (
    <main className="mx-auto max-w-md px-6 py-14 text-center">
      <AppIcon />
      <h1 className="mt-6 text-3xl font-black tracking-tight">SleepLoop</h1>
      <p className="mt-2 text-zinc-500">Smart alarm that wakes you in light sleep.</p>
      <ScreenshotCarousel images={shots} />
      <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-zinc-400">Launching March 2026</p>
      <NotifyForm />
      <p className="mt-3 text-xs text-zinc-400">Join 8,400 early birds</p>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#0f172a;color:#fff}
main{max-width:24rem;margin:auto;padding:3rem 1.5rem;text-align:center}
.icon{width:4rem;height:4rem;margin:auto;border-radius:1.1rem;background:linear-gradient(135deg,#8b5cf6,#6366f1);box-shadow:0 12px 30px rgba(99,102,241,.4)}
h1{font-size:1.7rem;margin:.9rem 0 .3rem}
p.sub{color:#94a3b8;font-size:.9rem;margin:0 0 1.6rem}
.shots{display:flex;gap:.6rem;overflow:hidden;justify-content:center}
.shot{width:5.5rem;height:9rem;border-radius:1rem;background:linear-gradient(180deg,#312e81,#0f172a);border:1px solid #334155;flex-shrink:0}
.launch{margin-top:1.8rem;font-size:.68rem;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:#94a3b8}
form{margin-top:1rem;display:flex;background:#1e293b;border-radius:.9rem;padding:.35rem}
form input{flex:1;background:transparent;border:0;outline:none;color:#fff;padding:.5rem .8rem;font-size:.85rem;min-width:0}
form button{border:0;border-radius:.6rem;background:#8b5cf6;color:#fff;font-weight:700;font-size:.8rem;padding:.5rem .9rem}
.count{margin-top:.7rem;font-size:.72rem;color:#64748b}
</style></head><body><main><div class="icon"></div><h1>SleepLoop</h1><p class="sub">Smart alarm that wakes you in light sleep.</p>
<div class="shots"><div class="shot"></div><div class="shot" style="background:linear-gradient(180deg,#7c3aed,#312e81)"></div><div class="shot"></div></div>
<p class="launch">Launching March 2026</p>
<form><input placeholder="Email for early access"><button>Notify</button></form>
<p class="count">Join 8,400 early birds</p></main></body></html>`,
  },
  {
    id: "analytics-dashboard",
    title: "Analytics dashboard",
    category: "Dashboard",
    price: 0,
    desc: "KPI cards, line chart, traffic table — a data-dense admin screen in pure HTML/CSS.",
    codeSnippet: `const kpis = [
  { label: "Revenue", value: "$48.2k", delta: "+12.4%" },
  { label: "Active users", value: "8,431", delta: "+8.1%" },
  { label: "Conversion", value: "3.42%", delta: "-0.4%" },
  { label: "Churn", value: "1.8%", delta: "-0.3%" },
];
export function AnalyticsDashboard() {
  return (
    <div className="min-h-screen bg-zinc-100 p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold">Overview</h1>
        <DateRangePicker />
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{kpis.map((k) => <KpiCard key={k.label} {...k} />)}</div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <RevenueChart className="lg:col-span-2" />
        <TopPagesTable />
      </div>
    </div>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#f4f4f5;color:#18181b}
.wrap{padding:1.2rem}
.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
.head h1{font-size:1.05rem;margin:0}.head span{font-size:.7rem;background:#fff;border:1px solid #e4e4e7;border-radius:.5rem;padding:.3rem .7rem;color:#71717a}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:.7rem}
.kpi{background:#fff;border-radius:.8rem;padding:.9rem;border:1px solid #e4e4e7}
.kpi .l{font-size:.65rem;color:#71717a;text-transform:uppercase;letter-spacing:.06em}.kpi .v{font-size:1.3rem;font-weight:800;margin:.2rem 0}.kpi .d{font-size:.65rem;font-weight:700;color:#16a34a}
.kpi .d.down{color:#dc2626}
.panel{background:#fff;border:1px solid #e4e4e7;border-radius:.8rem;padding:1rem;margin-top:.8rem}
.panel h3{margin:0 0 .8rem;font-size:.8rem}
.chart{height:5.5rem;background:linear-gradient(180deg,rgba(99,102,241,.25),transparent);border-radius:.5rem;position:relative;overflow:hidden}
.chart:after{content:"";position:absolute;inset:auto 0 0;height:2px;background:#6366f1}
.bars{display:flex;align-items:flex-end;gap:.3rem;height:4.5rem}
.bars i{flex:1;background:#c7d2fe;border-radius:.2rem .2rem 0 0;display:block}
.rows{font-size:.72rem}.rows div{display:flex;justify-content:space-between;padding:.35rem 0;border-bottom:1px solid #f4f4f5}
@media(max-width:640px){.kpis{grid-template-columns:repeat(2,1fr)}}
</style></head><body><div class="wrap"><div class="head"><h1>Overview</h1><span>Last 30 days</span></div>
<div class="kpis"><div class="kpi"><div class="l">Revenue</div><div class="v">$48.2k</div><div class="d">▲ 12.4%</div></div><div class="kpi"><div class="l">Users</div><div class="v">8,431</div><div class="d">▲ 8.1%</div></div><div class="kpi"><div class="l">Conv.</div><div class="v">3.42%</div><div class="d down">▼ 0.4%</div></div><div class="kpi"><div class="l">Churn</div><div class="v">1.8%</div><div class="d down">▼ 0.3%</div></div></div>
<div class="panel"><h3>Revenue</h3><div class="chart"></div></div>
<div class="panel"><h3>Top pages</h3><div class="rows"><div><span>/blog/ai-future</span><b>1,204</b></div><div><span>/seo-tools</span><b>986</b></div><div><span>/swot</span><b>742</b></div><div><span>/</span><b>2,311</b></div></div></div></div></body></html>`,
  },
  {
    id: "crm-dashboard",
    title: "CRM dashboard",
    category: "Dashboard",
    price: 49,
    desc: "Sales pipeline board — lead cards across stages with owner avatars and value totals.",
    codeSnippet: `const stages = [
  { name: "New leads", deals: [{ company: "Northwind", value: "$12k" }, { company: "Acme Co", value: "$8k" }] },
  { name: "Qualified", deals: [{ company: "Globex", value: "$24k" }] },
  { name: "Proposal", deals: [{ company: "Initech", value: "$31k" }] },
  { name: "Won", deals: [{ company: "Umbrella", value: "$45k" }] },
];
export function CrmBoard() {
  return (
    <div className="flex h-screen bg-zinc-100">
      <Sidebar />
      <main className="flex-1 overflow-auto p-6">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold">Pipeline</h1>
          <div className="text-sm text-zinc-500">Total: <b className="text-zinc-900">$120k</b></div>
        </header>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((s) => <KanbanColumn key={s.name} stage={s} />)}
        </div>
      </main>
    </div>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#f4f4f5;color:#18181b}
.board{display:flex;gap:.8rem;padding:1.2rem;overflow:hidden}
.col{width:11rem;flex-shrink:0;background:#f4f4f5;border-radius:.8rem;padding:.7rem}
.col h4{margin:0 0 .7rem;font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:#71717a;display:flex;justify-content:space-between}
.col h4 b{color:#18181b}
.deal{background:#fff;border:1px solid #e4e4e7;border-radius:.6rem;padding:.6rem;margin-bottom:.5rem;font-size:.75rem}
.deal .co{font-weight:700}.deal .val{color:#16a34a;font-size:.7rem;margin-top:.15rem}
.avatar{display:inline-block;width:1.3rem;height:1.3rem;border-radius:50%;background:#6366f1;margin-right:.3rem;vertical-align:middle}
</style></head><body><div class="board">
<div class="col"><h4>New <b>2</b></h4><div class="deal"><span class="avatar"></span><div class="co">Northwind</div><div class="val">$12k</div></div><div class="deal"><span class="avatar"></span><div class="co">Acme Co</div><div class="val">$8k</div></div></div>
<div class="col"><h4>Qualified <b>1</b></h4><div class="deal"><span class="avatar"></span><div class="co">Globex</div><div class="val">$24k</div></div></div>
<div class="col"><h4>Proposal <b>1</b></h4><div class="deal"><span class="avatar"></span><div class="co">Initech</div><div class="val">$31k</div></div></div>
<div class="col"><h4>Won <b>1</b></h4><div class="deal"><span class="avatar"></span><div class="co">Umbrella</div><div class="val">$45k</div></div></div>
</div></body></html>`,
  },
  {
    id: "admin-panel-template",
    title: "Admin panel template",
    category: "Dashboard",
    price: 39,
    desc: "Sidebar + topbar + data table scaffold — the universal internal-tools starting point.",
    codeSnippet: `const nav = [
  { icon: "LayoutDashboard", label: "Dashboard", href: "/admin" },
  { icon: "Users", label: "Customers", href: "/admin/customers" },
  { icon: "Package", label: "Products", href: "/admin/products" },
  { icon: "Receipt", label: "Orders", href: "/admin/orders" },
  { icon: "Settings", label: "Settings", href: "/admin/settings" },
];
export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-100">
      <aside className="w-60 shrink-0 border-r bg-white p-4">
        <Logo />
        <nav className="mt-6 space-y-1">{nav.map((n) => <NavItem key={n.href} {...n} />)}</nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#f4f4f5;color:#18181b;display:flex;min-height:100vh}
aside{width:9rem;background:#fff;border-right:1px solid #e4e4e7;padding:1rem;flex-shrink:0}
aside b{font-size:.95rem}
nav a{display:block;padding:.5rem .6rem;border-radius:.5rem;font-size:.75rem;color:#52525b;text-decoration:none;margin-top:.2rem}
nav a.on{background:#eef2ff;color:#4f46e5;font-weight:700}
main{flex:1;padding:1.2rem;min-width:0}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
.top h1{font-size:1rem;margin:0}.top .who{font-size:.7rem;background:#fff;border:1px solid #e4e4e7;border-radius:999px;padding:.3rem .8rem}
table{width:100%;background:#fff;border-radius:.8rem;border-collapse:collapse;font-size:.75rem;overflow:hidden}
th{text-align:left;padding:.6rem .8rem;background:#fafafa;color:#71717a;font-size:.65rem;text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid #e4e4e7}
td{padding:.6rem .8rem;border-bottom:1px solid #f4f4f5}
.pill{background:#dcfce7;color:#166534;font-size:.65rem;font-weight:700;padding:.15rem .55rem;border-radius:999px}
</style></head><body><aside><b>◼ Admin</b><nav>
<a class="on">Dashboard</a><a>Customers</a><a>Products</a><a>Orders</a><a>Settings</a></nav></aside>
<main><div class="top"><h1>Dashboard</h1><span class="who">admin@acme.com</span></div>
<table><tr><th>Customer</th><th>Plan</th><th>Status</th><th>MRR</th></tr>
<tr><td>Acme Corp</td><td>Pro</td><td><span class="pill">Active</span></td><td>$290</td></tr>
<tr><td>Globex</td><td>Team</td><td><span class="pill">Active</span></td><td>$790</td></tr>
<tr><td>Initech</td><td>Starter</td><td><span class="pill">Trial</span></td><td>$0</td></tr></table></main></body></html>`,
  },
  {
    id: "restaurant-menu",
    title: "Restaurant menu page",
    category: "Restaurant",
    price: 0,
    desc: "Warm editorial menu layout — category tabs, dish rows with prices, hours and location.",
    codeSnippet: `const menu = {
  Starters: [["Burrata & heirloom tomato", "14"], ["Charred octopus", "18"], ["Soup of the day", "9"]],
  Mains: [["Dry-aged ribeye", "38"], ["Pan-seared sea bass", "32"], ["Wild mushroom risotto", "24"]],
  Desserts: [["Basque cheesecake", "11"], ["Chocolate fondant", "12"]],
};
export function RestaurantMenu() {
  const [tab, setTab] = useState("Mains");
  return (
    <main className="bg-[#fdf8f3] text-[#2d1b0e]">
      <header className="border-b border-[#e8d5c0] px-6 py-8 text-center">
        <h1 className="font-serif text-4xl">Osteria Lume</h1>
        <p className="mt-2 text-sm tracking-[0.3em] uppercase text-[#8a6a4a]">Wood-fired · Seasonal · Est. 2019</p>
      </header>
      <nav className="flex justify-center gap-6 py-4 text-sm font-semibold">
        {Object.keys(menu).map((t) => <button key={t} onClick={() => setTab(t)} className={tab === t ? "text-[#b45309]" : "text-[#8a6a4a]"}>{t}</button>)}
      </nav>
      <MenuList items={menu[tab]} />
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:Georgia,serif;background:#fdf8f3;color:#2d1b0e}
header{text-align:center;padding:2.5rem 1rem 1.8rem;border-bottom:1px solid #e8d5c0}
h1{font-size:2.2rem;margin:0;font-weight:400;letter-spacing:.02em}
header p{font-size:.65rem;letter-spacing:.3em;text-transform:uppercase;color:#8a6a4a;margin:.6rem 0 0}
nav{display:flex;justify-content:center;gap:1.6rem;padding:1rem;font-size:.85rem;font-family:system-ui}
nav a{color:#8a6a4a;text-decoration:none;font-weight:600}nav a.on{color:#b45309}
menu{max-width:34rem;margin:auto;padding:0 1.5rem 3rem}
dish{display:flex;justify-content:space-between;align-items:baseline;padding:.7rem 0;border-bottom:1px dotted #d8c4a8;font-family:system-ui;font-size:.95rem}
dish .price{font-family:Georgia,serif;font-style:italic;color:#b45309}
footer{text-align:center;padding:1.5rem;font-size:.7rem;color:#8a6a4a;font-family:system-ui;letter-spacing:.1em}
</style></head><body><header><h1>Osteria Lume</h1><p>Wood-fired · Seasonal · Est. 2019</p></header>
<nav><a class="on">Mains</a><a>Starters</a><a>Desserts</a><a>Wine</a></nav>
<menu>
<div class="dish"><span>Dry-aged ribeye</span><span class="price">38</span></div>
<div class="dish"><span>Pan-seared sea bass</span><span class="price">32</span></div>
<div class="dish"><span>Wild mushroom risotto</span><span class="price">24</span></div>
<div class="dish"><span>Herb-crusted lamb</span><span class="price">34</span></div>
</menu><footer>12 Harbor Lane · Tue–Sun 12–22 · Reservations recommended</footer></body></html>`,
  },
  {
    id: "fine-dining-landing",
    title: "Fine dining landing",
    category: "Restaurant",
    price: 29,
    desc: "Elegant reservation-focused landing — hero image area, tasting menu preview, booking form.",
    codeSnippet: `export function FineDining() {
  return (
    <main className="bg-[#111] text-[#f5efe6]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-serif text-xl tracking-widest">MAISON NOIR</span>
        <div className="flex gap-6 text-xs tracking-[0.2em] uppercase"><a>Menu</a><a>Story</a><a className="text-amber-200">Reserve</a></div>
      </nav>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-amber-200/70">Tasting menu · 7 courses</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight">An evening written in fire and salt</h1>
          <p className="mt-4 max-w-md text-[#b8ab98]">Chef Amara Okafor's seasonal tasting menu, paired with natural wines.</p>
          <ReservationForm />
        </div>
        <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-amber-900/40 via-[#1a1410] to-[#0a0806] ring-1 ring-white/10" />
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:Georgia,serif;background:#111;color:#f5efe6}
nav{max-width:72rem;margin:auto;display:flex;justify-content:space-between;align-items:center;padding:1.5rem 1.5rem}
nav .logo{letter-spacing:.25em;font-size:1rem}
nav a{color:#b8ab98;font-size:.65rem;text-decoration:none;letter-spacing:.2em;margin-left:1.5rem}
nav a.hot{color:#e8c98a}
.cols{max-width:72rem;margin:auto;display:grid;grid-template-columns:1.1fr 1fr;gap:2.5rem;align-items:center;padding:2.5rem 1.5rem}
h1{font-size:2.6rem;margin:.5rem 0 .8rem;line-height:1.15;font-weight:400}
.tag{color:#e8c98a;font-size:.65rem;letter-spacing:.3em;text-transform:uppercase}
p.sub{color:#b8ab98;font-size:.95rem;line-height:1.6;margin:0 0 1.4rem}
form{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
form input,form select{background:#1c1712;border:1px solid #3a322a;color:#f5efe6;border-radius:.5rem;padding:.65rem .8rem;font-size:.8rem;font-family:system-ui}
form button{grid-column:1/-1;border:0;border-radius:.5rem;background:#e8c98a;color:#111;font-weight:700;padding:.7rem;font-size:.85rem}
.photo{aspect-ratio:4/3;border-radius:1rem;background:linear-gradient(135deg,#3d2b1f,#171310 60%,#0d0a08);border:1px solid rgba(255,255,255,.08)}
@media(max-width:640px){.cols{grid-template-columns:1fr}}
</style></head><body><nav><span class="logo">MAISON NOIR</span><span><a>MENU</a><a>STORY</a><a class="hot">RESERVE</a></span></nav>
<div class="cols"><div><p class="tag">Tasting menu · 7 courses</p><h1>An evening written in fire and salt</h1><p class="sub">Chef Amara Okafor's seasonal tasting menu, paired with natural wines.</p>
<form><input type="date"><select><option>2 guests</option><option>4 guests</option></select><input placeholder="Name"><input placeholder="Email"><button>Request reservation</button></form></div>
<div class="photo"></div></div></body></html>`,
  },
  {
    id: "cafe-site",
    title: "Cafe website",
    category: "Restaurant",
    price: 0,
    desc: "Cozy cafe page — menu board, opening hours, location map placeholder, socials.",
    codeSnippet: `export function CafeSite() {
  return (
    <main className="bg-[#f7f3ec] text-[#3b2f2f]">
      <header className="px-6 py-8 text-center">
        <h1 className="font-serif text-4xl">Blue Kettle Café</h1>
        <p className="mt-1 text-sm text-[#8a7460]">Specialty coffee · Homemade cake · Wi-Fi friendly</p>
      </header>
      <section className="mx-auto grid max-w-4xl gap-6 px-6 pb-12 md:grid-cols-2">
        <MenuCard title="Coffee" items={[["Flat white", "3.5"], ["Cold brew", "3.8"], ["Cortado", "3.2"]]} />
        <MenuCard title="Bakery" items={[["Banana bread", "3.0"], ["Croissant", "2.8"], ["Basque cheesecake", "4.5"]]} />
      </section>
      <InfoBar hours="Mon–Fri 7:30–17:00 · Sat–Sun 9:00–16:00" address="14 Linden Street" />
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:Georgia,serif;background:#f7f3ec;color:#3b2f2f}
header{text-align:center;padding:2.5rem 1rem 1.5rem}
h1{font-size:2rem;margin:0}
header p{font-size:.8rem;color:#8a7460;margin:.4rem 0 0;font-family:system-ui}
.grid{max-width:56rem;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;padding:0 1.5rem 2rem}
.menu{background:#fffdf9;border:1px solid #e8dfd2;border-radius:1rem;padding:1.4rem}
.menu h3{margin:0 0 1rem;font-size:.75rem;letter-spacing:.25em;text-transform:uppercase;color:#a08060;font-family:system-ui}
.item{display:flex;justify-content:space-between;padding:.5rem 0;border-bottom:1px dotted #e8dfd2;font-family:system-ui;font-size:.9rem}
.item b{font-weight:400;font-style:italic;color:#a08060}
.info{max-width:56rem;margin:auto;background:#3b2f2f;color:#f7f3ec;border-radius:1rem;padding:1.2rem 1.5rem;display:flex;justify-content:space-between;font-family:system-ui;font-size:.8rem;margin:0 1.5rem 2rem}
@media(max-width:560px){.grid{grid-template-columns:1fr}.info{flex-direction:column;gap:.4rem}}
</style></head><body><header><h1>Blue Kettle Café</h1><p>Specialty coffee · Homemade cake · Wi-Fi friendly</p></header>
<div class="grid"><div class="menu"><h3>— Coffee —</h3><div class="item"><span>Flat white</span><b>3.50</b></div><div class="item"><span>Cold brew</span><b>3.80</b></div><div class="item"><span>Cortado</span><b>3.20</b></div></div>
<div class="menu"><h3>— Bakery —</h3><div class="item"><span>Banana bread</span><b>3.00</b></div><div class="item"><span>Croissant</span><b>2.80</b></div><div class="item"><span>Basque cheesecake</span><b>4.50</b></div></div></div>
<div class="info"><span>14 Linden Street</span><span>Mon–Fri 7:30–17:00 · Sat–Sun 9:00–16:00</span></div></body></html>`,
  },
  {
    id: "fashion-storefront",
    title: "Fashion storefront",
    category: "Commerce",
    price: 0,
    desc: "Editorial fashion grid — large imagery tiles, hover reveal, minimal chrome.",
    codeSnippet: `const products = [
  { name: "Linen overshirt", price: "£89", tag: "New" },
  { name: "Wide-leg trouser", price: "£120", tag: "Best seller" },
  { name: "Merino crewneck", price: "£95", tag: null },
  { name: "Pleated midi skirt", price: "£110", tag: "New" },
];
export function FashionStore() {
  return (
    <main className="bg-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-lg font-light tracking-[0.3em]">ATELIER NOIR</span>
        <nav className="flex gap-6 text-xs tracking-widest"><a>Shop</a><a>Lookbook</a><a>About</a><a>Bag (0)</a></nav>
      </header>
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-10 text-center">
        <h1 className="text-3xl font-light tracking-wide">Autumn essentials</h1>
      </section>
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-1 pb-16 lg:grid-cols-4">
        {products.map((p) => <ProductTile key={p.name} {...p} />)}
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
header{max-width:72rem;margin:auto;display:flex;justify-content:space-between;align-items:center;padding:1.2rem 1.5rem}
header .logo{font-size:.95rem;letter-spacing:.3em;font-weight:300}
header nav a{font-size:.65rem;letter-spacing:.15em;color:#52525b;text-decoration:none;margin-left:1.4rem}
.hero{text-align:center;padding:1.5rem 1rem 2rem}h1{font-size:1.6rem;font-weight:300;letter-spacing:.05em;margin:0}
.grid{max-width:72rem;margin:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:0 1rem 3rem}
.tile{position:relative;aspect-ratio:3/4;background:linear-gradient(160deg,#d6d3d1,#a8a29e);overflow:hidden}
.tile:nth-child(2){background:linear-gradient(160deg,#292524,#78716c)}
.tile:nth-child(3){background:linear-gradient(160deg,#e7e5e4,#a8a29e)}
.tile:nth-child(4){background:linear-gradient(160deg,#1c1917,#44403c)}
.tile .info{position:absolute;inset:auto 0 0;padding:.7rem;background:linear-gradient(transparent,rgba(0,0,0,.65));color:#fff}
.tile .name{font-size:.7rem}.tile .price{font-size:.65rem;color:#d6d3d1}
.tile .tag{position:absolute;top:.6rem;left:.6rem;background:#fff;color:#18181b;font-size:.55rem;font-weight:700;padding:.2rem .5rem;border-radius:999px}
@media(max-width:640px){.grid{grid-template-columns:repeat(2,1fr)}}
</style></head><body><header><span class="logo">ATELIER NOIR</span><nav><a>SHOP</a><a>LOOKBOOK</a><a>ABOUT</a><a>BAG (0)</a></nav></header>
<div class="hero"><h1>Autumn essentials</h1></div>
<div class="grid"><div class="tile"><span class="tag">NEW</span><div class="info"><div class="name">Linen overshirt</div><div class="price">£89</div></div></div><div class="tile"><div class="info"><div class="name">Wide-leg trouser</div><div class="price">£120</div></div></div><div class="tile"><span class="tag">NEW</span><div class="info"><div class="name">Pleated midi skirt</div><div class="price">£110</div></div></div><div class="tile"><div class="info"><div class="name">Merino crewneck</div><div class="price">£95</div></div></div></div></body></html>`,
  },
  {
    id: "digital-products-shop",
    title: "Digital products shop",
    category: "Commerce",
    price: 19,
    desc: "Sell templates, presets and downloads — product cards with preview thumbs and instant checkout.",
    codeSnippet: `const products = [
  { title: "SaaS Landing Kit", price: "$49", type: "Figma + React" },
  { title: "Notion Life OS", price: "$19", type: "Template" },
  { title: "Icon Pack Vol.3", price: "$29", type: "SVG · 400 icons" },
];
export function DigitalShop() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-lg font-bold">MakerMarket</span>
        <nav className="flex gap-5 text-sm text-zinc-400"><a>Products</a><a>Bundles</a><a>Freebies</a></nav>
      </header>
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h1 className="text-4xl font-black tracking-tight">Tools that ship your work faster</h1>
        <p className="mt-2 text-zinc-400">One-time purchase. Lifetime updates. Yours forever.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{products.map((p) => <ProductCard key={p.title} {...p} />)}</div>
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#09090b;color:#fff}
header{max-width:64rem;margin:auto;display:flex;justify-content:space-between;align-items:center;padding:1.2rem 1.5rem}
header b{font-size:1.05rem}header nav a{color:#a1a1aa;font-size:.8rem;text-decoration:none;margin-left:1.2rem}
main{max-width:64rem;margin:auto;padding:1.5rem}
h1{font-size:2rem;margin:0;letter-spacing:-.02em}p.sub{color:#a1a1aa;font-size:.9rem;margin:.4rem 0 0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-top:2rem}
.card{background:#131316;border:1px solid #27272a;border-radius:1rem;overflow:hidden}
.thumb{height:5.5rem;background:linear-gradient(135deg,#6366f1,#a855f7)}
.card:nth-child(2) .thumb{background:linear-gradient(135deg,#f59e0b,#ef4444)}
.card:nth-child(3) .thumb{background:linear-gradient(135deg,#10b981,#06b6d4)}
.body{padding:1rem}.body h3{margin:0;font-size:.9rem}.body .type{font-size:.7rem;color:#a1a1aa;margin:.2rem 0 .8rem}
.buy{display:flex;justify-content:space-between;align-items:center}.price{font-weight:800}.price span{font-size:.7rem;font-weight:400;color:#a1a1aa}
.buy button{border:0;border-radius:.6rem;background:#fff;color:#09090b;font-weight:700;font-size:.75rem;padding:.5rem .9rem}
@media(max-width:640px){.grid{grid-template-columns:1fr}}
</style></head><body><header><b>MakerMarket</b><nav><a>Products</a><a>Bundles</a><a>Freebies</a></nav></header><main>
<h1>Tools that ship your work faster</h1><p class="sub">One-time purchase. Lifetime updates. Yours forever.</p>
<div class="grid"><div class="card"><div class="thumb"></div><div class="body"><h3>SaaS Landing Kit</h3><div class="type">Figma + React</div><div class="buy"><span class="price">$49</span><button>Buy</button></div></div></div>
<div class="card"><div class="thumb"></div><div class="body"><h3>Notion Life OS</h3><div class="type">Template</div><div class="buy"><span class="price">$19</span><button>Buy</button></div></div></div>
<div class="card"><div class="thumb"></div><div class="body"><h3>Icon Pack Vol.3</h3><div class="type">SVG · 400 icons</div><div class="buy"><span class="price">$29</span><button>Buy</button></div></div></div></div></main></body></html>`,
  },
  {
    id: "booking-page",
    title: "Booking page",
    category: "Booking",
    price: 0,
    desc: "Service booking widget — pick a service, date and time slot, confirm. Ready to wire to any backend.",
    codeSnippet: `const services = [
  { name: "Consultation", dur: "30 min", price: "$80" },
  { name: "Deep dive session", dur: "90 min", price: "$200" },
  { name: "Strategy retainer", dur: "Monthly", price: "$900" },
];
export function BookingPage() {
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Book a session</h1>
      <p className="mt-1 text-zinc-500">Pick a service, then choose a time that works.</p>
      <Step title="1 · Service">
        {services.map((s) => <OptionCard key={s.name} active={service === s} onClick={() => setService(s)} {...s} />)}
      </Step>
      <Step title="2 · Date & time">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl border px-4 py-3" />
        <div className="mt-3 flex flex-wrap gap-2">{slots.map((t) => <button key={t} onClick={() => setSlot(t)} className={cn("rounded-lg border px-4 py-2 text-sm", slot === t && "border-indigo-500 bg-indigo-50 font-semibold")}>{t}</button>)}</div>
      </Step>
      <button disabled={!date || !slot} className="mt-8 w-full rounded-xl bg-indigo-600 py-4 font-bold text-white disabled:opacity-40">
        Confirm booking — {service.price}
      </button>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
main{max-width:44rem;margin:auto;padding:3rem 1.5rem}
h1{font-size:1.6rem;margin:0}.sub{color:#71717a;font-size:.9rem;margin:.3rem 0 0}
h2{font-size:.75rem;text-transform:uppercase;letter-spacing:.12em;color:#71717a;margin:2rem 0 .8rem}
.svc{display:flex;justify-content:space-between;align-items:center;border:1px solid #e4e4e7;border-radius:.8rem;padding:.9rem 1.1rem;margin-bottom:.6rem}
.svc.on{border-color:#6366f1;background:#eef2ff}.svc b{font-size:.9rem;display:block}.svc span{font-size:.75rem;color:#71717a}
.svc .price{font-weight:800;color:#4f46e5}
input[type=date]{border:1px solid #d4d4d8;border-radius:.7rem;padding:.7rem .9rem;font-size:.85rem}
.slots{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.8rem}
.slots button{border:1px solid #d4d4d8;background:#fff;border-radius:.6rem;padding:.5rem .9rem;font-size:.8rem}
.slots button.on{border-color:#6366f1;background:#eef2ff;font-weight:700}
.confirm{width:100%;border:0;border-radius:.8rem;background:#4f46e5;color:#fff;font-weight:800;padding:1rem;margin-top:2rem;opacity:.45}
</style></head><body><main><h1>Book a session</h1><p class="sub">Pick a service, then choose a time that works.</p>
<h2>1 · Service</h2>
<div class="svc on"><div><b>Consultation</b><span>30 min</span></div><span class="price">$80</span></div>
<div class="svc"><div><b>Deep dive session</b><span>90 min</span></div><span class="price">$200</span></div>
<div class="svc"><div><b>Strategy retainer</b><span>Monthly</span></div><span class="price">$900</span></div>
<h2>2 · Date &amp; time</h2><input type="date">
<div class="slots"><button class="on">09:00</button><button>10:30</button><button>13:00</button><button>15:30</button><button>17:00</button></div>
<button class="confirm">Confirm booking — $80</button></main></body></html>`,
  },
  {
    id: "hotel-booking",
    title: "Hotel booking page",
    category: "Booking",
    price: 39,
    desc: "Room cards with photos, amenities, nightly rates and a sticky booking widget.",
    codeSnippet: `const rooms = [
  { name: "Deluxe King", price: 189, size: "32 m²", perks: ["Sea view", "Balcony", "Rain shower"] },
  { name: "Twin Studio", price: 149, size: "24 m²", perks: ["City view", "Workspace"] },
  { name: "Suite", price: 320, size: "58 m²", perks: ["Private terrace", "Butler service", "Soaking tub"] },
];
export function HotelBooking() {
  return (
    <main className="bg-[#faf7f2]">
      <header className="bg-[#1f2937] px-6 py-8 text-center text-white">
        <h1 className="font-serif text-3xl">The Meridian House</h1>
        <p className="mt-1 text-sm text-slate-400">Boutique hotel · Lisbon · Est. 2016</p>
      </header>
      <BookingWidget />
      <section className="mx-auto max-w-5xl space-y-6 px-6 py-10">
        {rooms.map((r) => <RoomCard key={r.name} {...r} />)}
      </section>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#faf7f2;color:#292524}
header{text-align:center;background:#1f2937;color:#fff;padding:2rem 1rem}
h1{font-family:Georgia,serif;font-weight:400;font-size:1.8rem;margin:0}
header p{font-size:.75rem;color:#94a3b8;margin:.4rem 0 0}
.widget{max-width:64rem;margin:-2.5rem auto 0;background:#fff;border-radius:1rem;box-shadow:0 10px 30px rgba(0,0,0,.12);padding:1rem;display:flex;gap:.6rem;position:relative;z-index:2;flex-wrap:wrap}
.widget input,.widget select{flex:1;min-width:7rem;border:1px solid #e7e5e4;border-radius:.6rem;padding:.6rem .8rem;font-size:.8rem;background:#fff}
.widget button{border:0;border-radius:.6rem;background:#b45309;color:#fff;font-weight:700;padding:.6rem 1.2rem;font-size:.85rem}
.rooms{max-width:64rem;margin:auto;padding:1rem 1.5rem 3rem}
.room{display:grid;grid-template-columns:8rem 1fr auto;gap:1rem;background:#fff;border-radius:1rem;padding:1rem;margin-bottom:1rem;align-items:center}
.photo{height:6rem;border-radius:.8rem;background:linear-gradient(135deg,#d6c9b8,#8a7a63)}
.room h3{margin:0;font-size:.95rem}.room .size{font-size:.72rem;color:#78716c}
.perks{display:flex;gap:.8rem;margin-top:.5rem;font-size:.7rem;color:#57534e;flex-wrap:wrap}
.perks span:before{content:"· ";color:#d6a55c}
.price{text-align:right}.price b{font-size:1.2rem}.price span{display:block;font-size:.7rem;color:#78716c}
.room button{margin-top:.5rem;border:0;background:#292524;color:#fff;border-radius:.6rem;padding:.45rem .9rem;font-size:.75rem;font-weight:600}
@media(max-width:640px){.room{grid-template-columns:1fr}.photo{height:7rem}}
</style></head><body><header><h1>The Meridian House</h1><p>Boutique hotel · Lisbon · Est. 2016</p></header>
<div class="widget"><input type="date" value="2026-03-14"><select><option>2 adults</option></select><select><option>1 night</option><option>3 nights</option></select><button>Check availability</button></div>
<div class="rooms">
<div class="room"><div class="photo"></div><div><h3>Deluxe King</h3><div class="size">32 m² · Sea view</div><div class="perks"><span>Balcony</span><span>Rain shower</span></div></div><div class="price"><b>€189</b><span>per night</span><button>Reserve</button></div></div>
<div class="room"><div class="photo" style="background:linear-gradient(135deg,#b8c4ce,#5b7183)"></div><div><h3>Twin Studio</h3><div class="size">24 m² · City view</div><div class="perks"><span>Workspace</span></div></div><div class="price"><b>€149</b><span>per night</span><button>Reserve</button></div></div>
<div class="room"><div class="photo" style="background:linear-gradient(135deg,#c9a86a,#6b4f2a)"></div><div><h3>Signature Suite</h3><div class="size">58 m² · Terrace</div><div class="perks"><span>Private terrace</span><span>Butler service</span><span>Soaking tub</span></div></div><div class="price"><b>€320</b><span>per night</span><button>Reserve</button></div></div>
</div></body></html>`,
  },
  {
    id: "appointment-booking",
    title: "Appointment scheduler",
    category: "Booking",
    price: 0,
    desc: "Week-view calendar picker with service duration — embed into any service business site.",
    codeSnippet: `export function Scheduler() {
  const [week, setWeek] = useState(0);
  const days = buildWeek(week);
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">Pick a time</h2>
        <div className="flex gap-2"><button onClick={() => setWeek(week - 1)}>←</button><button onClick={() => setWeek(week + 1)}>→</button></div>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((d) => (
          <button key={d.iso} className={cn("rounded-xl border p-3 text-center", d.iso === selected && "border-indigo-500 bg-indigo-50")}>
            <div className="text-xs uppercase text-zinc-500">{d.dow}</div>
            <div className="text-lg font-bold">{d.day}</div>
            <div className="mt-1 space-y-1">{d.slots.map((t) => <div key={t} className="rounded bg-zinc-100 px-1 py-0.5 text-[10px]">{t}</div>)}</div>
          </button>
        ))}
      </div>
    </div>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
main{max-width:52rem;margin:auto;padding:2.5rem 1.5rem}
.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem}
h2{font-size:1.2rem;margin:0}.nav button{border:1px solid #d4d4d8;background:#fff;border-radius:.5rem;width:2rem;height:2rem;margin-left:.4rem}
.week{display:grid;grid-template-columns:repeat(7,1fr);gap:.5rem}
.day{border:1px solid #e4e4e7;border-radius:.8rem;padding:.7rem .3rem;text-align:center}
.day.sel{border-color:#6366f1;background:#eef2ff}
.dow{font-size:.6rem;text-transform:uppercase;color:#a1a1aa;letter-spacing:.08em}
.num{font-size:1.1rem;font-weight:800;margin:.3rem 0}
.slots{margin-top:.6rem;display:flex;flex-direction:column;gap:.3rem}
.slots i{background:#f4f4f5;border-radius:.35rem;font-size:.6rem;padding:.2rem 0;font-style:normal;color:#52525b}
.day.sel .slots i{background:#e0e7ff;color:#4338ca}
@media(max-width:640px){.week{grid-template-columns:repeat(4,1fr)}}
</style></head><body><main><div class="head"><h2>Pick a time</h2><div class="nav"><button>←</button><button>→</button></div></div>
<div class="week">
<div class="day"><div class="dow">Mon</div><div class="num">9</div><div class="slots"><i>09:00</i><i>11:00</i><i>14:00</i></div></div>
<div class="day sel"><div class="dow">Tue</div><div class="num">10</div><div class="slots"><i>09:30</i><i>13:00</i><i>16:30</i></div></div>
<div class="day"><div class="dow">Wed</div><div class="num">11</div><div class="slots"><i>10:00</i><i>15:00</i></div></div>
<div class="day"><div class="dow">Thu</div><div class="num">12</div><div class="slots"><i>09:00</i><i>12:30</i><i>17:00</i></div></div>
<div class="day"><div class="dow">Fri</div><div class="num">13</div><div class="slots"><i>11:00</i><i>14:30</i></div></div>
<div class="day"><div class="dow">Sat</div><div class="num">14</div><div class="slots"><i>10:30</i></div></div>
<div class="day"><div class="dow">Sun</div><div class="num">15</div><div class="slots"><i>—</i></div></div>
</div></main></body></html>`,
  },
  {
    id: "magazine-blog",
    title: "Magazine blog layout",
    category: "Blog",
    price: 0,
    desc: "Editorial magazine grid — featured story, secondary rail, category chips, newsletter box.",
    codeSnippet: `export function MagazineBlog({ posts }: { posts: Post[] }) {
  const [featured, ...rest] = posts;
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="flex items-end justify-between border-b pb-6">
        <h1 className="font-serif text-4xl">The Dispatch</h1>
        <span className="text-sm text-zinc-500">Issue № 42</span>
      </header>
      <nav className="flex gap-5 overflow-x-auto py-4 text-sm font-semibold whitespace-nowrap">
        {["All", "Engineering", "Design", "AI", "Marketing"].map((c) => <a key={c} href="#">{c}</a>)}
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <FeaturedCard post={featured} />
        <div className="space-y-6">{rest.slice(0, 4).map((p) => <CompactCard key={p.slug} post={p} />)}</div>
      </div>
      <NewsletterBox />
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b}
main{max-width:72rem;margin:auto;padding:2.5rem 1.5rem}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #18181b;padding-bottom:1.2rem}
h1{font-family:Georgia,serif;font-size:2.4rem;margin:0;font-weight:400}
header span{font-size:.8rem;color:#a1a1aa}
nav{display:flex;gap:1.4rem;padding:1rem 0;border-bottom:1px solid #e4e4e7;overflow:hidden}
nav a{font-size:.8rem;font-weight:700;text-decoration:none;color:#52525b;white-space:nowrap}
nav a:first-child{color:#18181b}
.cols{display:grid;grid-template-columns:1.4fr 1fr;gap:2rem;margin-top:1.8rem}
.featured .img{height:13rem;border-radius:1rem;background:linear-gradient(135deg,#1e3a8a,#7c3aed)}
.featured h2{font-family:Georgia,serif;font-size:1.6rem;margin:.8rem 0 .3rem;font-weight:400}
.featured p{color:#52525b;font-size:.85rem;margin:0}
.rail .item{display:flex;gap:.8rem;padding:.8rem 0;border-bottom:1px solid #f4f4f5}
.rail .thumb{width:4.5rem;height:4.5rem;border-radius:.6rem;background:#e4e4e7;flex-shrink:0}
.rail .item:nth-child(2) .thumb{background:linear-gradient(135deg,#f59e0b,#ef4444)}
.rail .item:nth-child(3) .thumb{background:linear-gradient(135deg,#10b981,#06b6d4)}
.rail h3{font-size:.85rem;margin:0 0 .2rem}.rail p{font-size:.72rem;color:#a1a1aa;margin:0}
.news{margin-top:2.5rem;background:#f4f4f5;border-radius:1rem;padding:1.5rem;text-align:center}
.news h3{margin:0 0 .3rem;font-size:1rem}.news p{font-size:.8rem;color:#71717a;margin:0 0 1rem}
.news form{display:flex;gap:.5rem;max-width:26rem;margin:auto}
.news input{flex:1;border:1px solid #d4d4d8;border-radius:.6rem;padding:.6rem .8rem;font-size:.85rem}
.news button{border:0;border-radius:.6rem;background:#18181b;color:#fff;padding:.6rem 1.2rem;font-weight:700;font-size:.85rem}
@media(max-width:700px){.cols{grid-template-columns:1fr}}
</style></head><body><main><header><h1>The Dispatch</h1><span>Issue № 42 — March 2026</span></header>
<nav><a>All</a><a>Engineering</a><a>Design</a><a>AI</a><a>Marketing</a></nav>
<div class="cols"><div class="featured"><div class="img"></div><h2>Why every product team needs a design engineer now</h2><p>The hybrid role is rewriting how software gets shipped — and who gets hired.</p></div>
<div class="rail"><div class="item"><div class="thumb"></div><div><h3>Postgres is eating the backend</h3><p>6 min read</p></div></div><div class="item"><div class="thumb"></div><div><h3>Rethinking onboarding flows</h3><p>8 min read</p></div></div><div class="item"><div class="thumb"></div><div><h3>LLMs for small teams</h3><p>5 min read</p></div></div></div></div>
<div class="news"><h3>Get the weekly dispatch</h3><p>One email. Five stories. Every Sunday.</p><form><input placeholder="Email address"><button>Subscribe</button></form></div></main></body></html>`,
  },
  {
    id: "docs-site",
    title: "Documentation site",
    category: "Blog",
    price: 29,
    desc: "Docs layout — sticky sidebar nav, article column, right-side TOC, search bar.",
    codeSnippet: `export function DocsLayout() {
  return (
    <div className="flex min-h-screen bg-white">
      <DocsSidebar />
      <article className="prose mx-auto max-w-2xl flex-1 px-8 py-12">
        <h1>Getting started</h1>
        <p>Welcome to the platform. This guide walks you from zero to your first deploy.</p>
        <h2>Installation</h2>
        <CodeBlock>npm create my-app</CodeBlock>
        <h2>Next steps</h2>
        <ul><li>Connect your repository</li><li>Configure environment variables</li><li>Ship your first release</li></ul>
      </article>
      <TableOfContents />
    </div>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#fff;color:#18181b;display:flex;min-height:100vh}
.side{width:11rem;border-right:1px solid #f4f4f5;padding:1.2rem 1rem;flex-shrink:0}
.side .logo{font-weight:800;font-size:.9rem;margin-bottom:1.2rem}
.side .sec{font-size:.65rem;text-transform:uppercase;letter-spacing:.1em;color:#a1a1aa;margin:1rem 0 .4rem}
.side a{display:block;font-size:.78rem;color:#52525b;text-decoration:none;padding:.3rem .4rem;border-radius:.4rem}
.side a.on{background:#eef2ff;color:#4f46e5;font-weight:600}
article{flex:1;max-width:40rem;padding:2.5rem 2rem}
article h1{font-size:1.8rem;margin:0 0 .6rem}
article p{color:#52525b;font-size:.9rem;line-height:1.7}
article h2{font-size:1.15rem;margin:2rem 0 .5rem}
code{display:block;background:#f4f4f5;border-radius:.6rem;padding:.8rem 1rem;font-size:.8rem;margin:.8rem 0;font-family:ui-monospace,monospace}
article ul{padding-left:1.2rem;color:#52525b;font-size:.88rem}
.toc{width:10rem;padding:2rem 1rem;flex-shrink:0}
.toc .t{font-size:.65rem;text-transform:uppercase;letter-spacing:.1em;color:#a1a1aa;margin-bottom:.6rem}
.toc a{display:block;font-size:.72rem;color:#71717a;text-decoration:none;padding:.25rem 0}
@media(max-width:800px){.toc{display:none}.side{display:none}}
</style></head><body><div class="side"><div class="logo">◼ Docs</div>
<div class="sec">Getting started</div><a class="on">Installation</a><a>Configuration</a><a>Deploying</a>
<div class="sec">Guides</div><a>Auth setup</a><a>Webhooks</a><a>API reference</a></div>
<article><h1>Getting started</h1><p>Welcome to the platform. This guide walks you from zero to your first deploy in under ten minutes.</p>
<h2>Installation</h2><p>Use the create command to scaffold a new project:</p><code>npm create my-app</code>
<h2>Next steps</h2><ul><li>Connect your repository</li><li>Configure environment variables</li><li>Ship your first release</li></ul></article>
<div class="toc"><div class="t">On this page</div><a>Installation</a><a>Next steps</a><a>Configuration</a><a>Deploying</a></div></body></html>`,
  },
  {
    id: "newsletter-landing",
    title: "Newsletter landing",
    category: "Landing",
    price: 0,
    desc: "Single-focus email capture — masthead, recent issue preview, benefit list, subscribe form.",
    codeSnippet: `export function NewsletterLanding() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-rose-600">Issue № 128 · Every Tuesday</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight">The Slow Web</h1>
      <p className="mx-auto mt-4 max-w-md text-zinc-600">A weekly letter on building calm, useful software — no growth hacks, no fluff.</p>
      <IssuePreview />
      <form className="mx-auto mt-8 flex max-w-md gap-2" onSubmit={subscribe}>
        <input required type="email" placeholder="you@email.com" className="flex-1 rounded-xl border px-4 py-3" />
        <button className="rounded-xl bg-rose-600 px-6 py-3 font-bold text-white">Subscribe</button>
      </form>
      <p className="mt-3 text-xs text-zinc-400">Join 24,000 readers. Unsubscribe anytime.</p>
    </main>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:Georgia,serif;background:#fff;color:#18181b}
main{max-width:40rem;margin:auto;padding:4rem 1.5rem;text-align:center}
.tag{color:#e11d48;font-size:.7rem;letter-spacing:.25em;text-transform:uppercase;font-family:system-ui;font-weight:700}
h1{font-size:3.4rem;margin:.8rem 0 .5rem;font-weight:400;letter-spacing:-.01em}
p.sub{color:#52525b;font-family:system-ui;font-size:.95rem;margin:0 auto 2rem;max-width:26rem}
.issue{background:#fafafa;border:1px solid #e4e4e7;border-radius:1rem;padding:1.5rem;text-align:left;font-family:system-ui}
.issue h3{margin:0 0 .4rem;font-size:.95rem}.issue p{margin:0;font-size:.8rem;color:#71717a;line-height:1.5}
.issue .meta{font-size:.7rem;color:#a1a1aa;margin-top:.8rem}
form{margin-top:2rem;display:flex;gap:.6rem;max-width:28rem;margin-left:auto;margin-right:auto}
input{flex:1;border:1px solid #d4d4d8;border-radius:.8rem;padding:.8rem 1rem;font-size:.9rem;font-family:system-ui}
button{border:0;border-radius:.8rem;background:#e11d48;color:#fff;padding:.8rem 1.4rem;font-weight:700;font-size:.9rem}
.count{margin-top:1rem;font-size:.75rem;color:#a1a1aa;font-family:system-ui}
@media(max-width:480px){h1{font-size:2.4rem}form{flex-direction:column}}
</style></head><body><main><p class="tag">Issue № 128 · Every Tuesday</p><h1>The Slow Web</h1>
<p class="sub">A weekly letter on building calm, useful software — no growth hacks, no fluff.</p>
<div class="issue"><h3>This week: The case for boring technology</h3><p>Why the best teams choose proven stacks, write fewer abstractions, and ship boring software on purpose…</p><div class="meta">6 min read · 4,210 opens</div></div>
<form><input type="email" placeholder="you@email.com"><button>Subscribe</button></form>
<p class="count">Join 24,000 readers. Unsubscribe anytime.</p></main></body></html>`,
  },
  {
    id: "webinar-ops-dashboard",
    title: "Webinar analytics dashboard",
    category: "Dashboard",
    price: 0,
    desc: "Registrations, attendance rate, poll results and Q&A feed — for event hosts.",
    codeSnippet: `export function WebinarDashboard() {
  return (
    <div className="min-h-screen bg-zinc-950 p-6 text-white">
      <header className="mb-6 flex items-center justify-between">
        <div><h1 className="text-xl font-bold">Growth Masterclass — Live</h1><p className="text-sm text-zinc-500">312 watching now</p></div>
        <LiveBadge />
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Registered" value="1,204" />
        <Stat label="Attended" value="847" note="70%" />
        <Stat label="Avg. watch time" value="38 min" />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <PollResults />
        <QaFeed />
      </div>
    </div>
  );
}`,
    previewHtml: `<!DOCTYPE html><html><head><style>
body{margin:0;font-family:system-ui;background:#09090b;color:#fff}
.wrap{padding:1.2rem}
.head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:1rem}
h1{font-size:1rem;margin:0}.sub{font-size:.7rem;color:#a1a1aa;margin-top:.2rem}
.live{background:#dc2626;color:#fff;font-size:.6rem;font-weight:800;padding:.25rem .6rem;border-radius:999px;letter-spacing:.1em}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:.7rem}
.stat{background:#131316;border:1px solid #27272a;border-radius:.8rem;padding:.9rem}
.stat .l{font-size:.62rem;color:#a1a1aa;text-transform:uppercase;letter-spacing:.08em}.stat .v{font-size:1.5rem;font-weight:800;margin:.2rem 0}.stat .n{font-size:.65rem;color:#4ade80}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;margin-top:.8rem}
.panel{background:#131316;border:1px solid #27272a;border-radius:.8rem;padding:1rem}
.panel h3{margin:0 0 .8rem;font-size:.75rem}
.bar{display:flex;align-items:center;gap:.6rem;margin:.5rem 0;font-size:.72rem}
.bar .lbl{width:7rem;color:#a1a1aa;flex-shrink:0}.bar .track{flex:1;height:.5rem;background:#27272a;border-radius:999px;overflow:hidden}.bar .fill{height:100%;background:#6366f1;border-radius:999px}
.qa{font-size:.72rem;color:#a1a1aa;padding:.45rem 0;border-bottom:1px solid #1f1f23}
.qa b{color:#fff;font-weight:600}
@media(max-width:640px){.stats{grid-template-columns:1fr}.grid{grid-template-columns:1fr}}
</style></head><body><div class="wrap"><div class="head"><div><h1>Growth Masterclass — Live</h1><div class="sub">312 watching now</div></div><span class="live">● LIVE</span></div>
<div class="stats"><div class="stat"><div class="l">Registered</div><div class="v">1,204</div></div><div class="stat"><div class="l">Attended</div><div class="v">847</div><div class="n">70% show rate</div></div><div class="stat"><div class="l">Avg. watch</div><div class="v">38m</div></div></div>
<div class="grid"><div class="panel"><h3>Poll: biggest growth blocker?</h3>
<div class="bar"><span class="lbl">Lead quality</span><div class="track"><div class="fill" style="width:64%"></div></div><b>64%</b></div>
<div class="bar"><span class="lbl">Budget</span><div class="track"><div class="fill" style="width:22%"></div></div><b>22%</b></div>
<div class="bar"><span class="lbl">Time</span><div class="track"><div class="fill" style="width:14%"></div></div><b>14%</b></div></div>
<div class="panel"><h3>Q&amp;A</h3><div class="qa"><b>Priya:</b> How do you price tier-2 markets?</div><div class="qa"><b>Tom:</b> Does this work for B2C apps?</div><div class="qa"><b>Mei:</b> Best CRM for <10 person teams?</div></div></div></div></body></html>`,
  },
];

const categories: Category[] = [
  "All",
  "MVP",
  "Landing",
  "Portfolio",
  "Business",
  "Product",
  "App",
  "Dashboard",
  "Commerce",
  "Restaurant",
  "Booking",
  "Blog",
];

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
            {templates.length} production-ready designs across MVP, landing, portfolio, product, app, dashboard, commerce, restaurant and booking — live iframe preview, one-click copy, and a drag-and-drop page builder.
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
        <p className="mb-4 text-sm text-slate-500 dark:text-gray-500">
          {filtered.length} of {templates.length} templates
        </p>
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500 dark:border-gray-700 dark:text-gray-400">
            No templates match — try raising the max price or clearing the search.
          </div>
        )}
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
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                  {t.category}
                </p>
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
