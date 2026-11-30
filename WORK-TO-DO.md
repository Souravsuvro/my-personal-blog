# Work to do — my-personal-blog

**Status as of 2026-11-30 (post Template sandbox upgrade)**

## Done
- [x] AI Desk (`/tools`) with service chips, scope sketch, autosave, WhatsApp, download
- [x] Services, Pricing, Products, FAQ, Privacy, Terms pages + routes
- [x] Verified profile links in Navbar, Footer, Hero, siteLinks.ts (GitHub, LinkedIn, X, Upwork, ORCID)
- [x] Security headers + SPA rewrites in vercel.json
- [x] Sitemap with commercial + legal routes
- [x] Template Designs catalog + basic page builder (drag reorder, undo/redo, copy/download)
- [x] **Upgrade Template Designs to professional sandbox** (live iframe preview, previewHtml per template, CodeSandbox export, share, theme-aware UI)

## Next (priority order)
1. **Verify live deployment** of `/services`, `/pricing`, `/products`, `/faq`, `/privacy`, `/terms`, `/templates` after this push. Hard-refresh or purge Vercel cache if 404s appear.
2. **Light-mode contrast audit** on AI Desk and Template builder inputs (ensure placeholders and borders remain readable).
3. **JSON-LD** on Home + Services + FAQ (Person, Service, FAQPage).
4. **Intake → WhatsApp deep link** pre-filled from AI Desk brief + scope band.
5. **Template builder persistence** — localStorage draft restore + optional URL-encoded share state.
6. **Performance** — confirm lazy routes + Speed Insights; add `loading="lazy"` to any remaining images.
7. **Email consistency** — align site mailto with GitHub public email if desired.
8. **Optional** — add Behance / Dribbble only if a profile is unambiguously the same person.

## Deployment
- Branch: `master`
- Host: Vercel (auto-deploy on push)
- Production: https://my-personal-blog-ivory.vercel.app

## Notes for future PRs
- Keep on-device AI optional and progressive-enhancement style.
- Prefer deterministic scope/pricing helpers over free-form LLM for budget bands.
- Never commit secrets or third-party API keys for the public tools.
