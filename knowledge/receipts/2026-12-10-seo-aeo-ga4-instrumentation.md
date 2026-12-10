---
title: SEO Canonical Normalization, GA4 Measurement Events, and llms.txt Sync
type: task-receipt
status: verified
intent: Normalize canonical URLs to trailing slashes, add 4-layer GA4 measurement events, and sync llms.txt and llms-full.txt with all published articles.
sources:
  - knowledge/context.md
  - src/components/Seo/Seo.tsx
  - src/components/Contact/Contact.tsx
  - src/layouts/Document.astro
  - static/llms.txt
  - static/llms-full.txt
authorization:
  state: delegated
  source: 'User requested SEO/AEO/GA4 improvements ("do it") and approved pushing to prod ("push to prod").'
  scope: Canonical URL normalization, GA4 event instrumentation, llms.txt/llms-full.txt sync, OKF/graphify sync, and commit/push to main.
  valid_until: Task completion.
acceptance:
  status: verified
  human_review: accepted
  reviewer: Gerardo I. Ornelas authorized push to prod; site content tests (3/3), TypeScript checks, Astro build (41 pages), and canonical URL check passed.
  evidence:
    - Site content tests (node --test scripts/site-content.test.mjs) passed 3 of 3.
    - TypeScript checks (npm run typecheck) completed with 0 errors.
    - Astro build compiled 41 pages with canonical URLs normalized to trailing slashes.
    - GA4 events (article_engaged_read, cta_click, outbound_link_click, briefing_request_submit) added across Document.astro and Contact.tsx.
    - static/llms.txt and static/llms-full.txt updated with 6 recent articles and AEO direct answers.
aar:
  expected: Implement canonical trailing-slash normalization, GA4 qualification/outcome events, and llms.txt sync without breaking build or types.
  actual: All changes implemented and verified by tests, typecheck, and 41-page Astro build.
  difference: None.
  learning: None.
---

# SEO Canonical Normalization, GA4 Measurement Events, and llms.txt Sync

## Context

Implemented the initial SEO, AEO, and Google Analytics measurement improvements for `gerardoiornelas.com` so discovery, engagement, qualification, and outcome layers can be tracked cleanly.

## Change

- Normalized `getCanonicalUrl` in `src/components/Seo/Seo.tsx` to append trailing slashes on non-root routes, matching `@astrojs/sitemap` and internal links.
- Added View-Transition-safe (`astro:page-load`) GA4 events (`article_engaged_read`, `cta_click`, `outbound_link_click`) in `src/layouts/Document.astro` and `briefing_request_submit` in `src/components/Contact/Contact.tsx`.
- Synced `static/llms.txt` and `static/llms-full.txt` with the 6 most recent articles (`ai-search-visibility-measurement-not-revenue`, `system-prompt-is-not-the-policy`, `agency-is-not-another-click`, `always-on-ai-interruption-contract`, `ai-memory-wearables-bystander-role`, `ai-search-form-the-question`).

## Verification

`npm run test` (3/3 passed), `npm run typecheck` (0 errors), `npm run build` (41 pages compiled), `npm run okf:validate`.

## After Action Review

**Expected:** Implement canonical URL normalization, GA4 events, and `llms.txt` sync cleanly.

**Actual:** Implemented and verified by tests, typecheck, Astro build, and OKF validation.

**Difference:** None.

**Learning:** None.
