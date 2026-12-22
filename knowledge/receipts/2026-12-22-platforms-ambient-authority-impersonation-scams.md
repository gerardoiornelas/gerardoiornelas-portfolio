---
title: The Scam Can Start With the Interface That Looks Official. Blog Article
type: task-receipt
status: verified
intent: Add the Authority & Trust article on how online platforms lend ambient
  authority to impersonation scams, grounded in the FTC's Sept. 2026 public
  comment inquiry, Oct. 22, 2026 GovAssist/Entry complaint, and Oct. 2026
  Impersonation Rule update.
sources:
  - knowledge/context.md
  - src/content/platforms-ambient-authority-impersonation-scams.md
  - src/images/blog/platforms-ambient-authority-impersonation-scams.webp
  - src/templates/blog-post.tsx
authorization:
  state: delegated
  source: User supplied the publication-ready article packet and featured diagram
    and instructed "commit and pusth to origin main".
  scope: Add the article, WebP featured image, template SEO metadata, OKF
    receipt and graph refresh, then commit and push to origin main.
  valid_until: Task completion.
acceptance:
  status: verified
  human_review: accepted
  reviewer: Gerardo I. Ornelas accepted the published article and receipt on
    2026-12-22.
  evidence:
    - Astro build compiled
      /blog/platforms-ambient-authority-impersonation-scams/index.html (43
      pages) with sitemap lastmod 2026-12-22.
    - Built page has title "How Platforms Lend Authority to Impersonation Scams
      | Gerardo I. Ornelas", www canonical, supplied meta description, Article
      and BreadcrumbList schema, and no FAQPage schema.
    - Both internal links (/blog/verifiably-human-part-1/ and
      /blog/beyond-the-badge-capability-based-provenance/) and all three FTC
      source links are present in the built HTML.
    - Site content tests (npm test) passed 3 of 3, AEO tests (npm run test:aeo)
      passed 11 of 11, and npm run typecheck reported 0 errors.
aar:
  expected: Add the article with the supplied copy, WebP featured diagram,
    Article schema without FAQPage, both verified internal links, and all three
    FTC primary sources.
  actual: Article, 1600x900 WebP featured image (from supplied 2000x1125 JPEG),
    and topicConfig metadata added; built HTML, schema, links, and sitemap
    verified locally.
  difference: None; commit, push, and live publication remain pending explicit
    approval per AGENTS.md authority rules.
  learning: None.
---

# Task receipt

## After Action Review

See the structured aar answers and acceptance evidence above.
