import React from "react";
import { Link } from "react-router-dom";
import ContentPage from "../components/ContentPage";
import { SITE_URL, PROFILE } from "../data/siteLinks";

const SERVICES = [
  {
    title: "Product websites & marketing sites",
    body: "Fast, conversion-focused sites with clear offers, strong mobile performance, and forms that actually reach your inbox. Built in React or Next.js with SEO basics in place from day one.",
  },
  {
    title: "Web applications",
    body: "Auth, dashboards, multi-step flows, and APIs shaped around one primary user journey. TypeScript-first so the product stays maintainable after handoff.",
  },
  {
    title: "AI-assisted product features",
    body: "Practical AI: intake tools, on-device helpers, automation around existing workflows—not hype demos. You keep control of cost and data boundaries.",
  },
  {
    title: "Brand systems for the web",
    body: "Wordmark, palette, type, and component rules that transfer cleanly into production UI—so marketing and engineering share one system.",
  },
  {
    title: "UX & technical audits",
    body: "Prioritized findings on performance, accessibility, funnel friction, and security hygiene, with effort bands so you can sequence fixes.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Full-stack product engineering",
  provider: {
    "@type": "Person",
    name: PROFILE.name,
    url: SITE_URL,
  },
  areaServed: ["GB", "BD", "Worldwide"],
  serviceType: SERVICES.map((s) => s.title),
  description:
    "Product websites, web applications, AI-assisted features, brand systems for the web, and UX/tech audits.",
  url: `${SITE_URL}/services`,
};

const Services: React.FC = () => (
  <ContentPage
    title="Services"
    path="/services"
    description="Engagements that ship a usable first version—not endless discovery. Choose a service, brief with AI Desk, then confirm scope together."
    keywords="web development services, React developer, Next.js, AI product features, UX audit"
    schemaMarkup={serviceSchema}
  >
    <ul className="space-y-8">
      {SERVICES.map((s) => (
        <li
          key={s.title}
          className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5"
        >
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{s.title}</h2>
          <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{s.body}</p>
        </li>
      ))}
    </ul>
    <div className="flex flex-wrap gap-3 pt-4">
      <Link
        to="/pricing"
        className="inline-flex h-11 items-center rounded-full bg-indigo-600 px-5 text-sm font-medium text-white"
      >
        See pricing bands
      </Link>
      <Link
        to="/tools"
        className="inline-flex h-11 items-center rounded-full border border-slate-200 px-5 text-sm font-medium text-slate-800 dark:border-white/15 dark:text-slate-100"
      >
        Start a brief
      </Link>
    </div>
  </ContentPage>
);

export default Services;
