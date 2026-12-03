/** Verified public profiles for Sourav Sarker Suvra (Souravsuvro). */
export const SITE_URL = "https://my-personal-blog-ivory.vercel.app";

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

export const NAV_EXTRA = [
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/fit", label: "Fit sketch" },
  { to: "/products", label: "Products" },
  { to: "/faq", label: "FAQ" },
] as const;

export const LEGAL_NAV = [
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/faq", label: "FAQ" },
] as const;
