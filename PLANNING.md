# Planning — my-personal-blog (Sourav Sarker Suvra)

**Last updated:** 2026-11-30  
**Live:** https://my-personal-blog-ivory.vercel.app  
**Repo:** https://github.com/Souravsuvro/my-personal-blog  
**Stack:** Vite · React 18 · TypeScript · Tailwind · Framer Motion · React Router (lazy)

## Goals
- Position the site as a professional product-engineer presence that reduces client intake friction.
- Offer free, browser-local AI tools (no paid API cost) that help visitors draft briefs, replies, and scope sketches.
- Turn templates into a usable design + code sandbox so clients can leave with something concrete.
- Keep everything production-ready, SEO-complete, and secure by default.

## Architecture decisions
- **On-device AI Desk** (`/tools`): transformers.js + optional SmolLM2-style WASM path. No server keys. localStorage autosave.
- **Scope sketch**: deterministic bands from service + budget so clients can self-qualify early.
- **Template studio** (`/templates`): catalog + live sandboxed iframe preview + drag-and-drop page builder + code export (clipboard, download, CodeSandbox, share).
- **Commercial pages**: Services, Pricing, Products, FAQ, Privacy, Terms — unique SEO content + verified profile links.
- **Security**: vercel.json headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy). SPA rewrites.

## Verified profile links (only unambiguous matches)
- GitHub: https://github.com/Souravsuvro
- LinkedIn: https://www.linkedin.com/in/sourav007/
- X: https://x.com/S_Sarker_Suvro
- Upwork: https://www.upwork.com/freelancers/~01e8a86a48ee1b8c7b
- ORCID: https://orcid.org/0009-0000-5700-5687
- Portfolio: https://my-personal-blog-ivory.vercel.app
- Email: suravsuvra007@gmail.com (site) / souravsuvro007@gmail.com (GitHub)

Fiverr profiles with similar names were **not** linked — identity match was ambiguous.

## Feature map
| Route | Purpose |
|-------|---------|
| `/` | Hero, proof, AI Desk teaser, selected work, contact |
| `/tools` | AI Desk — brief composer, reply drafter, prompt forge, clarity coach, scope sketch, WhatsApp hand-off |
| `/templates` | Template catalog + live sandbox builder (drag blocks, editable code, iframe preview, export/share) |
| `/services` | Service offerings with outcomes |
| `/pricing` | Transparent bands + engagement models |
| `/products` | Digital products / kits |
| `/fit` | Fit sketch — weeks vs public price bands, phase plan, markdown / WhatsApp export |
| `/faq` | Common questions (intake, process, IP, payment) |
| `/privacy` · `/terms` | Legal |
| `/blog` · `/games` | Content & experiments |

## Success metrics (directional)
- Client can leave a structured brief without a discovery call.
- Template sandbox produces shareable HTML/TSX in < 2 minutes.
- All primary nav + footer links resolve; sitemap and OG tags valid.
- No paid third-party AI cost for core tools.

## Non-goals
- Paid LLM backends for the public AI Desk.
- Full multi-user auth or CMS for this repo (keep static + client-side).
- Linking unverified freelance profiles.

Signed deploy stamp: 2026-12-03. Fit sketch remains at /fit.
