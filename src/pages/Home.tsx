import React, { useCallback, useMemo } from "react";
import { motion } from "framer-motion"; 
import About from "../components/About";
import LatestWorks from "../components/LatestWorks";
import Contact from "../components/Contact";
import SEO from "../components/SEO";
import { useScroll } from "../context/ScrollContext";
import Hero from "../components/Hero";
import AiDeskTeaser from "../components/AiDeskTeaser";
import LatestBlogsSlider from "../components/LatestBlogsSlider";
import ShareLanding from "../components/ShareLanding";
import CaseStudyStrip from "../components/CaseStudyStrip";
import { SITE_URL, PROFILE, PROFILE_LINKS } from "../data/siteLinks";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  alternateName: PROFILE.shortName,
  url: SITE_URL,
  jobTitle: "Full-stack product engineer",
  description: PROFILE.tagline,
  email: PROFILE.email,
  address: {
    "@type": "PostalAddress",
    addressCountry: "GB",
  },
  sameAs: PROFILE_LINKS.filter((l) => l.external && l.id !== "site").map((l) => l.href),
  knowsAbout: [
    "React",
    "TypeScript",
    "Next.js",
    "Web application development",
    "AI-assisted product features",
    "UX and performance audits",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${PROFILE.shortName} — Portfolio`,
  url: SITE_URL,
  description:
    "Portfolio and free client tools (AI Desk) for full-stack product engineering.",
  author: { "@type": "Person", name: PROFILE.name },
};

const Home: React.FC = () => {
  const { contactRef } = useScroll();

  const renderWithRef = useCallback(
    (ref: React.RefObject<HTMLDivElement | null>, Component: React.ComponentType) => {
      const safeRef = useMemo(() => {
        if (ref.current) {
          return ref as React.RefObject<HTMLDivElement>;
        }
        return { current: null };
      }, [ref]);

      return (
        <div ref={safeRef.current ? safeRef : undefined}>
          <Component />
        </div>
      );
    },
    [],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <SEO
        title={`${PROFILE.shortName} — Full-stack product engineer | React, TypeScript, AI delivery`}
        description="Ship conversion-focused sites and web apps. Use free AI Desk to brief in minutes, see transparent scope bands, and start a project with Sourav Sarker Suvra."
        url={SITE_URL}
        schemaMarkup={[personSchema, websiteSchema]}
      />
      <Hero />
      <AiDeskTeaser />
      <CaseStudyStrip />
      <About />
      <LatestWorks />
      <LatestBlogsSlider />
      {renderWithRef(contactRef, Contact)}
      <ShareLanding />
    </motion.div>
  );
};
 
export default Home;
