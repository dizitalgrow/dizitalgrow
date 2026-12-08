# Structured data validation

Checked with `node scripts/validate-structured-data.mjs http://localhost:3100 --md` on a local production build. The script checks Google's required and recommended properties per type, sequential breadcrumb positions, price 0 INR on tools, no Review/AggregateRating, and that every FAQ question in FAQPage markup is visible in the page HTML.

**Result: 0 errors.** Only warnings: 11 posts have no featured image yet, so BlogPosting uses the generated brand image.

## How it is built

- Builders: `src/lib/seo/jsonld.ts`; renderer: `src/components/seo/JsonLd.tsx`.
- Sitewide `ProfessionalService` (Organization) in the root layout with `@id` https://dizitalgrow.in/#organization. No address until the owner provides one (`src/lib/seo/business.ts`). The previous home-page schema claimed a Bengaluru address; it was removed.
- `WebSite` on the home page (the SearchAction pointing at a search URL that doesn't exist was removed).
- `BreadcrumbList` from the visible `<Breadcrumb>` component, and explicitly on /services/* (no visible breadcrumb there).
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

## Per-URL results


| Type | Pages |
| --- | --- |
| ProfessionalService | 85 |
| BreadcrumbList | 84 |
| FAQPage | 61 |
| WebApplication | 24 |
| BlogPosting | 12 |
| Service | 7 |
| ItemList | 3 |
| CollectionPage | 2 |
| WebPage | 2 |
| WebSite | 1 |
| TechArticle | 1 |
| AboutPage | 1 |
| HowTo | 1 |
| ContactPage | 1 |

| URL | Types | Errors | Warnings |
| --- | --- | --- | --- |
| / | ProfessionalService, WebSite, FAQPage | none |  |
| /services | ProfessionalService, ItemList, FAQPage, BreadcrumbList | none |  |
| /solutions | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /industries | ProfessionalService, ItemList, BreadcrumbList | none |  |
| /tools | ProfessionalService, CollectionPage, BreadcrumbList | none |  |
| /meta-capi | ProfessionalService, TechArticle, BreadcrumbList | none |  |
| /blog | ProfessionalService, CollectionPage, BreadcrumbList | none |  |
| /about | ProfessionalService, AboutPage, BreadcrumbList | none |  |
| /work | ProfessionalService, ItemList, BreadcrumbList | none |  |
| /process | ProfessionalService, HowTo, BreadcrumbList | none |  |
| /contact | ProfessionalService, ContactPage, BreadcrumbList | none |  |
| /blog/editorial-policy | ProfessionalService, BreadcrumbList | none |  |
| /privacy-policy | ProfessionalService, WebPage, BreadcrumbList | none |  |
| /terms | ProfessionalService, WebPage, BreadcrumbList | none |  |
| /services/web-development | ProfessionalService, Service, FAQPage, BreadcrumbList | none |  |
| /services/web-applications | ProfessionalService, Service, FAQPage, BreadcrumbList | none |  |
| /services/mobile-apps | ProfessionalService, Service, FAQPage, BreadcrumbList | none |  |
| /services/meta-ads | ProfessionalService, Service, FAQPage, BreadcrumbList | none |  |
| /services/google-ads | ProfessionalService, Service, FAQPage, BreadcrumbList | none |  |
| /services/seo-visibility | ProfessionalService, Service, FAQPage, BreadcrumbList | none |  |
| /services/conversion-tracking | ProfessionalService, Service, FAQPage, BreadcrumbList | none |  |
| /solutions/personal-websites | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/portfolio-websites | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/professional-websites | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/business-websites | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/ecommerce-websites | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/saas-development | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/landing-pages | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/web-applications | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /solutions/mobile-applications | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /industries/healthcare | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /industries/real-estate | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /industries/education | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /industries/ecommerce-retail | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /industries/manufacturing | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /industries/professional-services | ProfessionalService, FAQPage, BreadcrumbList | none |  |
| /tools/career-students | ProfessionalService, BreadcrumbList | none |  |
| /tools/business-freelancers | ProfessionalService, BreadcrumbList | none |  |
| /tools/marketing-seo | ProfessionalService, BreadcrumbList | none |  |
| /tools/creators-social-media | ProfessionalService, BreadcrumbList | none |  |
| /tools/developer-utilities | ProfessionalService, BreadcrumbList | none |  |
| /tools/everyday-calculators | ProfessionalService, BreadcrumbList | none |  |
| /tools/linkedin-headline-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/linkedin-about-builder | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/resume-summary-builder | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/portfolio-content-planner | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/freelance-rate-calculator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/service-pricing-calculator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/invoice-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/quotation-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/meta-title-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/serp-preview | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/utm-builder | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/slug-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/open-graph-preview | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/instagram-bio-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/caption-formatter | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/youtube-description-builder | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/social-media-content-calendar | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/json-formatter | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/css-gradient-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/box-shadow-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/qr-code-generator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/percentage-calculator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/gst-calculator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /tools/discount-calculator | ProfessionalService, WebApplication, FAQPage, BreadcrumbList | none |  |
| /blog/google-ads-for-small-business-first-search-campaign | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/keyword-research-for-small-business-free-tools | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/whatsapp-business-automation-small-business-guide | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/meta-pixel-vs-conversions-api | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/meta-ads-for-small-business-first-campaign-india | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/website-security-for-small-business-checklist | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/mobile-app-vs-website-for-business | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/best-website-platform-for-small-business-india | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/local-seo-india-guide-small-businesses | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/google-ads-conversion-tracking-calls-forms-whatsapp-clicks | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/ai-tools-grow-your-business-2026 | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/how-to-grow-your-business-online | ProfessionalService, BlogPosting, FAQPage, BreadcrumbList | none |  |
| /blog/category/google-ads | ProfessionalService, BreadcrumbList | none |  |
| /blog/category/seo-and-ai-search | ProfessionalService, BreadcrumbList | none |  |
| /blog/category/ai-tools-and-automation-for-business | ProfessionalService, BreadcrumbList | none |  |
| /blog/category/meta-ads-and-conversions-api-tracking | ProfessionalService, BreadcrumbList | none |  |
| /blog/category/web-development | ProfessionalService, BreadcrumbList | none |  |
| /blog/category/mobile-and-web-apps | ProfessionalService, BreadcrumbList | none |  |
| /blog/category/ai-and-digital-marketing | ProfessionalService, BreadcrumbList | none |  |
