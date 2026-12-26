import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContentPage from "../components/ContentPage";
import { listPublishedProducts } from "../lib/cms";
import type { Product } from "../lib/cms-types";
import { formatPrice } from "../lib/cms-types";

const STATIC_PRODUCTS = [
  {
    title: "AI Desk",
    path: "/tools",
    body: "Free browser tools: project brief, email and WhatsApp reply, scope sketch, prompt forge, clarity scoring, and optional on-device rewrite—no API bill for visitors.",
  },
  {
    title: "Template studio",
    path: "/templates",
    body: "Production-minded UI patterns with live preview, editable blocks, copy/download of code, and a path to commission custom work.",
  },
  {
    title: "Brain games",
    path: "/games",
    body: "Lightweight interactive demos that show attention to interaction design—not just static mockups.",
  },
  {
    title: "Open-source work",
    path: "https://github.com/Souravsuvro",
    external: true,
    body: "Repositories spanning product sites, AI automation, and client delivery systems. Explore source when you want proof beyond screenshots.",
  },
];

const Products: React.FC = () => {
  const [cmsProducts, setCmsProducts] = useState<Product[]>([]);

  useEffect(() => {
    let cancelled = false;
    void listPublishedProducts().then((p) => {
      if (!cancelled) setCmsProducts(p);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ContentPage
      title="Products"
      path="/products"
      description="Tools and surfaces you can try today, plus digital products and services available for purchase. Some are free public utilities; others are starting points for commissioned builds."
      keywords="AI Desk, template studio, portfolio products, free web tools, digital products"
    >
      {cmsProducts.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">For sale</h2>
          <ul className="mt-4 space-y-6">
            {cmsProducts.map((p) => (
              <li
                key={p.id}
                className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-6 dark:border-indigo-900/50 dark:bg-indigo-950/20"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                  <span className="text-lg font-semibold text-indigo-600 dark:text-indigo-300">
                    {p.kind === "free" ? "Free" : formatPrice(p.price_cents, p.currency)}
                  </span>
                </div>
                {p.description && (
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{p.description}</p>
                )}
                {p.checkout_url ? (
                  <a
                    href={p.checkout_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                  >
                    {p.kind === "service" ? "Book / enquire" : "Buy now"} →
                  </a>
                ) : (
                  <Link
                    to={`/checkout?product=${p.id}`}
                    className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                  >
                    {p.kind === "service" ? "Enquire" : "Order"} →
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Free tools & work</h2>
        <ul className="mt-4 space-y-6">
          {STATIC_PRODUCTS.map((p) => (
            <li key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{p.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{p.body}</p>
              {"external" in p && p.external ? (
                <a href={p.path} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm font-medium text-indigo-600 dark:text-indigo-300">
                  Open on GitHub →
                </a>
              ) : (
                <Link to={p.path} className="mt-4 inline-flex text-sm font-medium text-indigo-600 dark:text-indigo-300">
                  Open →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </ContentPage>
  );
};

export default Products;
