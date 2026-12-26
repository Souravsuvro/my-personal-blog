import React from "react";
import { Link } from "react-router-dom";
import ContentPage from "../components/ContentPage";

const TIERS = [
  {
    name: "Audit",
    band: "From USD 400",
    items: ["Written findings", "Priority matrix", "Optional fix sprint quote"],
  },
  {
    name: "Landing / brochure site",
    band: "USD 2,000–6,000",
    items: ["Design system lite", "Responsive build", "Contact path + SEO basics"],
  },
  {
    name: "Product website",
    band: "USD 5,000–12,000",
    items: ["Multi-page information architecture", "CMS or static content model", "Analytics + performance pass"],
  },
  {
    name: "Web app v1",
    band: "USD 8,000+",
    items: ["Core user journey", "Auth and data model", "Deploy + handover docs"],
  },
];

const Pricing: React.FC = () => (
  <ContentPage
    title="Pricing"
    path="/pricing"
    description="Transparent bands so you can plan budget before a call. Final quotes depend on scope, content readiness, and integrations—never surprise line items for basic delivery."
    keywords="web development pricing, fixed fee website, React project cost"
  >
    <p className="text-sm text-slate-500 dark:text-slate-400">
      Bands are indicative for 2026. Use the{" "}
      <Link to="/fit" className="font-medium text-indigo-600 underline dark:text-indigo-300">
        fit sketch
      </Link>{" "}
      to see if your weeks match the band, then confirm in writing.
    </p>
    <div className="grid gap-4 sm:grid-cols-2">
      {TIERS.map((t) => (
        <article
          key={t.name}
          className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5"
        >
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t.name}</h2>
          <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-300">{t.band}</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {t.items.map((i) => (
              <li key={i}>· {i}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
    <p className="leading-relaxed">
      Prefer hourly on Upwork for short fixes? Use the{" "}
      <a
        href="https://www.upwork.com/freelancers/~01e8a86a48ee1b8c7b"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-indigo-600 underline dark:text-indigo-300"
      >
        Upwork profile
      </a>
      . For fixed product work, email or the site contact form is usually faster.
    </p>
    <Link to="/#contact" className="inline-flex h-11 items-center rounded-full bg-indigo-600 px-5 text-sm font-medium text-white">
      Request a written estimate
    </Link>
  </ContentPage>
);

export default Pricing;
