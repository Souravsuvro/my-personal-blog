import React, { useEffect, useState } from "react";
import SEO from "../components/SEO";
import { SITE_URL } from "../data/siteLinks";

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

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

/* ---------- UTM builder ---------- */

const UtmBuilder: React.FC = () => {
  const [url, setUrl] = useState("https://example.com/page");
  const [source, setSource] = useState("newsletter");
  const [medium, setMedium] = useState("email");
  const [campaign, setCampaign] = useState("spring-launch");
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("");

  const result = (() => {
    try {
      const u = new URL(url);
      if (source) u.searchParams.set("utm_source", source);
      if (medium) u.searchParams.set("utm_medium", medium);
      if (campaign) u.searchParams.set("utm_campaign", campaign);
      if (term) u.searchParams.set("utm_term", term);
      if (content) u.searchParams.set("utm_content", content);
      return u.toString();
    } catch {
      return "";
    }
  })();

  return (
    <Card title="UTM link builder" hint="Track every campaign link in Google Analytics / your analytics of choice.">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="md:col-span-2"><Field label="Destination URL"><input className={inputCls} value={url} onChange={(e) => setUrl(e.target.value)} /></Field></div>
        <Field label="utm_source"><input className={inputCls} value={source} onChange={(e) => setSource(e.target.value)} placeholder="newsletter, twitter…" /></Field>
        <Field label="utm_medium"><input className={inputCls} value={medium} onChange={(e) => setMedium(e.target.value)} placeholder="email, social, cpc…" /></Field>
        <Field label="utm_campaign"><input className={inputCls} value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="spring-launch" /></Field>
        <Field label="utm_term (optional)"><input className={inputCls} value={term} onChange={(e) => setTerm(e.target.value)} /></Field>
        <Field label="utm_content (optional)"><input className={inputCls} value={content} onChange={(e) => setContent(e.target.value)} /></Field>
      </div>
      {result && (
        <div className="mt-4 flex items-start gap-3 rounded-lg bg-slate-900 p-3 dark:bg-black">
          <code className="flex-1 break-all text-xs text-emerald-300">{result}</code>
          <CopyBtn text={result} />
        </div>
      )}
    </Card>
  );
};

/* ---------- Bio generator ---------- */

const BioGenerator: React.FC = () => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [niche, setNiche] = useState("");
  const [tone, setTone] = useState("professional");
  const [link, setLink] = useState("");

  const bio = (() => {
    if (!name && !role) return "";
    const n = name || "[Your name]";
    const r = role || "[your role]";
    const nicheTxt = niche ? ` specializing in ${niche}` : "";
    if (tone === "playful") {
      return `${n} — ${r}${nicheTxt}. Building useful things, sharing what works, and occasionally posting hot takes. ${link ? `Find me at ${link}` : ""}`.trim();
    }
    if (tone === "minimal") {
      return `${n} | ${r}${nicheTxt}.${link ? ` ${link}` : ""}`.trim();
    }
    return `${n} is a ${r}${nicheTxt}. Focused on delivering practical results and sharing actionable insights. ${link ? `Connect at ${link}` : ""}`.trim();
  })();

  return (
    <Card title="AI bio generator" hint="Paste-ready social/profile bios in three tones — template-based, instant and private.">
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="Name"><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Sourav Suvra" /></Field>
        <Field label="Role"><input className={inputCls} value={role} onChange={(e) => setRole(e.target.value)} placeholder="Full-stack developer" /></Field>
        <Field label="Niche (optional)"><input className={inputCls} value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="AI-powered web apps" /></Field>
        <Field label="Link (optional)"><input className={inputCls} value={link} onChange={(e) => setLink(e.target.value)} placeholder="yoursite.com" /></Field>
        <Field label="Tone">
          <select className={inputCls} value={tone} onChange={(e) => setTone(e.target.value)}>
            <option value="professional">Professional</option>
            <option value="minimal">Minimal</option>
            <option value="playful">Playful</option>
          </select>
        </Field>
      </div>
      {bio && (
        <div className="mt-4 flex items-start gap-3 rounded-lg bg-slate-900 p-3 dark:bg-black">
          <p className="flex-1 text-sm text-slate-100">{bio}</p>
          <CopyBtn text={bio} />
        </div>
      )}
    </Card>
  );
};

/* ---------- Cold email generator ---------- */

