import React from "react";
import { Link } from "react-router-dom";
import ContentPage from "../components/ContentPage";
import { RESOURCES } from "../data/resources";

const GROUPS = ["Build", "Docs", "Ops", "Read"] as const;

const Resources: React.FC = () => (
  <ContentPage
    title="Resources"
    path="/resources"
    description="Public docs and tools that match how this site is built — React, TypeScript, Vite, Netlify — plus GitHub for source."
    keywords="developer resources, React, TypeScript, Netlify, MDN, Tailwind"
  >
    <p>
      These are references, not affiliate directories. For client intake tools see{" "}
      <Link to="/tools">AI Desk</Link>; for UI patterns see <Link to="/templates">templates</Link>;
      for the free SEO/AIEO growth toolkit see <Link to="/growth">SEO &amp; AIEO</Link>;
      for marketing tools and trending topics see <Link to="/marketing">Marketing</Link> and{" "}
      <Link to="/swot">AI SWOT analysis</Link>.
    </p>
    {GROUPS.map((group) => (
      <section key={group}>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{group}</h2>
        <ul className="mt-3 space-y-3">
          {RESOURCES.filter((r) => r.group === group).map((r) => (
            <li
              key={r.href}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5"
            >
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 dark:text-indigo-300"
              >
                {r.title}
              </a>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{r.blurb}</p>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </ContentPage>
);

export default Resources;
