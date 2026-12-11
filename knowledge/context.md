---
title: Gerardo I. Ornelas Portfolio Context
type: architecture
updated: 2026-12-11
status: active
sources: [AGENTS.md, knowledge/reference.md]
---

# Working context

This Astro + React repository owns Gerardo I. Ornelas’s public portfolio. Crittora leads mortgage AI governance. XEO Director by XEO Labs supports AI visibility. WUN.ai creates signed Web Utility Nodes: small tools built on one open interface that people and AI agents can use safely. APP research connects Gerardo’s work across these projects. Reasoning proposes; authority decides.

Read the touched source and only the matching references below. Expand if the task crosses boundaries or evidence is missing. Repository source and approved decisions outrank generated Graphify retrieval. Never commit secrets, private user data, or production receipts.

| Task | Read next |
| --- | --- |
| UI-GATES public copy, loop, authority, or portable skill | the portable skill source `skills/uig/SKILL.md` and `docs/compound-engineering/ui-gates-canon.md` plus `knowledge/lessons/uig-consistency.md` |
| UI-GATES workflow, gates, receipts, or learning behavior | Canon above and `docs/compound-engineering/operating-system.md` |
| Public positioning, research hub, or social content | `docs/authority-engine.md`, `src/views/research.tsx`, `src/views/corrections.tsx`; for social, `docs/social-editorial-system.md` |
| Site framework, builds, routes, or migration parity | `README.md` and `knowledge/receipts/2026-09-13-astro-react-migration.md` |
| Learning from receipt failures or evaluating lessons | `docs/compound-engineering/receipt-learning.md`; `npm run uig:learn -- --help`; `npm run uig:learn -- stats` prints the all-time usage ledger (global `~/.uig/tracking.jsonl`) followed by instrumented evaluation totals; `npm run uig:learn -- usage` prints usage only; the installed `uig-usage` command prints the same ledger with no prefix (`npm run uig:usage` when not installed); `npm run uig:recover -- --help` grades a frozen payload's recoverability |
| Creating a receipt | `npm run okf:receipt -- --help`; `knowledge/receipt-authoring.md` only if needed |
| Validator or receipt generator changes | `scripts/validate-okf.js`, affected helper/tests; run `npm run okf:test` |
| Evaluating token efficiency | `docs/compound-engineering/pilots/2026-09-13-v2/report.md` |
| Other lessons or historical context | `knowledge/lessons/index.md` or `knowledge/reference.md`, only as needed |

Astro routes live in `src/pages/`; React page bodies and metadata live in `src/views/`. `static/` supplies public assets and `npm run build` writes `public/`. The existing React/MUI design, Markdown dialect, route slugs, forms, and downloadable skills are preserved.

UI-GATES was de-prioritized from the landing page on 2026-10-09 (receipts `knowledge/receipts/2026-10-09-uig-landing-deprioritization.md` and `knowledge/receipts/2026-10-09-hero-cta-uig-demotion.md`, Jira WUN-24): the homepage `#uigates` segment was removed, the hero CTA became 'Request a Briefing', the Projects cards at that time were Crittora / XEO Director / WUN.ai Ecosystem Engineering (receipts `2026-10-09-projects-cards-xeo-wun.md`, `2026-10-09-xeo-card-refinements.md`), and `/uig/` is now a redirect to https://github.com/gerardoiornelas/uigates. On 2026-10-12, the MicroMedia section was unified into the Research & Field Notes gradient segment (receipt `knowledge/receipts/2026-10-12-micromedia-flow-unification.md`), eliminating the standalone teal segment for cohesive dark theme flow, and button typography was centralized in the theme provider (receipt `knowledge/receipts/2026-10-12-button-typography-theme-provider.md`) eliminating hardcoded button styles. On 2026-10-17 (Jira WUN-19, receipt `knowledge/receipts/2026-10-17-wun-19-public-rewrite.md`), public capability claims were bounded to design vs. implementation vs. measurement, and the status-labeled Research & Field Notes layer was added at `/research/`, `/research/verifiably-human/`, `/research/trust-stack/`, and `/corrections/`, with inline UI-GATES measured findings (`#measured`, `#research`) on `/research/` while preserving `/uig/` as a redirect to GitHub.
On 2026-12-10 (plan `plans/portfolio-aeo-score.md`, receipt `knowledge/receipts/2026-12-10-aeo-score-verified-proof.md`, status partial), verified facts moved into `src/content/profile.ts`, which feeds the visible experience, FAQ, contact details and the business/service JSON-LD in `Seo.tsx`. Unsupported logo tooltips were removed, each page has one h1, sizer images no longer carry empty alt, and blog posts get sitemap `lastmod`. `npm run test:aeo` (`scripts/site-aeo.test.mjs`) guards this. Not pushed or deployed; copy approval, APP authorship (Gerardo vs. Crittora) and a live XEO re-score (baseline 51/100) are pending.

Authorship, confirmed by Gerardo on 2026-12-10: Gerardo I. Ornelas authored the Agent Permission Protocol (APP); Crittora stewards it, and Violetek is a partner in Crittora. This closes the authorship question left pending above.

On 2026-12-11, the [WUN.ai relaunch](receipts/2026-12-11-wun-web-utility-nodes.md) updated the [Projects card](../src/components/Projects/Projects.api.ts), [practice and company facts](../src/content/profile.ts), both llms files and the structured data. Violetek created WUN.ai. The published [Organizational Singularity essay](../src/content/the-organizational-singularity.md) retains the author’s original account. The portfolio publish gate still requires Gerardo’s approval.

Follow `AGENTS.md` for authorization, required validation, and OKF/graph refresh before commit or push. `okf:validate` checks staged content; with an empty index it checks only the working bundle. A structurally valid receipt does not prove authorization, evidence truth, or human acceptance. Record pending human review as partial. The first pilot did not meet the token-reduction target; the follow-up comparison found 12.61% fewer worker tokens with all automated checks passing, while paired overhead and hook-first evaluations did not support a net token-savings claim. See `docs/compound-engineering/pilots/2026-09-13-v2/report.md` and `/research/#measured` when evaluating efficiency.
