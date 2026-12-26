import React, { useState } from "react";
import SEO from "../components/SEO";
import { getSupabase } from "../lib/supabase";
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

type SwotResult = {
  executive_summary?: string;
  swot?: {
    strengths?: string[];
    weaknesses?: string[];
    opportunities?: string[];
    threats?: string[];
  };
  gaps?: Record<string, string[]>;
  recommendations?: { priority?: string; area?: string; action?: string; impact?: string }[];
  quick_wins?: string[];
};

const GAP_LABELS: Record<string, string> = {
  business: "Business gaps",
  market: "Market gaps",
  technical: "Technical gaps",
  feature: "Feature gaps",
  innovation: "Innovation gaps",
  content: "Content gaps",
  marketing: "Marketing gaps",
  competitor: "Competitor gaps",
  location: "Location gaps",
  implementation: "Implementation / roadmap gaps",
  business_listing: "Business listing gaps",
  internal_linking: "Internal linking gaps",
  external_linking: "External linking gaps",
  website: "Website gaps",
  app: "App gaps",
  investment: "Investment gaps",
  investor: "Investor readiness",
};

const priorityColor: Record<string, string> = {
  high: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200",
  medium: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  low: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
};

const SwotInner: React.FC = () => {
  const [form, setForm] = useState({
    business_name: "",
    business_type: "",
    description: "",
    location: "",
    stage: "",
    goals: "",
    website: "",
    has_app: "",
    contact_email: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SwotResult | null>(null);
  const [saved, setSaved] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const analyze = async () => {
    setBusy(true);
    setError(null);
    setResult(null);
    setSaved(false);
    try {
      const res = await fetch("/api/swot-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { analysis?: SwotResult; error?: string };
      if (!res.ok || !data.analysis) throw new Error(data.error ?? "Analysis failed");
      setResult(data.analysis);
      // Persist for admin review + optional lead capture
      const sb = getSupabase();
      if (sb) {
        const { data: row } = await sb
          .from("swot_analyses")
          .insert({
            business_name: form.business_name,
            business_type: form.business_type,
            description: form.description,
            location: form.location,
            stage: form.stage,
            goals: form.goals,
            result: data.analysis,
            contact_email: form.contact_email || null,
          })
          .select("id")
          .single();
        if (form.contact_email && row?.id) {
          await sb.from("growth_leads").insert({
            email: form.contact_email,
            source: "swot-analysis",
            payload: { swot_id: row.id, business_name: form.business_name },
          });
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setBusy(false);
    }
  };

  const gapEntries = result?.gaps
    ? Object.entries(result.gaps).filter(([, items]) => Array.isArray(items) && items.length > 0)
    : [];

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Tell us about the business</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Free AI-powered SWOT + gap analysis. Takes about 30 seconds.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Business name *">
            <input className={inputCls} value={form.business_name} onChange={set("business_name")} placeholder="e.g. Dhaka Roastery Coffee" />
          </Field>
          <Field label="Business type">
            <input className={inputCls} value={form.business_type} onChange={set("business_type")} placeholder="e.g. specialty coffee roaster" />
          </Field>
          <Field label="What does it do? *">
            <textarea className={inputCls} rows={3} value={form.description} onChange={set("description")} placeholder="Products, customers, how you make money…" />
          </Field>
          <Field label="Location">
            <input className={inputCls} value={form.location} onChange={set("location")} placeholder="e.g. Dhaka, Bangladesh" />
          </Field>
          <Field label="Stage">
            <select className={inputCls} value={form.stage} onChange={set("stage")}>
              <option value="">Select…</option>
              <option value="idea">Idea / pre-launch</option>
              <option value="early">Early stage (0-1 yr)</option>
              <option value="growth">Growth stage</option>
              <option value="established">Established</option>
            </select>
          </Field>
          <Field label="Primary goal">
            <input className={inputCls} value={form.goals} onChange={set("goals")} placeholder="e.g. get first 100 customers, raise seed" />
          </Field>
          <Field label="Website URL">
            <input className={inputCls} type="url" value={form.website} onChange={set("website")} placeholder="https://" />
          </Field>
          <Field label="Mobile app?">
            <select className={inputCls} value={form.has_app} onChange={set("has_app")}>
              <option value="">Unknown</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="planned">Planned</option>
            </select>
          </Field>
          <Field label="Email for the full report (optional)">
            <input className={inputCls} type="email" value={form.contact_email} onChange={set("contact_email")} placeholder="you@company.com" />
          </Field>
        </div>
        <button
          type="button"
          onClick={() => void analyze()}
          disabled={busy || !form.business_name.trim() || !form.description.trim()}
          className="mt-4 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          {busy ? "Analyzing…" : "Run AI SWOT analysis"}
        </button>
        {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </section>

      {result && (
        <div className="space-y-8">
          {result.executive_summary && (
            <section className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-500/30 dark:bg-indigo-500/10">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Executive summary</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {result.executive_summary}
              </p>
            </section>
          )}

          {result.swot && (
            <section>
              <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">SWOT</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {(
                  [
                    ["Strengths", result.swot.strengths, "border-emerald-300 dark:border-emerald-500/40"],
                    ["Weaknesses", result.swot.weaknesses, "border-red-300 dark:border-red-500/40"],
                    ["Opportunities", result.swot.opportunities, "border-blue-300 dark:border-blue-500/40"],
                    ["Threats", result.swot.threats, "border-amber-300 dark:border-amber-500/40"],
                  ] as const
                ).map(([label, items, cls]) => (
                  <div key={label} className={`rounded-2xl border bg-white p-5 dark:bg-white/5 ${cls}`}>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {label}
                    </h3>
                    <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-200">
                      {(items ?? []).map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {gapEntries.length > 0 && (
            <section>
              <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
                Gap analysis — {gapEntries.length} categories
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {gapEntries.map(([key, items]) => (
                  <details key={key} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5" open={gapEntries.length <= 6}>
                    <summary className="cursor-pointer text-sm font-semibold text-slate-900 dark:text-white">
                      {GAP_LABELS[key] ?? key} <span className="ml-1 text-xs font-normal text-slate-400">({items.length})</span>
                    </summary>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-200">
                      {items.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </details>
                ))}
              </div>
            </section>
          )}

          {result.recommendations && result.recommendations.length > 0 && (
            <section>
              <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Recommendations</h2>
              <div className="space-y-3">
                {result.recommendations.map((r, i) => (
                  <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${priorityColor[r.priority ?? "medium"] ?? priorityColor.medium}`}>
                        {r.priority ?? "medium"}
                      </span>
                      {r.area && <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{r.area}</span>}
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">{r.action}</p>
                    {r.impact && <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{r.impact}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {result.quick_wins && result.quick_wins.length > 0 && (
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Quick wins (30 days)</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {result.quick_wins.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </section>
          )}

          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            {saved ? "Analysis saved." : "Analysis generated — it helps improve this free tool."}
            {" "}Want a deeper human review?{" "}
            <a href="/#contact" className="font-medium text-indigo-600 dark:text-indigo-300">Get in touch</a>.
          </p>
        </div>
      )}
    </div>
  );
};

const Swot: React.FC = () => (
  <>
    <SEO
      title="Free AI SWOT & Gap Analysis Tool | Sourav Sarker Suvra"
      description="Free AI-powered SWOT analysis for any business — market, technical, content, marketing, competitor, investment and investor gaps with prioritized recommendations."
      url={`${SITE_URL}/swot`}
      keywords="SWOT analysis tool, AI business analysis, gap analysis, competitor analysis, business audit"
      schemaMarkup={{
        "@type": "WebApplication",
        name: "AI SWOT & Gap Analysis Tool",
        applicationCategory: "BusinessApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }}
    />
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28">
      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          Free AI tool
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
          AI SWOT &amp; Gap Analysis
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Describe your business and get a structured SWOT plus gap analysis across 17 categories —
          market, technical, content, marketing, competitors, listings, linking, website, app,
          investment and investor readiness — with prioritized recommendations.
        </p>
      </header>
      <SwotInner />
    </div>
  </>
);

export default Swot;
