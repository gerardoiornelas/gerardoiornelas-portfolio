---
title: "AEO Score: Verified Experience, FAQ, Business Structured Data, and
  Markup Fixes"
type: task-receipt
status: partial
intent: "Raise the gerardoiornelas.com AEO score (baseline 51/100, XEO ruleset
  v0.1, b2b-services) with true, visible proof: verified experience, a visible
  FAQ, contact details, business and service JSON-LD, one h1 per page, no
  empty-alt sizer images, sitemap lastmod, and refreshed llms.txt files."
sources:
  - knowledge/context.md
  - astro.config.mjs
  - src/lib/image.tsx
  - src/content/profile.ts
  - src/components/About/About.tsx
  - src/components/Faq/Faq.tsx
  - src/components/Contact/Contact.tsx
  - src/components/Footer/Footer.tsx
  - src/components/Seo/Seo.tsx
  - src/views/index.tsx
  - src/views/author/gerardo-i-ornelas.tsx
  - scripts/site-aeo.test.mjs
  - package.json
  - static/llms.txt
  - static/llms-full.txt
authorization:
  state: delegated
  source: Gerardo asked for the plan
    /Users/ornelastechnologies/glitch/plans/portfolio-aeo-score.md to be
    executed locally.
  scope: Local implementation, tests, local commits, OKF record and graph refresh.
    Push, deploy, and publishing are not authorized.
  valid_until: Task completion; push and deploy need separate explicit approval.
acceptance:
  status: partial
  human_review: pending
  reviewer: "Pending: Gerardo I. Ornelas to approve the new public copy."
  evidence:
    - "Local commit f372d83: one h1 per page, no empty-alt sizer images, sitemap
      lastmod for blog posts."
    - "Local commit 137452a: verified experience, visible FAQ, contact details,
      business JSON-LD; unsupported logo tooltips removed."
    - npm run typecheck passed.
    - npm test passed 3 of 3.
    - npm run test:aeo passed 10 of 10.
    - npm run test:browser passed on 40 routes at 1440 and 390 widths.
    - npm run okf:test 78 of 79; the one failure (distributed skill preserves
      the authority and learning contract) was present before any change.
    - Not pushed and not deployed; live XEO re-score not yet run (estimate about
      90, unmeasured).
aar:
  expected: Add verified, visible AEO proof and fix markup faults without breaking
    build, tests, or layout.
  actual: Implemented across two local commits plus a third with the AEO test,
    llms.txt refresh and this record; all automated checks pass except one
    pre-existing okf:test failure.
  difference: "Not yet accepted: copy approval, APP authorship (author page says
    Gerardo, new facts text says Crittora), and a live re-score after publishing
    are pending."
  learning: None yet; revisit after the live re-score compares the estimate with
    the measured score.
---

# Task receipt

## After Action Review

See the structured aar answers and acceptance evidence above.
