import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaDownload, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { getWorkBySlug, isExternalUrl, latestWorks } from "../data/works";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import SocialShareButtons from "../components/SocialShareButtons";
import { SITE_URL, shareUrl } from "../data/siteLinks";

const CaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { theme } = useTheme();
  const work = slug ? getWorkBySlug(slug) : undefined;

  if (!work) {
    return <Navigate to="/" replace />;
  }

  const light = theme === "light";
  const fileName = `${work.slug}-screenshot.png`;
  const others = latestWorks.filter((item) => item.slug !== work.slug).slice(0, 3);
  const pageUrl = `${SITE_URL}/work/${work.slug}`;
  const liveShare = shareUrl(`/work/${work.slug}`);

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: work.title,
    description: work.description,
    url: pageUrl,
    image: work.imageUrl.startsWith("http") ? work.imageUrl : `${SITE_URL}${work.imageUrl}`,
    author: {
      "@type": "Person",
      name: "Sourav Sarker Suvra",
      url: SITE_URL,
    },
    keywords: work.tags.join(", "),
  };

  return (
    <article
      className={`min-h-screen pt-24 pb-20 ${
        light ? "bg-slate-50 text-slate-900" : "bg-[#0c0c0c] text-white"
      }`}
    >
      <SEO
        title={`${work.title} — Case study | Sourav Suvra`}
        description={work.description}
        url={pageUrl}
        type="article"
        schemaMarkup={creativeWorkSchema}
      />

      <div className="container mx-auto max-w-5xl px-4">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Work", to: "/#latest-works" },
            { label: work.title },
          ]}
        />
        <Link
          to="/#latest-works"
          className={`mb-8 inline-flex items-center gap-2 text-sm ${
            light ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
          }`}
        >
          <FaArrowLeft size={12} />
          All work
        </Link>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          {work.category}
        </p>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-5xl">{work.title}</h1>
        <p className={`mb-8 max-w-3xl text-lg ${light ? "text-slate-600" : "text-slate-300"}`}>
          {work.description}
        </p>

        <div className="mb-8 flex flex-wrap gap-3">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Start a similar brief
          </Link>
          {isExternalUrl(work.link) && (
            <a
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold ${
                light ? "border-slate-300 hover:border-slate-900" : "border-white/20 hover:border-white"
              }`}
            >
              <FaExternalLinkAlt size={12} />
              Visit live site
            </a>
          )}
          {isExternalUrl(work.githubLink) && (
            <a
              href={work.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold ${
                light ? "border-slate-300 hover:border-slate-900" : "border-white/20 hover:border-white"
              }`}
            >
              <FaGithub size={14} />
              Source
            </a>
          )}
          <a
            href={work.imageUrl}
            download={fileName}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold ${
              light ? "border-slate-300" : "border-white/20"
            }`}
          >
            <FaDownload size={14} />
            Screenshot
          </a>
        </div>

        <figure
          className={`overflow-hidden rounded-2xl border ${
            light ? "border-slate-200 bg-white" : "border-white/10 bg-[#141414]"
          }`}
        >
          <img src={work.imageUrl} alt={`${work.title} screenshot`} decoding="async" className="h-auto w-full" />
        </figure>

        {(work.problem || work.approach || work.result) && (
          <section className="mt-12 grid gap-8 md:grid-cols-3">
            {work.problem && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Problem</h2>
                <p className={`mt-2 text-sm leading-relaxed ${light ? "text-slate-700" : "text-slate-200"}`}>
                  {work.problem}
                </p>
              </div>
            )}
            {work.approach && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Approach</h2>
                <p className={`mt-2 text-sm leading-relaxed ${light ? "text-slate-700" : "text-slate-200"}`}>
                  {work.approach}
                </p>
              </div>
            )}
            {work.result && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Result</h2>
                <p className={`mt-2 text-sm leading-relaxed ${light ? "text-slate-700" : "text-slate-200"}`}>
                  {work.result}
                </p>
                {work.proof && (
                  <p className="mt-2 text-xs text-indigo-600 dark:text-indigo-300">{work.proof}</p>
                )}
              </div>
            )}
          </section>
        )}

        <div className="mt-10">
          <p className="text-sm font-medium text-slate-500">Share this case study</p>
          <SocialShareButtons title={work.title} url={liveShare} description={work.description} />
        </div>

        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className={`text-xs uppercase tracking-wide ${light ? "text-slate-500" : "text-slate-400"}`}>
              Role
            </dt>
            <dd className="mt-1 font-medium">{work.role}</dd>
          </div>
          <div>
            <dt className={`text-xs uppercase tracking-wide ${light ? "text-slate-500" : "text-slate-400"}`}>
              Stack
            </dt>
            <dd className="mt-1 font-medium">{work.tags.join(", ")}</dd>
          </div>
          <div>
            <dt className={`text-xs uppercase tracking-wide ${light ? "text-slate-500" : "text-slate-400"}`}>
              Next step
            </dt>
            <dd className="mt-1 font-medium">
              <Link to="/tools" className="text-indigo-600 underline dark:text-indigo-300">
                Brief a similar project
              </Link>
            </dd>
          </div>
        </dl>

        {others.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-4 text-xl font-bold">More work</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  to={`/work/${item.slug}`}
                  className={`overflow-hidden rounded-xl border ${
                    light ? "border-slate-200 bg-white" : "border-white/10 bg-[#141414]"
                  }`}
                >
                  <img src={item.imageUrl} alt="" loading="lazy" decoding="async" className="h-36 w-full object-cover" />
                  <p className="p-3 text-sm font-semibold">{item.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};

export default CaseStudy;
