/** Grounding text for site Q&A. Keep factual; omit unknown metrics. */

export const SITE_KNOWLEDGE = `
Sourav Sarker Suvra (Sourav Suvra) is a full-stack product engineer working between the UK and Bangladesh.
He builds conversion-focused websites, web apps, and practical AI intake tools with React, TypeScript, Next.js or Vite, and Tailwind.
Contact email: suravsuvra007@gmail.com
GitHub: https://github.com/Souravsuvro
LinkedIn: https://www.linkedin.com/in/sourav007/
X: https://x.com/S_Sarker_Suvro
Upwork: https://www.upwork.com/freelancers/~01e8a86a48ee1b8c7b
ORCID: https://orcid.org/0009-0000-5700-5687
Public site (canonical): https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app/

Services: product/marketing websites; web applications (auth, dashboards, APIs); AI-assisted product features (intake, on-device helpers); brand systems for the web; UX and technical audits.
Pricing bands (indicative, 2026): Audit from USD 400; landing/brochure USD 2,000–6,000; product website USD 5,000–12,000; web app v1 from USD 8,000. Fixed fee against written scope is typical. Hourly short fixes via Upwork.
How to start: use AI Desk at /tools to draft a brief, or email a goal, audience, deadline, and budget band.

AI Desk (/tools): free browser tools — project brief, email/WhatsApp reply, scope sketch, prompt forge, copy clarity scoring, optional on-device rewrite. No visitor API key. Drafts stay in localStorage until cleared.
Site Ask (/api/ask-site): answers questions about this site from published pages only. It does not run code, browse the private web, or give legal/medical/financial advice.

Templates (/templates): free UI patterns (portfolio, landing, dashboard, commerce, blog, resume, case study) with live preview, copy/download, and a page builder that exports HTML/TSX.
Brain games: /games
Blog: /blog with RSS at /rss.xml
Resources: /resources — public docs and tools Sourav actually uses (React, TypeScript, MDN, Netlify, Vite).
Legal: /privacy /terms /faq

Selected work (live URLs only when public):
- MarketFlick AI landing: https://market-flick-landing.vercel.app/ source https://github.com/Souravsuvro/market-flick-landing — conversion landing for an AI market-intelligence product.
- Related product repo: https://github.com/Souravsuvro/market-flick-ai demo https://market-flick-ai.vercel.app
- Personal finance dashboard: https://personal-finance-app-navy.vercel.app/ source https://github.com/Souravsuvro/personal-finance-app
- Money transfer product site: https://www.hamadaninternational.co.uk/ (Laravel/PHP, live commercial site)
- Doctor appointment admin: https://doctor-appointment-dashboard-nine.vercel.app/ source https://github.com/Souravsuvro/doctor-appointment-dashboard
- Quantum Leaps education UI: https://quantum-leap-site.vercel.app/ source https://github.com/Souravsuvro/quantum-leap-site
- This portfolio: https://github.com/Souravsuvro/my-personal-blog
- Related AI portfolio codebase: https://github.com/Souravsuvro/AI-Powered-Portfolio-Website
- Oxilar Bangladesh (construction chemicals): https://oxilarbd.com source https://github.com/Souravsuvro/oxilar-bangladesh-construction-chemical-manufacturing-and-trading-site
- Ecommerce source (no public live URL listed): https://github.com/Souravsuvro/ecommerce-project

Do not invent awards, clients, revenue, or conversion percentages. If something is not listed here, say you do not have that detail and point to email or /#contact.
`.trim();

export type KnowledgeHit = { score: number; text: string };

function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9/#.+\- ]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

export function retrieveKnowledge(question: string, limit = 4): KnowledgeHit[] {
  const words = tokenize(question);
  if (!words.length) return [];
  const chunks = SITE_KNOWLEDGE.split(/\n\n+/).map((text) => text.trim()).filter(Boolean);
  const scored = chunks.map((text) => {
    const hay = text.toLowerCase();
    const score = words.reduce((sum, w) => sum + (hay.includes(w) ? 1 : 0), 0);
    return { score, text };
  });
  return scored
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function localAnswer(question: string): string {
  const hits = retrieveKnowledge(question);
  if (!hits.length) {
    return "I only answer from this site’s published pages. Try asking about services, pricing, AI Desk, a project, or how to get in touch — or email suravsuvra007@gmail.com.";
  }
  return hits.map((h) => h.text).join("\n\n");
}
