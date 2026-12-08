---
name: new-page-seo
description: Create a new service, solution, industry, tool or landing page on the DizitalGrow site with full SEO, schema and internal links in the existing design.
---

1. Check overlap against `docs/seo/route-inventory.md` and `docs/seo/cannibalisation.md`; if another page targets the keyword, stop and propose an alternative.
2. Reuse the existing page template for that section (data entries in `src/constants/*-data.ts` render through the existing `[slug]` routes). No new styles.
3. Write title, meta description, H1 and sections following the agent's SEO rules. Use `pageMetadata()` from `src/lib/seo/site.ts`.
4. Add the right JSON-LD with the builders in `src/lib/seo/jsonld.ts` (Service, WebApplication, FAQPage for visible FAQs, BreadcrumbList).
5. Link it from the nav or hub page and from at least 2 related pages; link out to 2 related pages and one relevant post.
6. Confirm it appears in `/sitemap.xml` (data-driven routes are picked up from the constants automatically).
7. Run the seo-page-audit skill on it and fix anything under 85.
