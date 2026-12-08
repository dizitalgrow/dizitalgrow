# Blog pipeline: state and owner actions

Data read from Sanity (project `hlkd9o16`, dataset `production`, public read API) on 2026-12-08.

## Posts in Sanity today

| Slug | editorialStatus | publishedAt | Featured image | authorRef | Category |
| --- | --- | --- | --- | --- | --- |
| how-to-grow-your-business-online | *(empty)* | 2026-10-26 | no | no | AI & Digital Marketing |
| ai-tools-grow-your-business-2026 | *(empty)* | 2026-11-01 | no | no | AI & Digital Marketing |
| best-website-platform-for-small-business-india | draft | — | no | no | Web Development |
| website-security-for-small-business-checklist | draft | — | no | no | Web Development |
| whatsapp-business-automation-small-business-guide | draft | — | no | no | AI Tools and Automation for Business |
| meta-ads-for-small-business-first-campaign-india | draft | — | no | no | Meta Ads and Conversions API Tracking |
| meta-pixel-vs-conversions-api | draft | — | **yes** | no | Meta ads and Conversions API tracking *(case variant)* |
| google-ads-for-small-business-first-search-campaign | draft | — | no | no | Google Ads |
| google-ads-conversion-tracking-calls-forms-whatsapp-clicks | draft | — | no | no | Google Ads |
| local-seo-india-guide-small-businesses | draft | — | no | no | SEO and AI Search |
| keyword-research-for-small-business-free-tools | draft | — | no | no | SEO and AI Search |
| mobile-app-vs-website-for-business | draft | — | no | no | Mobile & Web Apps |

There are **0 author documents**.

## Publishing gate (built, switched off)

`POST_FILTER` in `src/lib/sanity/queries.ts` adds `editorialStatus == "published" && defined(publishedAt)` to every post query (listing, post page, category pages, related posts, sitemap) when the environment variable `BLOG_PUBLISH_GATE=true` is set.

It is **off** because turning it on today would hide **all 12 posts** (10 are `draft` with no date; 2 have a date but no status).

**Owner choice (a) — backfill, then switch on:**
1. In Studio, for each post you want live: set *Editorial Workflow Status* = Published and set *Publication Date*.
2. Add `BLOG_PUBLISH_GATE=true` to the hosting environment and redeploy.

**Owner choice (b) — ship the gate later:** leave the variable unset; nothing changes.

## Schema changes (in `sanity/schemaTypes/`, not deployed)

Deploy with `cd sanity && npx sanity deploy` (Studio) and `npx sanity schema deploy` after you approve. The schema only adds validation and options; no data migration is needed.

| Field | Change |
| --- | --- |
| `category` | Dropdown with the fixed list (`src/constants/blog-categories.ts`). Existing values outside the list still load; Studio flags them. Fix *meta-pixel-vs-conversions-api* to "Meta Ads and Conversions API Tracking". |
| `publishedAt` | Required when status is Published. No longer auto-filled with "now" on create. |
| `featuredImage` | Required (with alt) when status is Published. |
| `authorRef` | Required when status is Published. |
| `editorialStatus` | New posts start as Draft (was Published). |
| `ctaConfiguration.targetService` | Adds `seo-visibility` and `conversion-tracking` (front end presets added). |
| new type `testimonial` | Real, approved client quotes only. Nothing renders until one has *Client approved publication* ticked. |

## Front end changes

- Posts and cards show the published date and, when different, the updated date (`en-IN`, IST).
- Byline and an "About the author" box use `authorRef` (name, photo, designation, bio, LinkedIn). With no author document, they fall back to the post's `author` string and a neutral team blurb. The old fallback that claimed "Over 8 years…" was removed.
- `featuredImage` renders with alt and caption on the post page and on 16:9 cards; og:image uses `socialImage`, then `featuredImage`, then the generated brand image.
- FAQ answers stay in the HTML when collapsed (only 1 of 8 was in the HTML before).
- Root `app/loading.tsx` removed: it made every page stream its content into a hidden `<div>` outside `<main>`, so crawlers that don't run JavaScript (and text fetchers) saw a spinner. This explains the "empty table cells / 4 of 14 sources" in the audit's text fetch.
- Blog index: H1 → H2 section headings → H3 cards; crawlable `?page=N` pagination (12 per page); the Meta category case variants are merged.
- Each post has a "Related service" block (category → service mapping in `src/constants/blog-categories.ts`) plus related posts by category.
- Sanity webhook endpoint `POST /api/revalidate` (see the file header for setup; needs `SANITY_REVALIDATE_SECRET`).

## Orphan post

`/blog/how-indian-saas-companies-improve-conversion-rates-cro-guide` is **not produced by this codebase**: it appears nowhere in the repo or its git history, there is no published Sanity document with that slug (unpublished drafts are not visible without a token), and the locally built sitemap does not list it. It is most likely served by an older deployment or a cached build. After this branch deploys it should return 404. If it still resolves, check the hosting project for a stale deployment. If the URL has backlinks or traffic, consider a 301 to `/blog` (needs your approval).

## Owner actions

1. Create author documents (name, slug, designation, bio, photo with alt, LinkedIn). Link them from each post's *Author Reference Profile*.
2. Upload the 12 featured images (1600x900) with alt text and a one-line caption.
3. Choose (a) or (b) for the publishing gate.
4. Approve the schema deploy.
5. Set up the Sanity webhook and `SANITY_REVALIDATE_SECRET`.
