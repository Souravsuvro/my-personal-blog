export type Resource = {
  title: string;
  href: string;
  blurb: string;
  group: "Build" | "Docs" | "Ops" | "Read";
};

/** Public references that match how this site is actually built. */
export const RESOURCES: Resource[] = [
  {
    group: "Build",
    title: "React docs",
    href: "https://react.dev/",
    blurb: "Component model, hooks, and the patterns used across this portfolio.",
  },
  {
    group: "Build",
    title: "TypeScript handbook",
    href: "https://www.typescriptlang.org/docs/handbook/intro.html",
    blurb: "Types first so product code stays maintainable after handoff.",
  },
  {
    group: "Build",
    title: "Vite",
    href: "https://vite.dev/guide/",
    blurb: "Dev server and production build for this React SPA.",
  },
  {
    group: "Build",
    title: "Tailwind CSS",
    href: "https://tailwindcss.com/docs",
    blurb: "Utility styling used on the site, templates, and client landings.",
  },
  {
    group: "Docs",
    title: "MDN Web Docs",
    href: "https://developer.mozilla.org/",
    blurb: "HTML, CSS, accessibility, and Web APIs (including Web Share).",
  },
  {
    group: "Docs",
    title: "React Router",
    href: "https://reactrouter.com/en/main",
    blurb: "Client routing for pages like /blog, /tools, and /work/:slug.",
  },
  {
    group: "Ops",
    title: "Netlify docs",
    href: "https://docs.netlify.com/",
    blurb: "Functions, redirects, and AI Gateway used for Site Ask.",
  },
  {
    group: "Ops",
    title: "Netlify AI Gateway",
    href: "https://docs.netlify.com/build/ai-gateway/overview/",
    blurb: "Managed model access without shipping provider API keys in the repo.",
  },
  {
    group: "Ops",
    title: "web.dev — Learn HTML",
    href: "https://web.dev/learn/html/",
    blurb: "Semantic markup and SEO basics for marketing pages.",
  },
  {
    group: "Read",
    title: "OWASP Top 10",
    href: "https://owasp.org/www-project-top-ten/",
    blurb: "A practical checklist when scoping audits and auth-bearing apps.",
  },
  {
    group: "Read",
    title: "WCAG 2.2 overview",
    href: "https://www.w3.org/WAI/standards-guidelines/wcag/",
    blurb: "Accessibility bar for client sites and this portfolio.",
  },
  {
    group: "Read",
    title: "Sourav on GitHub",
    href: "https://github.com/Souravsuvro",
    blurb: "Source for public demos listed in the work section.",
  },
];
