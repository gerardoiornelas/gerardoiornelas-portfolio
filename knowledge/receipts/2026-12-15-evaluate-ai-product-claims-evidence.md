---
title: Before You Buy—or Fear—an AI Capability, Ask for Evidence. Blog Article
type: task-receipt
status: partial
intent: Publish the Authority & Evidence article on evaluating AI product
  claims, built on the FTC's Aug. 27, 2026 finalized consent orders against Cox
  Media Group, MindSift and 1010 Digital Works.
sources:
  - knowledge/context.md
  - src/content/evaluate-ai-product-claims-evidence.md
  - src/images/blog/evaluate-ai-product-claims-evidence.webp
  - src/templates/blog-post.tsx
authorization:
  state: delegated
  source: User supplied the publication-ready article and featured image and
    instructed "commit and push to origin main".
  scope: Add the article, featured image and template SEO metadata, receipt and
    OKF/graph sync, then commit and push to main.
  valid_until: Task completion.
acceptance:
  status: partial
  human_review: pending
  reviewer: Pending Gerardo I. Ornelas review of the live page; automated checks passed.
  evidence:
    - Astro build compiled /blog/evaluate-ai-product-claims-evidence/index.html
      (42 pages).
    - Built page has the title "How to Evaluate AI Product Claims | Gerardo I.
      Ornelas", the www canonical, the supplied meta description, Article and
      BreadcrumbList schema and no FAQPage schema.
    - Both internal links
      (/blog/the-most-dangerous-ai-failures-still-look-normal/ and
      /blog/beyond-the-badge-capability-based-provenance/) are present in the
      built page and point at posts in the repo.
    - Site content tests (npm test) passed 3 of 3, AEO tests (npm run test:aeo)
      passed 10 of 10, and npm run typecheck reported 0 errors.
aar:
  expected: Publish the article with the supplied copy, the supplied 1600x900
    featured image, Article schema without FAQ schema, and both verified
    internal links.
  actual: Article, WebP featured image (resized to 1600x900 from the supplied
    2720x1530 JPEG) and topicConfig metadata added; schema and links confirmed
    in the built page.
  difference: The template hard-codes featured-image alt as "Featured image for
    <title>", so the supplied alt text is not rendered. The FTC announcement and
    case record are listed in frontmatter sources and linked inline.
  learning: None.
---

# Task receipt

## After Action Review

See the structured aar answers and acceptance evidence above.
