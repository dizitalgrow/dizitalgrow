---
name: seo-page-audit
description: Audit one DizitalGrow page (or a route group) for technical SEO, on-page SEO, structured data, performance and conversion, and output a scored fix list. Use before and after changing a page.
---

1. Build and start the site locally (`npm run build && npm run start`). Fetch the page HTML. `node scripts/route-inventory.mjs http://localhost:3000 <path>` prints title, description, canonical, H1s and JSON-LD types for any path.
2. Check and record: title (length, keyword), meta description (length), canonical, robots, og tags (locale en_IN, image), H1 count and heading order, word count of main content, internal links in and out, image alt coverage, JSON-LD types present and valid, sitemap inclusion and lastmod.
3. Check overlap: search `docs/seo/route-inventory.md` and `docs/seo/cannibalisation.md` for other pages targeting the same keyword.
4. Run Lighthouse mobile and desktop (`npx lighthouse <url> --preset=desktop` / default mobile); record the four scores and LCP, CLS, INP.
5. Conversion: is the primary CTA visible above the fold, is WhatsApp reachable, is there proof or honest framing, is location shown.
6. Score each area: technical /25, on-page /20, content /15, local /10, conversion /15, structured data and performance /15. Total /100.
7. Output a table of issues sorted by impact and effort, with the exact file and line to change. Do not fix anything unless asked.
