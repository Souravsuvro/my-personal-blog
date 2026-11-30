import React from "react";
import { Link } from "react-router-dom";
import { featuredCaseStudies } from "../data/works";

/** Homepage proof strip: 3 case studies with problem → result. */
const CaseStudyStrip: React.FC = () => {
  if (!featuredCaseStudies.length) return null;

  return (
    <section className="container mx-auto px-4 py-14" id="case-studies" aria-labelledby="case-studies-heading">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          Selected work
        </p>
        <h2 id="case-studies-heading" className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Problem, approach, result
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          A short set of projects framed the way clients evaluate risk—not a long gallery.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {featuredCaseStudies.map((work) => (
          <article
            key={work.slug}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5 dark:shadow-none"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{work.category}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              <Link to={`/work/${work.slug}`} className="hover:text-indigo-600 dark:hover:text-indigo-300">
                {work.title}
              </Link>
            </h3>
            {work.problem && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <span className="font-medium text-slate-800 dark:text-slate-100">Problem. </span>
                {work.problem}
              </p>
            )}
            {work.result && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <span className="font-medium text-slate-800 dark:text-slate-100">Result. </span>
                {work.result}
              </p>
            )}
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              <Link
                to={`/work/${work.slug}`}
                className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
              >
                Case study
              </Link>
              {work.link && (
                <a
                  href={work.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Live
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/tools"
          className="inline-flex h-11 items-center rounded-full bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Start a brief for a similar project
        </Link>
        <Link
          to="/#latest-works"
          className="inline-flex h-11 items-center rounded-full border border-slate-200 px-5 text-sm font-medium text-slate-800 dark:border-white/15 dark:text-slate-100"
        >
          Browse all work
        </Link>
      </div>
    </section>
  );
};

export default CaseStudyStrip;
