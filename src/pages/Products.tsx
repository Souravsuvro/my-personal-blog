import React from "react";
import { Link } from "react-router-dom";
import ContentPage from "../components/ContentPage";

const PRODUCTS = [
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

const Products: React.FC = () => (
  <ContentPage
    title="Products"
    path="/products"
    description="Tools and surfaces you can try today. Some are free public utilities; others are starting points for commissioned builds."
    keywords="AI Desk, template studio, portfolio products, free web tools"
  >
    <ul className="space-y-6">
      {PRODUCTS.map((p) => (
        <li key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{p.title}</h2>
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
  </ContentPage>
);

export default Products;
