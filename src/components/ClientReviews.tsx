import React, { useEffect, useState } from "react";
import { listPublishedClients, listPublishedReviews } from "../lib/cms";
import type { Client, Review, ReviewPlatform } from "../lib/cms-types";
import { PROFILE_LINKS } from "../data/siteLinks";

const PLATFORM_META: Record<ReviewPlatform, { label: string; cls: string }> = {
  google: { label: "Google", cls: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300" },
  upwork: { label: "Upwork", cls: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300" },
  direct: { label: "Direct", cls: "bg-slate-200 text-slate-700 dark:bg-gray-800 dark:text-slate-300" },
  other: { label: "Review", cls: "bg-slate-200 text-slate-700 dark:bg-gray-800 dark:text-slate-300" },
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-amber-500" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(Math.max(0, Math.min(5, rating)))}
      <span className="text-slate-300 dark:text-slate-600">{"★".repeat(5 - Math.max(0, Math.min(5, rating)))}</span>
    </span>
  );
}

const ClientReviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([listPublishedReviews(), listPublishedClients()]).then(([r, c]) => {
      if (cancelled) return;
      setReviews(r);
      setClients(c);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (reviews.length === 0 && clients.length === 0) return null;

  const googleHref = PROFILE_LINKS.find((l) => l.id === "google")?.href;
  const upworkHref = PROFILE_LINKS.find((l) => l.id === "upwork")?.href;

  return (
    <section id="reviews" className="container mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
        Client reviews
      </h2>
      <p className="mt-2 text-center text-slate-600 dark:text-slate-300">
        Verified feedback from Google and Upwork engagements.
      </p>

      {reviews.length > 0 && (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.slice(0, 6).map((r) => {
            const meta = PLATFORM_META[r.platform] ?? PLATFORM_META.other;
            const inner = (
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center justify-between">
                  <Stars rating={r.rating} />
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${meta.cls}`}>
                    {meta.label}
                  </span>
                </div>
                {r.title && <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">{r.title}</h3>}
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  “{r.body}”
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-medium text-slate-900 dark:text-white">{r.client_name}</span>
                  {r.project && <span className="text-slate-500 dark:text-slate-400"> — {r.project}</span>}
                </figcaption>
              </figure>
            );
            return r.source_url ? (
              <a key={r.id} href={r.source_url} target="_blank" rel="noopener noreferrer" className="block transition hover:-translate-y-0.5">
                {inner}
              </a>
            ) : (
              <div key={r.id}>{inner}</div>
            );
          })}
        </div>
      )}

      {clients.length > 0 && (
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {clients.slice(0, 3).map((c) => {
            const meta = PLATFORM_META[c.platform] ?? PLATFORM_META.other;
            return (
              <figure key={c.id} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center gap-3">
                  {c.avatar_url ? (
                    <img src={c.avatar_url} alt={c.name} loading="lazy" className="h-12 w-12 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                      {c.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <figcaption className="font-semibold text-slate-900 dark:text-white">{c.name}</figcaption>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {[c.role, c.company].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  “{c.quote}”
                </blockquote>
                <span className={`mt-3 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${meta.cls}`}>
                  {meta.label}
                  {c.project ? ` · ${c.project}` : ""}
                </span>
              </figure>
            );
          })}
        </div>
      )}

      {(googleHref || upworkHref) && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm">
          {googleHref && (
            <a href={googleHref} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 hover:underline dark:text-indigo-300">
              See all Google reviews →
            </a>
          )}
          {upworkHref && (
            <a href={upworkHref} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 hover:underline dark:text-indigo-300">
              See Upwork profile →
            </a>
          )}
        </div>
      )}
    </section>
  );
};

export default ClientReviews;
