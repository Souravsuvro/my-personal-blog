import React from "react";
import { Link } from "react-router-dom";
import SEO from "./SEO";
import Breadcrumbs from "./Breadcrumbs";
import { SITE_URL } from "../data/siteLinks";

type Props = {
  title: string;
  description: string;
  path: string;
  children: React.ReactNode;
  keywords?: string;
  schemaMarkup?: Record<string, unknown> | Record<string, unknown>[];
};

const ContentPage: React.FC<Props> = ({
  title,
  description,
  path,
  children,
  keywords,
  schemaMarkup,
}) => (
  <div className="container mx-auto max-w-3xl px-4 pb-24 pt-28">
    <SEO
      title={`${title} | Sourav Sarker Suvra`}
      description={description}
      url={`${SITE_URL}${path}`}
      keywords={keywords}
      schemaMarkup={schemaMarkup}
    />
    <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: title }]} />
    <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
      Sourav Sarker Suvra
    </p>
    <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
      {title}
    </h1>
    <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
    <div className="prose-site mt-10 space-y-6 text-slate-700 dark:text-slate-200">{children}</div>
    <p className="mt-12 text-sm text-slate-500 dark:text-slate-400">
      Ready to talk?{" "}
      <Link to="/#contact" className="font-medium text-indigo-600 underline dark:text-indigo-300">
        Contact
      </Link>{" "}
      or use the{" "}
      <Link to="/tools" className="font-medium text-indigo-600 underline dark:text-indigo-300">
        AI Desk
      </Link>{" "}
      brief.
    </p>
  </div>
);

export default ContentPage;
