# SEO overhaul: results

Branch `seo-overhaul`, measured on 2026-12-08. Before numbers come from [baseline.md](baseline.md) (`main` at `ee96581`). Both runs used a local production build, Lighthouse 12 with simulated throttling, and the same live Sanity data. These are lab numbers from one machine. Treat differences of ±5 points as noise.

## Lighthouse: mobile

| Page | Perf before → after | A11y | Best Pr. | SEO | LCP before → after | TBT before → after |
| --- | --- | --- | --- | --- | --- | --- |
| / | 57 → **77** | 94 → **100** | 96 → 96 | 92 → **100** | 8.2 s → **3.5 s** | 730 → 520 ms |
| /services/web-development | 65 → **85** | 100 → 100 | 96 → 96 | 100 → 100 | 6.3 s → **3.5 s** | 480 → 290 ms |
| /industries/healthcare | 77 → 82 | 96 → **100** | 96 → 96 | 100 → 100 | 3.6 s → 3.6 s | 500 → 350 ms |
| /tools/gst-calculator | 76 → 77 | 96 → **100** | 96 → 96 | 100 → 100 | 4.1 s → 4.0 s | 350 → 330 ms |
| /blog | 69 → **82** | 98 → **100** | 96 → 96 | 100 → 100 | 4.7 s → **3.5 s** | 520 → 350 ms |
| /blog/local-seo-india-guide-small-businesses | 63 → 63 | 95 → **100** | 93 → 93 | 100 → 100 | 5.6 s → 4.8 s | 620 → 780 ms |

## Lighthouse: desktop

| Page | Perf before → after | A11y | SEO | LCP before → after |
| --- | --- | --- | --- | --- |
| / | 93 → **100** | 95 → **100** | 92 → **100** | 1.8 s → 0.8 s |
| /services/web-development | 93 → **100** | 100 → 100 | 100 → 100 | 1.7 s → 0.8 s |
| /industries/healthcare | 100 → 100 | 96 → **100** | 100 → 100 | 0.7 s → 0.7 s |
| /tools/gst-calculator | 100 → 100 | 96 → **100** | 100 → 100 | 0.8 s → 0.8 s |
| /blog | 100 → 100 | 99 → **100** | 100 → 100 | 0.8 s → 0.7 s |
| /blog/local-seo-… | n/a* → 99 | 95 → **100** | 100 → 100 | n/a* → 1.0 s |

\* The baseline desktop run for the post timed out in Lighthouse.

Main causes of the performance change:

- The home H1 (the LCP element) used to wait for framer-motion to hydrate before it became visible. It now uses a CSS-only reveal (`.reveal-hero` in `globals.css`), and the same change was made on the other page heroes.
- Removing the root `loading.tsx` lets content render in the first HTML response instead of being streamed into a hidden container.

## Route inventory (85 routes)

| Check | Before | After |
| --- | --- | --- |
| Title > 60 characters | 29 | **0** |
| Description > 160 characters | 11 | **0** |
| Missing canonical | 1 | **0** |
| og:locale not `en_IN` | 85 | **0** |
| No og:image | 73 | **0** |
| Heading level skips | 21 | **0** |
| Not exactly one H1 | 0 | 0 |
| Images without alt | 0 | 0 |

Details: [route-inventory.md](route-inventory.md).

## Structured data

`node scripts/validate-structured-data.mjs http://localhost:3100 --md`: **0 errors**. The only warnings are missing `image` on blog posts, which clears once the featured images are uploaded in Sanity. Details: [structured-data.md](structured-data.md).

- One `@id` Organization (`ProfessionalService`) node, referenced by every page instead of being redefined.
- `Service`, `FAQPage` and `BreadcrumbList` on service pages.
- `WebApplication` priced at 0 INR on tools.
- `BlogPosting` with a real `Person` author when a Sanity author document is linked.
- No `Review` or `AggregateRating` anywhere.
- No address in the markup until the owner confirms one (`src/lib/seo/business.ts`).

## Verdict on the "< 0.8s LCP" claim

The home page stage card said **"< 0.8s LCP · Next.js 16"**.

- **Desktop lab:** 0.7–1.0 s across the six pages, so the claim holds only on desktop and only on some pages.
- **Mobile lab (what Google ranks on):** 3.5–4.8 s with Lighthouse's slow-4G throttling.
- **Field data (CrUX):** not available locally. Check PageSpeed Insights for dizitalgrow.in after deploy.

The claim can't be backed as written, so this branch changes the card to **"Core Web Vitals focus · Next.js 16"**. If field data later shows a p75 LCP under 2.5 s, "Core Web Vitals in the green · Next.js 16" is a fair upgrade.

Two similar claims are still live and need the owner's call:

- `src/constants/site-data.ts` line 1719 ("< 1.0s LCP · 100% Mobile Ready")
- `src/constants/solutions-data.ts` line 301 ("LCP < 1.0s, CLS 0")

Both describe what clients get, so they need a real client measurement or softer wording.

## Remaining performance work (not in this branch)

- **JavaScript / TBT on mobile:** 290–780 ms. The biggest costs are framer-motion and lucide icons in client components that are mostly static.
  - Convert static sections to server components with CSS reveals.
  - Lazy-load below-the-fold motion.
  - The blog post page is the heaviest (780 ms), from Portable Text plus client widgets in the sidebar.
- **Mobile LCP ~3.5 s:** after hydration, the remaining time is font loading and render-blocking CSS under throttling. Preload the display font weight used by the H1, or use `font-display: optional` for it.
- **Console errors on localhost:** Sanity CORS blocks client-side reads from `localhost`. Production allows `dizitalgrow.in`, so this is local only. The `siteSettings` document in Sanity is empty, so the site falls back to the constants.

## Needs owner input

See the PR description for the full list. In short:

1. City/address and Google Business Profile URL.
2. Real, approved testimonials.
3. Author documents and featured images for the 12 posts.
4. Approval to deploy the Sanity schema changes.
5. Publish gate option (a) or (b).
6. Services/solutions overlap decisions.
7. Choice of hero option.
8. The Sanity webhook secret.
