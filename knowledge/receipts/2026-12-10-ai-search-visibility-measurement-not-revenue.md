---
title: AI Visibility Is Measurable. It Still Isn’t Revenue. Blog Article
type: task-receipt
status: verified
intent: Publish AI Search & Measurement article explaining how to measure AI-search visibility across discovery, engagement, qualification, and outcome layers without confusing visibility with revenue.
sources:
  - knowledge/context.md
  - src/content/ai-search-visibility-measurement-not-revenue.md
  - src/images/blog/ai-search-visibility-measurement-not-revenue.webp
  - src/templates/blog-post.tsx
authorization:
  state: delegated
  source: 'User requested adding article ("AI Visibility Is Measurable. It Still Isn’t Revenue.") and approved merging/pushing to prod.'
  scope: Publication of the article, user-supplied featured image, template SEO metadata, Article + FAQPage schema, receipt, OKF/graphify sync, and commit/push to main.
  valid_until: Task completion.
acceptance:
  status: verified
  human_review: accepted
  reviewer: Gerardo I. Ornelas authorized merge to prod; automated Astro build (40 pages), site content tests (3/3), and TypeScript checks passed.
  evidence:
    - Astro build compiled /blog/ai-search-visibility-measurement-not-revenue/index.html with responsive WebP images (40 pages).
    - Structured data (Article, BreadcrumbList, FAQPage) configured via frontmatter and topicConfig.
    - Site content tests (node --test scripts/site-content.test.mjs) passed 3 of 3.
    - TypeScript checks (npm run typecheck) completed with 0 errors.
aar:
  expected: Publish article with content, featured image, SEO metadata, and Article + FAQPage schema while preserving Google-only scope and non-causal revenue bounds.
  actual: Content, WebP featured image, metadata, and JSON-LD added; Google-only scope and Dec. 1 / Dec. 9 documentation bounds preserved.
  difference: Used user-uploaded WebP diagram directly as featured image; de-wrapped Google Calendar redirect URLs; omitted redundant site-name suffix from metaTitle because Seo.tsx appends it.
  learning: None.
---

# AI Visibility Is Measurable. It Still Isn’t Revenue. Blog Article

## Context

Story ID `hci-developers-google-com-2026-12-01-ai-visibility-measurement-not-revenue`. Content ID `hci-developers-google-com-2026-12-01-ai-visibility-measurement-not-revenue-website-article`. Canonical source: Google Search Central (Dec. 1, 2026 and Dec. 9, 2026). Research status: official vendor documentation + bounded synthesis; not independent validation or a revenue claim.

## Change

- Added `src/content/ai-search-visibility-measurement-not-revenue.md` (slug `/ai-search-visibility-measurement-not-revenue`, date 2026-12-10) with target question, direct answer, article body, primary sources, internal links, and FAQ.
- Added featured image `src/images/blog/ai-search-visibility-measurement-not-revenue.webp` (from user upload).
- Added `topicConfig` entry in `src/templates/blog-post.tsx` for meta title, description, keywords, about entities, and Article/BreadcrumbList/FAQPage schema.

## Verification

`npm run test` (3/3 passed), `npm run typecheck` (0 errors), `npm run build` (40 pages compiled), `npm run okf:validate`.

## After Action Review

**Expected:** Publish article with metadata and Article + FAQPage schema, preserving Google-only scope and non-causal bounds.

**Actual:** Published locally and verified by build, tests, typecheck, and OKF validation.

**Difference:** Used user-uploaded WebP diagram directly as featured image; de-wrapped Google Calendar redirect URLs; omitted redundant site-name suffix from `metaTitle` because `Seo.tsx` appends `| Gerardo I. Ornelas`.

**Learning:** None.
