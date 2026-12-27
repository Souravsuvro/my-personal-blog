# Requirements completion register — my-personal-blog

| Field | Value |
|---|---|
| Repository | [Souravsuvro/my-personal-blog](https://github.com/Souravsuvro/my-personal-blog) |
| Default branch | `master` |
| Visibility | public |
| Primary language | TypeScript |
| Last push seen | 2026-12-26 |
| Audit date | 2026-12-27 |
| Auditor | Requirements pass under the github-ops rules. Tree, README, and open PRs. Not a runtime test. |
| Source of truth | This file for scope. Existing non-boilerplate `AGENTS.md` / `CLAUDE.md` / `PLANNING.md` still win on contributor mechanics. |

## Purpose

Personal portfolio and blog for Sourav Sarker, plus the studio tools that already live in this repo (AI desk, CMS, builder). Default branch is `master`, not `main`.

- **Live:** https://my-personal-blog-ivory.vercel.app
- **Host:** Vercel is production (`vercel.json`, live URL). Netlify exists (`netlify.toml`) as a secondary path and is the subject of open fix PRs. Do not delete either in a drive-by.
- **Stack evidence:** React 18, TypeScript, Vite, Tailwind, React Router, Supabase, Vitest. Also `PLANNING.md` and `WORK-TO-DO.md`.

## How a human or an agent must use this file

1. Do not start work that has no requirement ID below.
2. If the task is missing, add a requirement with status `NOT_STARTED` in the same PR, before the code.
3. Do not move a requirement to `DONE` without evidence (path, test command, or URL).
4. Status values: `DONE`, `PARTIAL`, `NOT_STARTED`, `FROZEN`, `OUT_OF_SCOPE`, `OPEN`, `UNVERIFIED`.
5. `OPEN` means an existing branch or pull request already tracks it. Do not start a second solution.
6. Do not merge to the default branch unless the owner explicitly says to merge.
7. Bot branches are not product branches: `dependabot/*`, `imgbot`, `gh-pages`. Never commit product work onto them.

## Branches at audit time

Human or long-lived branches (this register is committed here):

- `cursor/cloud-agent-1796230272461-528d9`
- `fix/netlify-deploy-hook-missing-secret`
- `fix/netlify-hook-soft-fail`
- `master` **(default)**
- `vercel/install-and-configure-vercel-s-86w60g`

Bot or publish branches (left untouched on purpose):

- `dependabot/npm_and_yarn/npm_and_yarn-e499c52073`
- `dependabot/npm_and_yarn/rollup-4.68.8`

## Open pull requests (do not merge from a docs pass)

- #4 fix: soft-fail Netlify hook trigger to prevent CI red on secondary de… (`fix/netlify-hook-soft-fail` → `master`)
- #3 Bump rollup from 4.28.0 to 4.69.0 in the npm_and_yarn group across 1 directory (`dependabot/npm_and_yarn/rollup-4.68.8` → `master`)
- #2 Bump the npm_and_yarn group across 1 directory with 15 updates (`dependabot/npm_and_yarn/npm_and_yarn-e499c52073` → `master`)

## Register

### REQ-BLOG-001 — Default branch is master

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** The default branch shall stay `master` until a dedicated rename PR says otherwise. Agents shall not open parallel `main` history.
- **Rationale:** A second default branch is how deploys and PRs fork.
- **Acceptance:**
  - [x] Repository default_branch is master
- **Evidence:** GitHub repository metadata.
- **Stop rule:** Do not rename the branch. Do not force-push.

### REQ-BLOG-002 — Documented public features

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** The public site shall keep theme toggle, responsive layout, markdown blog with search, and the AI desk at `/tools` (brief, reply, prompt, clarity score, optional on-device rewrite, no API key required for that path).
- **Rationale:** README feature list is the user-visible contract.
- **Acceptance:**
  - [x] README lists those features
  - [x] Vite + React Router app exists under `src/`
- **Evidence:** README.md Features.
- **Stop rule:** Do not remove `/tools` or replace React Router with another router.

### REQ-BLOG-003 — Dual host — do not 'simplify'

- **Status:** `OPEN`
- **Priority:** P0
- **Statement:** Production traffic shall stay on Vercel. Netlify configuration shall stay until PR #4 (soft-fail the Netlify hook) is decided. Agents shall not remove `netlify.toml` or `vercel.json` as cleanup.
- **Rationale:** Open PRs #4 and the Netlify hook branches exist because a hard failure was painting CI red.
- **Acceptance:**
  - [x] Both `vercel.json` and `netlify.toml` exist
  - [x] PR #4 is open: soft-fail Netlify hook
  - [ ] PR #4 not merged in this audit
- **Evidence:** https://github.com/Souravsuvro/my-personal-blog/pull/4 ; root tree.
- **Stop rule:** Do not merge PR #4, #3, or #2 from a documentation pass. Dependabot PRs #2 and #3 are dependency bumps only.

### REQ-BLOG-004 — Planning files are still in force

- **Status:** `PARTIAL`
- **Priority:** P1
- **Statement:** `PLANNING.md` and `WORK-TO-DO.md` shall be read before new features. This register does not replace them. If they disagree with this file, stop and reconcile in a PR.
- **Rationale:** Those files predate this register and may be more specific.
- **Acceptance:**
  - [x] Both files exist at the repo root
- **Evidence:** Root tree.
- **Stop rule:** Do not delete PLANNING.md or WORK-TO-DO.md.

### REQ-BLOG-005 — Secrets and CMS

- **Status:** `PARTIAL`
- **Priority:** P0
- **Statement:** Supabase service keys, EmailJS secrets, and Unsplash keys shall stay in environment variables. `.env.example` is the committed template. CMS, checkout, and the AI site builder must not be rewritten as part of unrelated work.
- **Rationale:** This repo has grown a CMS and builder. Drive-by rewrites break production.
- **Acceptance:**
  - [x] `.env.example` and `supabase/` exist
  - [ ] Builder and CMS behavior not re-tested in this audit
- **Evidence:** README env section; tree.
- **Stop rule:** Do not replace Supabase, do not commit `.env`, do not 'simplify' the builder by deleting routes.

### REQ-BLOG-006 — Tests

- **Status:** `PARTIAL`
- **Priority:** P1
- **Statement:** Changes to logic shall keep `npm run test` (Vitest) green. This audit did not run the suite.
- **Rationale:** README documents the test script.
- **Acceptance:**
  - [x] README documents `npm run test`
- **Evidence:** README.md Testing.
- **Stop rule:** Do not delete the test script to make CI pass.

## Toolchain — what is allowed to touch this repository

These tools are connected to the owner. They are not all in scope here.

| Tool | Rule for this repo |
|---|---|
| GitHub (`github-ops`) | Source of truth. Read this register before editing. Do not merge to the default branch, force-push, delete branches, or close issues without an explicit instruction. |
| Python PEP 8 reviewer | Does not apply. Do not reformat this repo with PEP 8 or Black. |
| Vercel | In use (`vercel.json` or a known production URL). Do not add a second host. |
| Netlify | In use (`netlify.toml`). Do not remove it in a cleanup. |
| Figma | Design reference only if a file URL is already in the repo. Do not redesign the UI from a blank file. |
| HyperFrames by HeyGen | Video only if a requirement ID in this register asks for video. |
| Metricool, Canva, Gamma | Marketing side-tools. Do not import their exports as application source, and do not put client tokens in git. |
| Whop | Not a payment rail unless a requirement names Whop. |
| ClickUp, Excalidraw, Google Drive | Notes, diagrams, and assets. They do not override this register. Do not dump Drive folders into the repo. |
| Wix | Only if this register or `wix.config.json` / `wix-blocks/` says this is a Wix app. |

If a tool is not named by a requirement, leave it alone.

## Verification note

This audit did not install dependencies, run test suites, or click through production. `DONE` means the repository already documents or contains the artifact. `PARTIAL` means the contract is written and the behavior was not re-executed. Re-check before telling a client the feature is finished.
