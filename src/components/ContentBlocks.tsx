import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listPublishedContentBlocks } from "../lib/cms";
import type { ContentBlock } from "../lib/cms-types";

const ContentBlocks: React.FC<{ placement?: ContentBlock["placement"] }> = ({
  placement = "home",
}) => {
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);

  useEffect(() => {
    let cancelled = false;
    void listPublishedContentBlocks(placement).then((b) => {
      if (!cancelled) setBlocks(b);
    });
    return () => {
      cancelled = true;
    };
  }, [placement]);

  if (blocks.length === 0) return null;

  return (
    <section className="container mx-auto max-w-4xl space-y-6 px-4 py-10">
      {blocks.map((b) => (
        <div
          key={b.id}
          className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 dark:border-indigo-900/40 dark:bg-indigo-950/30"
        >
          {b.heading && (
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{b.heading}</h3>
          )}
          {b.body && (
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {b.body}
            </p>
          )}
          {b.cta_label && b.cta_url && (
            b.cta_url.startsWith("/") ? (
              <Link
                to={b.cta_url}
                className="mt-3 inline-flex text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
              >
                {b.cta_label} →
              </Link>
            ) : (
              <a
                href={b.cta_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
              >
                {b.cta_label} →
              </a>
            )
          )}
        </div>
      ))}
    </section>
  );
};

export default ContentBlocks;