const ColdEmail: React.FC = () => {
  const [sender, setSender] = useState("");
  const [prospect, setProspect] = useState("");
  const [offer, setOffer] = useState("");
  const [proof, setProof] = useState("");

  const email = (() => {
    if (!prospect && !offer) return "";
    const to = prospect || "[prospect name/company]";
    const from = sender || "[your name]";
    const o = offer || "[your offer — be specific]";
    const p = proof ? ` For context: ${proof}.` : "";
    return `Subject: Quick idea for ${to.split(" ")[0]}

Hi ${to},

I came across ${to} and noticed a gap I think I can help with: ${o}.${p}

Would a 15-minute call next week be worth it? If not, a quick "no" is totally fine.

Best,
${from}`;
  })();

  return (
    <Card title="Cold outreach email generator" hint="Short, human templates that don't scream spam. Fill the blanks, copy, personalize the first line.">
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="Your name"><input className={inputCls} value={sender} onChange={(e) => setSender(e.target.value)} placeholder="Sourav" /></Field>
        <Field label="Prospect / company"><input className={inputCls} value={prospect} onChange={(e) => setProspect(e.target.value)} placeholder="Acme Corp" /></Field>
        <div className="md:col-span-2"><Field label="Your specific offer"><input className={inputCls} value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="a landing page that lifts trial signups 20%" /></Field></div>
        <div className="md:col-span-2"><Field label="Proof point (optional)"><input className={inputCls} value={proof} onChange={(e) => setProof(e.target.value)} placeholder="I did this for 3 similar SaaS products" /></Field></div>
      </div>
      {email && (
        <div className="mt-4 flex items-start gap-3 rounded-lg bg-slate-900 p-3 dark:bg-black">
          <pre className="flex-1 overflow-x-auto whitespace-pre-wrap text-xs text-slate-100">{email}</pre>
          <CopyBtn text={email} />
        </div>
      )}
    </Card>
  );
};

/* ---------- AI Growth Engine ---------- */

type Topic = { title: string; source: string; url: string; score?: number; matched_keywords: string[] };

const GrowthEngine: React.FC = () => {
  const [topics, setTopics] = useState<Topic[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const load = async () => {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch("/api/growth-topics");
      const data = (await res.json()) as { topics?: Topic[]; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setTopics(data.topics ?? []);
    } catch {
      setErr("Could not load trending topics right now.");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card
      title="AI Growth Engine — trending topics"
      hint="Live topics from Hacker News and dev.to matched to tech, marketing, design and AI keywords. Fuel for content and outreach."
    >
      {busy && <p className="text-sm text-slate-500">Scanning Hacker News + Reddit…</p>}
      {err && <p className="text-sm text-red-600 dark:text-red-400">{err}</p>}
      {topics && topics.length === 0 && !busy && (
        <p className="text-sm text-slate-500">No matching topics right now — try again later.</p>
      )}
      {topics && topics.length > 0 && (
        <ul className="space-y-3">
          {topics.map((t, i) => (
            <li key={i} className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3 dark:border-white/10">
              <div className="min-w-0">
                <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300">
                  {t.title}
                </a>
                <div className="mt-1 flex flex-wrap gap-1">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] uppercase text-slate-500 dark:bg-white/10 dark:text-slate-400">{t.source}</span>
                  {t.matched_keywords.slice(0, 3).map((k) => (
                    <span key={k} className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">{k}</span>
                  ))}
                </div>
              </div>
              {t.score != null && <span className="shrink-0 text-xs text-slate-400">▲ {t.score}</span>}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
        Found a topic worth writing about?{" "}
        <a href="/admin" className="font-medium text-indigo-600 dark:text-indigo-300">Generate a blog draft in /admin</a>{" "}
        or <a href="/seo-tools" className="font-medium text-indigo-600 dark:text-indigo-300">build a content brief</a> first.
      </p>
    </Card>
  );
};

/* ---------- page ---------- */

const Marketing: React.FC = () => (
  <>
    <SEO
      title="Free Digital Marketing Tools | Sourav Sarker Suvra"
      description="Free marketing tools: UTM builder, bio generator, cold outreach emails, and the AI Growth Engine — live trending topics for content and lead generation."
      url={`${SITE_URL}/marketing`}
      keywords="free marketing tools, UTM builder, bio generator, cold email template, trending topics, growth marketing"
      schemaMarkup={{
        "@type": "WebApplication",
        name: "Free Digital Marketing Tools",
        applicationCategory: "BusinessApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }}
    />
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-28">
      <header className="mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          Free tools
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
          Digital Marketing Toolkit
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Promote your brand and find leads with these free tools — plus the AI Growth Engine,
          which surfaces trending topics from open data to fuel your content engine.
        </p>
      </header>
      <div className="space-y-6">
        <UtmBuilder />
        <BioGenerator />
        <ColdEmail />
        <GrowthEngine />
      </div>
    </div>
  </>
);

export default Marketing;
