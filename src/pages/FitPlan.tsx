import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { SITE_URL } from "../data/siteLinks";
import { FitKind, planFit, normalizeFit } from "../lib/fit-plan";

const STORAGE_KEY = "fit-plan-v1";

const KINDS: { id: FitKind; label: string }[] = [
  { id: "audit", label: "Audit" },
  { id: "landing", label: "Landing" },
  { id: "product", label: "Product site" },
  { id: "app", label: "Web app" },
];

const DEFAULTS = normalizeFit({
  kind: "landing",
  weeks: 4,
  pages: 5,
  integrations: 1,
  contentReady: false,
});

const FitPlan: React.FC = () => {
  const [kind, setKind] = useState<FitKind>(DEFAULTS.kind);
  const [weeks, setWeeks] = useState(DEFAULTS.weeks);
  const [pages, setPages] = useState(DEFAULTS.pages);
  const [integrations, setIntegrations] = useState(DEFAULTS.integrations);
  const [contentReady, setContentReady] = useState(DEFAULTS.contentReady);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = normalizeFit(JSON.parse(raw) as typeof DEFAULTS);
      setKind(saved.kind);
      setWeeks(saved.weeks);
      setPages(saved.pages);
      setIntegrations(saved.integrations);
      setContentReady(saved.contentReady);
    } catch {
      /* ignore broken local drafts */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ kind, weeks, pages, integrations, contentReady }),
    );
  }, [kind, weeks, pages, integrations, contentReady]);

  const plan = useMemo(
    () => planFit({ kind, weeks, pages, integrations, contentReady }),
    [kind, weeks, pages, integrations, contentReady],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plan.markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const blob = new Blob([plan.markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fit-sketch.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 pb-24 pt-28">
      <SEO
        title="Fit sketch | Sourav Sarker Suvra"
        description="A browser-only engagement sketch. Pick the kind of work, the weeks you have, and see a phase plan that uses the public price bands. Not a quote."
        url={`${SITE_URL}/fit`}
        keywords="project scope sketch, website timeline, freelance estimate, React project planning"
      />
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
        No account · stays in this browser
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
        Fit sketch
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        See whether the weeks you have actually fit the work, before a call. Bands match the{" "}
        <Link to="/pricing" className="font-medium text-indigo-600 underline dark:text-indigo-300">
          pricing page
        </Link>
        . This is a planning aid, not a quote.
      </p>

      <form className="mt-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="text-sm font-medium text-slate-900 dark:text-white">Kind of work</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {KINDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setKind(item.id)}
                className={`rounded-full border px-4 py-2 text-sm ${
                  kind === item.id
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 text-slate-700 dark:border-white/15 dark:text-slate-200"
                }`}
                aria-pressed={kind === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block text-sm">
          <span className="flex justify-between font-medium text-slate-900 dark:text-white">
            Weeks you can give it <span>{weeks}</span>
          </span>
          <input
            className="mt-3 w-full accent-indigo-600"
            type="range"
            min={1}
            max={16}
            value={weeks}
            onChange={(e) => setWeeks(Number(e.target.value))}
          />
        </label>

        <label className="block text-sm">
          <span className="flex justify-between font-medium text-slate-900 dark:text-white">
            Pages or screens <span>{pages}</span>
          </span>
          <input
            className="mt-3 w-full accent-indigo-600"
            type="range"
            min={1}
            max={24}
            value={pages}
            onChange={(e) => setPages(Number(e.target.value))}
          />
        </label>

        <label className="block text-sm">
          <span className="flex justify-between font-medium text-slate-900 dark:text-white">
            Integrations <span>{integrations}</span>
          </span>
          <input
            className="mt-3 w-full accent-indigo-600"
            type="range"
            min={0}
            max={8}
            value={integrations}
            onChange={(e) => setIntegrations(Number(e.target.value))}
          />
        </label>

        <label className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
          <input
            type="checkbox"
            checked={contentReady}
            onChange={(e) => setContentReady(e.target.checked)}
          />
          Copy, photography, and account access are ready on day one
        </label>
      </form>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <p className="text-xs uppercase tracking-wide text-slate-500">Indicative band</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{plan.label}</h2>
        <p className="mt-1 text-indigo-600 dark:text-indigo-300">{plan.band}</p>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          Chosen window {plan.weeks} weeks. With buffers, plan for {plan.bufferedWeeks} weeks.
        </p>
        <ol className="mt-6 space-y-3">
          {plan.phases.map((phase) => (
            <li key={phase.name}>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{phase.name}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{phase.detail}</p>
            </li>
          ))}
        </ol>
        {plan.cautions.length > 0 && (
          <ul className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
            {plan.cautions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-11 items-center rounded-full bg-slate-900 px-5 text-sm text-white dark:bg-white dark:text-slate-900"
          >
            {copied ? "Copied" : "Copy markdown"}
          </button>
          <button
            type="button"
            onClick={download}
            className="inline-flex h-11 items-center rounded-full border border-slate-300 px-5 text-sm dark:border-white/20"
          >
            Download
          </button>
          <a
            href={plan.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-indigo-600 px-5 text-sm font-medium text-white"
          >
            Send on WhatsApp
          </a>
          <Link
            to="/tools"
            className="inline-flex h-11 items-center rounded-full border border-slate-300 px-5 text-sm dark:border-white/20"
          >
            Write the full brief
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FitPlan;
