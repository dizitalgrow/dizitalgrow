# Structured data validation

Checked with `node scripts/validate-structured-data.mjs http://localhost:3100 --md` on a local production build. The script checks Google's required and recommended properties per type, sequential breadcrumb positions, price 0 INR on tools, no Review/AggregateRating, and that every FAQ question in FAQPage markup is visible in the page HTML.

**Result: 0 errors.** Only warnings: 11 posts have no featured image yet, so BlogPosting uses the generated brand image.

## How it is built

- Builders: `src/lib/seo/jsonld.ts`; renderer: `src/components/seo/JsonLd.tsx`.
- Sitewide `ProfessionalService` (Organization) in the root layout with `@id` https://dizitalgrow.in/#organization. It is edited under Schema in /admin-seo.
- `WebSite` on the home page (the SearchAction pointing at a search URL that doesn't exist was removed).
- `BreadcrumbList` on every page below the home page.
- `Service` on /services/*, `WebApplication` (offers 0 INR) on every tool, `BlogPosting` on posts (Person author when an author document is linked, otherwise the Organization).
- `FAQPage` only where the FAQs are visible. FAQ accordions now keep the answers in the HTML when collapsed.

## After deploy

Spot-check one URL per type in the Rich Results Test (https://search.google.com/test/rich-results) and the Schema Markup Validator (https://validator.schema.org):

| Type | URL |
| --- | --- |
| Organization, WebSite, FAQPage | / |
| Service, FAQPage, BreadcrumbList | /services/web-development |
| WebApplication, FAQPage, BreadcrumbList | /tools/gst-calculator |
| BlogPosting, FAQPage, BreadcrumbList | /blog/local-seo-india-guide-small-businesses |
| CollectionPage | /blog |
