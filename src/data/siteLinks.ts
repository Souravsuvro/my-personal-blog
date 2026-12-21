/**
 * Canonical site URL used for SEO (canonical links, OG tags, sitemap, schema).
 * Netlify is the primary host (it serves the /api functions); set
 * VITE_SITE_URL at build time on any other host to canonicalize there instead.
 */
export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
  "https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app";

export const PROFILE = {
  name: "Sourav Sarker Suvra",
  shortName: "Sourav Suvra",
  email: "suravsuvra007@gmail.com",
  location: "UK / Bangladesh",
  tagline: "Full-stack product engineer — React, TypeScript, AI-assisted delivery",
} as const;

export type ProfileLink = {
  id: string;
  label: string;
  href: string;
  external: boolean;
  primary?: boolean;
};

/**
 * Only links tied to this identity (GitHub profile + matching X handle).
 * Upwork: public profile matching full-stack React / Next stack under “Sourav Sarker S.”
 * Fiverr: no profile could be verified as this same person without ambiguity — omitted.
 */
export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Souravsuvro",
    external: true,
    primary: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sourav007/",
    external: true,
    primary: true,
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/S_Sarker_Suvro",
    external: true,
    primary: true,
  },
  {
    id: "upwork",
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01e8a86a48ee1b8c7b",
    external: true,
    primary: true,
  },
  {
    id: "orcid",
    label: "ORCID",
    href: "https://orcid.org/0009-0000-5700-5687",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:suravsuvra007@gmail.com",
    external: false,
    primary: true,
  },
  {
    id: "site",
    label: "Portfolio",
    href: SITE_URL,
    external: true,
  },
];

export function pageUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${normalized}`;
}

export function shareUrl(path: string): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${window.location.origin}${normalized}`;
  }
  return pageUrl(path);
}

export const NAV_EXTRA = [
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/fit", label: "Fit sketch" },
  { to: "/products", label: "Products" },
  { to: "/resources", label: "Resources" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
] as const;

export const LEGAL_NAV = [
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/faq", label: "FAQ" },
] as const;
