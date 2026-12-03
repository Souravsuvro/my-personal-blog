export interface Work {
  id: number;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  githubLink?: string;
  category: string;
  tags: string[];
  role: string;
  problem?: string;
  approach?: string;
  result?: string;
  proof?: string;
}

export const latestWorks: Work[] = [
  {
    id: 1,
    slug: "marketflick-ai",
    title: "MarketFlick AI Landing Page",
    description:
      "Conversion-focused landing for an AI market-intelligence product: one clear claim, proof metrics, and a single primary action.",
    imageUrl: "/images/latestwork/marketflickai-landing-page-design.png",
    link: "https://market-flick-landing.vercel.app/",
    githubLink: "https://github.com/Souravsuvro/market-flick-landing",
    category: "Landing / AI product",
    tags: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    role: "Landing design and front-end build",
    problem:
      "The product needed a public face that explained value in under 10 seconds and routed serious visitors into a trial or demo—not a generic marketing page.",
    approach:
      "Proof-first layout: headline + three metrics, feature chapters with a sticky outline, and one conversion rail. Built in React + Tailwind with motion used only where it clarified hierarchy.",
    result:
      "A shippable marketing surface that reads as product, not brochure. Ready for A/B headline tests and analytics hooks.",
    proof: "Live demo on Vercel; stack matches production React/TypeScript delivery.",
  },
  {
    id: 2,
    slug: "finance-app-dashboard",
    title: "Finance App Dashboard",
    description:
      "Modern finance dashboard with real-time analytics, transaction monitoring, and expense tracking.",
    imageUrl: "/images/latestwork/finance-app-dashboard.png",
    link: "https://personal-finance-app-navy.vercel.app/",
    githubLink: "https://github.com/Souravsuvro/personal-finance-app",
    category: "Dashboard / FinTech",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    role: "Interface design and front-end build",
    problem:
      "Personal and small-business finance tools often feel dense or toy-like. The goal was a calm ops surface where numbers stay scannable.",
    approach:
      "Tabular density with clear status chips, restrained chrome, and TypeScript components that can grow into a full app without a redesign.",
    result:
      "A dashboard shell users can navigate without hunting. Foundation for live data and auth layers.",
    proof: "Deployed demo; reusable card and table patterns.",
  },
  {
    id: 3,
    slug: "money-transfer-platform",
    title: "Money Transfer Platform",
    description:
      "Secure, user-friendly money transfer product site with international payment positioning and clear trust cues.",
    imageUrl: "/images/latestwork/money-ransfer-web-design.png",
    link: "https://www.hamadaninternational.co.uk/",
    category: "FinTech / Product site",
    tags: ["Laravel", "Bootstrap", "PHP"],
    role: "Product website",
    problem:
      "Cross-border transfer services live or die on trust and clarity of fees and steps. The site needed to communicate safety and process without legal jargon walls.",
    approach:
      "Straightforward information architecture, visible contact paths, and production-grade delivery on a conventional PHP stack suited to the client's ops.",
    result:
      "A live commercial site that supports real customer acquisition for an international transfer business.",
    proof: "Public production URL in use.",
  },
  {
    id: 4,
    slug: "doctor-appointment-system",
    title: "Doctor Appointment System",
    description:
      "Admin dashboard for healthcare: appointments, patient records, and schedules in one calm console.",
    imageUrl: "/images/latestwork/doctor-appointment-admin-dashboard-web-design.png",
    link: "https://doctor-appointment-dashboard-nine.vercel.app/",
    githubLink: "https://github.com/Souravsuvro/doctor-appointment-dashboard",
    category: "Healthcare / Admin",
    tags: ["React", "Material-UI", "Node.js"],
    role: "Admin dashboard design",
    problem:
      "Clinic staff needed fewer clicks between schedule, patient context, and status—without a cluttered EHR feel.",
    approach:
      "Dense but ordered admin patterns: status chips, tabular lists, and role-appropriate views.",
    result: "A design direction ready for backend wiring and pilot use.",
    proof: "Public demo on Vercel; source on GitHub.",
  },
  {
    id: 5,
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    description:
      "Feature-rich storefront focused on product clarity, mobile checkout path, and conversion hygiene.",
    imageUrl: "/images/latestwork/ecommerce-design.png",
    link: "",
    githubLink: "https://github.com/Souravsuvro/ecommerce-project",
    category: "E-commerce",
    tags: ["Next.js", "Tailwind CSS", "Stripe"],
    role: "Storefront and checkout interface",
    problem:
      "Many small catalogs bury price, stock, and buy action. The work prioritised a single clear path from product to pay.",
    approach:
      "Grid with price and status always visible; checkout rail that never hides shipping totals.",
    result: "Interface patterns aligned with modern Next.js + Stripe delivery.",
  },
  {
    id: 6,
    slug: "finance-app-landing",
    title: "Finance App Landing",
    description:
      "Marketing landing for a fintech application: features, benefits, and a single primary CTA.",
    imageUrl: "/images/latestwork/finance-app-landing.png",
    link: "",
    githubLink: "https://github.com/Souravsuvro/financial_web_template",
    category: "Landing Page",
    tags: ["React", "GSAP", "Styled Components"],
    role: "Marketing landing page",
    problem:
      "A finance product needed a marketing surface that explained features without burying the primary sign-up action.",
    approach:
      "Single-column story with a persistent CTA and motion used only to mark section changes — not decoration.",
    result: "A landing pattern that can be wired to a live waitlist or app store links.",
    proof: "Template source is public on GitHub.",
  },
  {
    id: 7,
    slug: "quantum-leaps",
    title: "Quantum Leaps",
    description:
      "Educational platform UI that makes complex quantum concepts approachable without dumbing them down.",
    imageUrl: "/images/latestwork/quantam-leaps.png",
    link: "https://quantum-leap-site.vercel.app/",
    githubLink: "https://github.com/Souravsuvro/quantum-leap-site",
    category: "Education",
    tags: ["React", "Tailwind CSS", "Node.js"],
    role: "Learning interface",
    problem:
      "Technical education sites often overwhelm newcomers. The need was progressive disclosure with a trustworthy visual system.",
    approach:
      "Clear hierarchy, restrained motion, and sections that invite the next lesson rather than dumping content.",
    result: "Deployed educational surface suitable for content expansion.",
    proof: "Live Vercel deployment.",
  },
];

export function getWorkBySlug(slug: string): Work | undefined {
  return latestWorks.find((work) => work.slug === slug);
}

export function isExternalUrl(url: string | undefined): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

export const featuredCaseStudies = latestWorks.filter(
  (w) => w.problem && w.result,
).slice(0, 3);
