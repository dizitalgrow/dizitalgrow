## Summary

This raises the site's SEO baseline without a redesign. Brand colours, type, 2px radii and the no-shadow rule are unchanged. Full numbers are in `docs/seo/results.md`; the before state is in `docs/seo/baseline.md`.

**Phase 9: agent and skills.** Adds `.claude/agents/dizitalgrow-site.md` and the `seo-page-audit`, `blog-post-to-spec`, `featured-image` and `new-page-seo` skills, plus these scripts:
- `scripts/route-inventory.mjs`
- `scripts/validate-structured-data.mjs`
- `scripts/featured_image.py`

**Phase 1: technical**
- Sitemap is built from Sanity: real `lastmod` on posts and categories, none on static pages, Meta category variants merged.
- `robots.txt` allows everything except `/api/`.
- `metadataBase` is set, og:locale is `en_IN` on every route, and there's a generated brand OG image (`app/opengraph-image.tsx`).
- Titles are ≤ 60 characters and descriptions ≤ 160 on all 85 routes. Before: 29 and 11 routes over the limit.
- `/work` is honestly titled as concept projects.
- Removed the root `loading.tsx`, which streamed every page's body into a hidden `<div>` outside `<main>`.

**Phase 2: blog pipeline**
- Optional publish gate via `BLOG_PUBLISH_GATE=true`. It is **off**, because it would hide all 12 current posts.
- Fixed category list, author byline and box, Related service, related reading, and en-IN dates with an "Updated" date.
- Sanity schema validation and a `testimonial` type. **Not deployed.**
- `POST /api/revalidate` webhook endpoint.

**Phase 3: structured data**
- `src/lib/seo/jsonld.ts` with one `@id` Organization.
- Removed the unconfirmed Bengaluru address and a fake SearchAction.
- Service, FAQ and Breadcrumb markup on service pages; `WebApplication` in INR on tools; `BlogPosting` with a Person author.
- Validator: 0 errors on 85 URLs.

**Phase 4: on-page**
- 21 heading-level skips fixed.
- Collapsed FAQ answers stay in the HTML.
- Fixed the "Solutions" breadcrumb on service pages.
- Contrast and form-label fixes.
- Related reading links from services, solutions, industries and tools to the blog.

**Phase 5: local.** `src/lib/seo/business.ts` holds the business facts. The address and Business Profile blocks render only once real data is filled in.

**Phase 6: conversion**
- CTAs standardised on "Discuss Your Project".
- Mobile sticky CTA bar with WhatsApp.
- Proof and team sections render only from approved testimonials and real author documents, so nothing shows yet.
- Soft CTA on career tools.
- Hero options are proposed in `docs/seo/positioning-options.md` and not applied.

**Phase 7: performance**
- The hero H1 uses a CSS reveal instead of waiting for framer-motion to hydrate. Home mobile LCP went from 8.2 s to 3.5 s (lab).
- The unverified "< 0.8s LCP" hero metric is now "Core Web Vitals focus".

## Lighthouse (local lab, mobile)

| Page | Perf | A11y | SEO | LCP |
| --- | --- | --- | --- | --- |
| / | 57 → 77 | 94 → 100 | 92 → 100 | 8.2 → 3.5 s |
| /services/web-development | 65 → 85 | 100 → 100 | 100 → 100 | 6.3 → 3.5 s |
| /blog | 69 → 82 | 98 → 100 | 100 → 100 | 4.7 → 3.5 s |
| /industries/healthcare | 77 → 82 | 96 → 100 | 100 → 100 | 3.6 → 3.6 s |
| /tools/gst-calculator | 76 → 77 | 96 → 100 | 100 → 100 | 4.1 → 4.0 s |
| blog post | 63 → 63 | 95 → 100 | 100 → 100 | 5.6 → 4.8 s |

On desktop, performance is 99–100 on all six pages.

## Needs owner input

- [ ] **City / address and Google Business Profile URL.** Fill in `src/lib/seo/business.ts`. Nothing renders until then.
- [ ] **Testimonials.** Real client quotes with client approval, entered in Sanity with *approved* ticked.
- [ ] **Author profiles.** Create author documents in Sanity and link them from each post.
- [ ] **Featured images.** Upload 1600x900 images with alt text for the 12 posts (`scripts/featured_image.py` can make them).
- [ ] **Approve the Sanity schema deploy:** `npx sanity schema deploy` and Studio deploy.
- [ ] **Publish gate.** (a) Backfill status and dates, then set `BLOG_PUBLISH_GATE=true`; or (b) leave it off. See `docs/seo/blog-pipeline.md`.
- [ ] **Services vs solutions overlap.** Re-aim or 301 the two high-overlap pairs. See `docs/seo/cannibalisation.md`.
- [ ] **Hero positioning.** Pick option A, B or C in `docs/seo/positioning-options.md`.
- [ ] **Sanity webhook.** Set `SANITY_REVALIDATE_SECRET` in hosting and add the webhook to `/api/revalidate`.
- [ ] **LCP claims.** `site-data.ts` ("< 1.0s LCP") and `solutions-data.ts` ("LCP < 1.0s") need a real measurement or softer wording.
- [ ] **Orphan post.** `/blog/how-indian-saas-companies-improve-conversion-rates-cro-guide` isn't produced by this code; check the hosting project for a stale deployment.

## Test plan

- [x] `npm run lint`
- [x] `npx tsc --noEmit`
- [x] `npm test` (31 pass)
- [x] `npm run build`
- [x] `node scripts/route-inventory.mjs`: 85 routes, 0 issues
- [x] `node scripts/validate-structured-data.mjs`: 0 errors
- [ ] After deploy: PageSpeed Insights field data, Rich Results Test on a service page and a post, resubmit the sitemap in Search Console

🤖 Generated with [Claude Code](https://claude.com/claude-code)
