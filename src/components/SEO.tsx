// src/components/SEO.tsx
import React from "react";
import { Helmet } from "react-helmet-async";
import { SITE_URL, PROFILE } from "../data/siteLinks";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  articleSection?: string;
  articleTags?: string[];
  schemaMarkup?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

const DEFAULT_TITLE = `${PROFILE.shortName} — Full-stack product engineer | React, TypeScript, AI delivery`;
const DEFAULT_DESCRIPTION =
  "Full-stack product engineer building conversion-focused sites, web apps, and practical AI intake tools. Brief with AI Desk, see scope bands, start a project.";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

const SEO: React.FC<SEOProps> = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = "Full Stack Developer, React, TypeScript, Next.js, portfolio, AI Desk, web development, Sourav Sarker Suvra",
  image = DEFAULT_IMAGE,
  url = SITE_URL,
  type = "website",
  author = PROFILE.name,
  publishedTime,
  modifiedTime,
  articleSection,
  articleTags = [],
  schemaMarkup,
  noindex = false,
}) => {
  const schemas = schemaMarkup
    ? Array.isArray(schemaMarkup)
      ? schemaMarkup
      : [schemaMarkup]
    : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={PROFILE.shortName} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === "article" && author && <meta property="article:author" content={author} />}
      {type === "article" && articleSection && (
        <meta property="article:section" content={articleSection} />
      )}
      {articleTags.map((tag) => (
        <meta key={tag} property="article:tag" content={tag} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@S_Sarker_Suvro" />
      <meta name="twitter:site" content="@S_Sarker_Suvro" />

      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        }
      />
      {!noindex && <meta name="googlebot" content="index, follow" />}
      <meta httpEquiv="content-language" content="en-US" />
      <meta name="geo.region" content="GB" />
      <meta name="geo.placename" content="United Kingdom / Bangladesh" />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
