# Baseline (before the SEO overhaul)

Measured on 2026-12-08 against a local production build (`next build && next start`) of `main` at commit `ee96581`. Sanity content is the same live dataset used for the "after" numbers in [results.md](results.md).

## Lighthouse 12 (local, simulated throttling)

| Page | Mobile Perf | A11y | Best Pr. | SEO | Mobile LCP | Mobile TBT | Desktop Perf | Desktop LCP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | 57 | 94 | 96 | 92 | 8.2 s | 730 ms | 93 | 1.8 s |
| /services/web-development | 65 | 100 | 96 | 100 | 6.3 s | 480 ms | 93 | 1.7 s |
| /industries/healthcare | 77 | 96 | 96 | 100 | 3.6 s | 500 ms | 100 | 0.7 s |
| /tools/gst-calculator | 76 | 96 | 96 | 100 | 4.1 s | 350 ms | 100 | 0.8 s |
| /blog | 69 | 98 | 96 | 100 | 4.7 s | 520 ms | 100 | 0.8 s |
| /blog/local-seo-india-guide-small-businesses | 63 | 95 | 93 | 100 | 5.6 s | 620 ms | n/a* | n/a* |

\* The desktop run for the post hit a Lighthouse `PROTOCOL_TIMEOUT` and is not a valid result.

## Route inventory (85 routes in the sitemap)

Generated with `node scripts/route-inventory.mjs http://localhost:3200`.

| Check | Routes failing |
| --- | --- |
| Non-200 status | 0 |
| Title longer than 60 characters | 29 |
| Description longer than 160 characters | 11 |
| Missing canonical | 1 (home) |
| og:locale not `en_IN` (missing or `en_IE`) | 85 |
| No og:image | 73 |
| Heading level skips (e.g. h1 → h3) | 21 |
| Not exactly one H1 | 0 |
| Images without alt | 0 |
| No JSON-LD | 0 |

Other findings from the baseline:

- The root `app/loading.tsx` made every route stream its body into a hidden `<div>` outside `<main>`. Crawlers and text fetchers that don't run JavaScript saw a spinner, which explains the empty table cells and missing sources in the audit's text fetch.
- Collapsed FAQ answers were not in the HTML (1 of 8 on the sample post).
- The home page JSON-LD had a Bengaluru street address that the business has not confirmed, plus a SearchAction pointing at a search page that doesn't exist.
- `/services/[slug]` breadcrumbs labelled the parent "Solutions".
- Tool pages declared `SoftwareApplication` priced in USD.
- The blog post fallback author claimed "Over 8 years" of experience with no source.

Full per-route table:

| Route | Status | Title (chars) | Description (chars) | Canonical | og:locale | H1 | Heading skips | img no alt | JSON-LD |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | 200 | DizitalGrow \| Web Development & Digital Marketing Agency (56) | 205 | MISSING | en_IE | Build Your Digital Presence. Reach More People. Grow With Clarity. | h1>h3 | 0 | Organization/ProfessionalService, WebSite, FAQPage |
| /about | 200 | About DizitalGrow — Grow Beyond Offline \| Mission, Vision & Philosophy (70) | 155 | /about |  | Grow Beyond Offline. Built for Real Outcomes. |  | 0 | AboutPage, BreadcrumbList |
| /services | 200 | Services & Capabilities — Web Engineering, Acquisition & Telemetry \| DizitalGrow (80) | 149 | /services |  | Engineering, Traffic & Attribution Telemetry. |  | 0 | ItemList, FAQPage, BreadcrumbList |
| /solutions | 200 | Solutions Hub — Business Architecture by Growth Stage \| DizitalGrow (67) | 143 | /solutions | en_IE | Solutions for Different Digital Needs |  | 0 | FAQPage, BreadcrumbList |
| /industries | 200 | Industry-Specific Digital Solutions \| DizitalGrow (49) | 184 | /industries | en_IE | Industries We Build For |  | 0 | ItemList, BreadcrumbList |
| /tools | 200 | Free Online Tools Directory — Career, Marketing, Developer & Everyday \| DizitalGrow (83) | 148 | /tools |  | Free Tools to Help You Work Smarter. |  | 0 | CollectionPage, BreadcrumbList |
| /work | 200 | Case Studies & Architectural Proofs \| DizitalGrow (49) | 158 | /work | en_IE | Selected Work & Architectural Proofs |  | 0 | ItemList, BreadcrumbList |
| /process | 200 | Our 5-Stage Process — Discovery to Launch \| DizitalGrow (55) | 138 | /process |  | Predictable Delivery. Five Clear Stages. |  | 0 | HowTo, BreadcrumbList |
| /blog | 200 | Blog & Digital Growth Articles \| DizitalGrow (44) | 148 | /blog |  | Learn How Digital Growth Actually Works. | h1>h3 | 0 | CollectionPage, BreadcrumbList |
| /blog/editorial-policy | 200 | Editorial Policy & Standards \| DizitalGrow (42) | 148 | /blog/editorial-policy |  | How We Research, Author, and Verify Content. |  | 0 | BreadcrumbList |
| /contact | 200 | Discuss Your Project — Web Development, Advertising & Tracking \| DizitalGrow (76) | 187 | /contact |  | Tell Us What You Want to Grow. |  | 0 | ContactPage, BreadcrumbList |
| /meta-capi | 200 | Server-Side Meta Conversions API (CAPI) Setup & Audit \| DizitalGrow (67) | 159 | /meta-capi |  | Meta Conversions API. Accurate Ad Measurement. |  | 0 | TechArticle, BreadcrumbList |
| /privacy-policy | 200 | Privacy Policy \| DizitalGrow (28) | 133 | /privacy-policy |  | Privacy Policy |  | 0 | WebPage, BreadcrumbList |
| /terms | 200 | Terms of Service \| DizitalGrow (30) | 113 | /terms |  | Terms of Service |  | 0 | WebPage, BreadcrumbList |
| /services/web-development | 200 | Website Development — High-Performance Business Websites Engineered to Convert \| DizitalGrow (92) | 135 | /services/web-development |  | Website Development That Gives Your Business a Stronger Online Presence |  | 0 | Service, FAQPage, BreadcrumbList |
| /services/web-applications | 200 | Web Application Development — Custom Web Applications Built Around the Way You Work \| DizitalGrow (97) | 131 | /services/web-applications |  | Custom Web Applications Built Around the Way You Work |  | 0 | Service, FAQPage, BreadcrumbList |
| /services/mobile-apps | 200 | Mobile App Development — Mobile Applications Designed Around Real User Needs \| DizitalGrow (90) | 88 | /services/mobile-apps |  | Mobile Applications Designed Around Real User Needs |  | 0 | Service, FAQPage, BreadcrumbList |
| /services/meta-ads | 200 | Meta Ads — Reach the Right Audience With Facebook and Instagram Ads \| DizitalGrow (81) | 131 | /services/meta-ads |  | Reach the Right Audience With Facebook and Instagram Ads |  | 0 | Service, FAQPage, BreadcrumbList |
| /services/google-ads | 200 | Google Ads — Reach Customers When They Search for What You Offer \| DizitalGrow (78) | 88 | /services/google-ads |  | Reach Customers When They Search for What You Offer |  | 0 | Service, FAQPage, BreadcrumbList |
| /services/seo-visibility | 200 | SEO & Digital Visibility — Help the Right Customers Discover Your Business on Search \| DizitalGrow (98) | 139 | /services/seo-visibility |  | Help the Right Customers Discover Your Business on Search |  | 0 | Service, FAQPage, BreadcrumbList |
| /services/conversion-tracking | 200 | Conversion Tracking — Understand Which Marketing Activities Lead to Customer Actions \| DizitalGrow (98) | 150 | /services/conversion-tracking |  | Understand Which Marketing Activities Lead to Customer Actions |  | 0 | Service, FAQPage, BreadcrumbList |
| /solutions/personal-websites | 200 | Personal Website Development \| DizitalGrow (42) | 161 | /solutions/personal-websites | en_IE | Personal Websites Built to Establish Authority and Create Opportunities |  | 0 | FAQPage, BreadcrumbList |
| /solutions/portfolio-websites | 200 | Portfolio Website Development \| DizitalGrow (43) | 172 | /solutions/portfolio-websites | en_IE | Portfolio Websites That Present Your Work With Craft and Clarity |  | 0 | FAQPage, BreadcrumbList |
| /solutions/professional-websites | 200 | Professional Practice Website Development \| DizitalGrow (55) | 166 | /solutions/professional-websites | en_IE | Professional Websites Built for Trust, Compliance and Client Confidence |  | 0 | FAQPage, BreadcrumbList |
| /solutions/business-websites | 200 | Business Website Development \| DizitalGrow (42) | 153 | /solutions/business-websites | en_IE | Business Websites Engineered to Explain Your Value and Generate Enquiries |  | 0 | FAQPage, BreadcrumbList |
| /solutions/ecommerce-websites | 200 | Ecommerce Website Development \| DizitalGrow (43) | 154 | /solutions/ecommerce-websites | en_IE | Ecommerce Websites Engineered for Fast Page Loads and High Checkout Conversion |  | 0 | FAQPage, BreadcrumbList |
| /solutions/saas-development | 200 | SaaS Product Development & Web Applications \| DizitalGrow (57) | 160 | /solutions/saas-development | en_IE | SaaS Development Built for Scalability, Speed and Market Validation |  | 0 | FAQPage, BreadcrumbList |
| /solutions/landing-pages | 200 | Landing Page Development & Optimization \| DizitalGrow (53) | 138 | /solutions/landing-pages | en_IE | High-Converting Landing Pages Engineered for Paid Ad Campaigns |  | 0 | FAQPage, BreadcrumbList |
| /solutions/web-applications | 200 | Web Application Development \| DizitalGrow (41) | 150 | /solutions/web-applications | en_IE | Web Applications Built Around Your Unique Operational Workflows |  | 0 | FAQPage, BreadcrumbList |
| /solutions/mobile-applications | 200 | Mobile Application Development \| DizitalGrow (44) | 171 | /solutions/mobile-applications | en_IE | Mobile Applications Designed Around Real User Needs and High Engagement |  | 0 | FAQPage, BreadcrumbList |
| /industries/healthcare | 200 | Healthcare Website Development & Digital Marketing \| DizitalGrow (64) | 173 | /industries/healthcare | en_IE | Digital Solutions for Healthcare, Clinics and Diagnostic Centers |  | 0 | FAQPage, BreadcrumbList |
| /industries/real-estate | 200 | Real Estate Website Development & Lead Generation \| DizitalGrow (63) | 151 | /industries/real-estate | en_IE | Digital Solutions for Real Estate Developers, Brokers and Architecture Studios |  | 0 | FAQPage, BreadcrumbList |
| /industries/education | 200 | Education Website Development & Admission Marketing \| DizitalGrow (65) | 136 | /industries/education | en_IE | Digital Solutions for Educational Institutions, Academies and Training Platforms |  | 0 | FAQPage, BreadcrumbList |
| /industries/ecommerce-retail | 200 | Ecommerce Development & Digital Advertising \| DizitalGrow (57) | 151 | /industries/ecommerce-retail | en_IE | Digital Solutions for Ecommerce Brands and Retail Storefronts |  | 0 | FAQPage, BreadcrumbList |
| /industries/manufacturing | 200 | Manufacturing Website Development & B2B Marketing \| DizitalGrow (63) | 144 | /industries/manufacturing | en_IE | Digital Solutions for Industrial Manufacturers and B2B Suppliers |  | 0 | FAQPage, BreadcrumbList |
| /industries/professional-services | 200 | Professional Services Website Development & Digital Growth \| DizitalGrow (72) | 173 | /industries/professional-services | en_IE | Digital Solutions for Consultancies, Advisory Practices and Legal Firms |  | 0 | FAQPage, BreadcrumbList |
| /tools/career-students | 200 | Career & Students Free Tools \| DizitalGrow (42) | 145 | /tools/career-students | en_IE | Career & Students |  | 0 | BreadcrumbList |
| /tools/business-freelancers | 200 | Business & Freelancers Free Tools \| DizitalGrow (47) | 156 | /tools/business-freelancers | en_IE | Business & Freelancers |  | 0 | BreadcrumbList |
| /tools/marketing-seo | 200 | Marketing & SEO Free Tools \| DizitalGrow (40) | 155 | /tools/marketing-seo | en_IE | Marketing & SEO |  | 0 | BreadcrumbList |
| /tools/creators-social-media | 200 | Creators & Social Media Free Tools \| DizitalGrow (48) | 156 | /tools/creators-social-media | en_IE | Creators & Social Media |  | 0 | BreadcrumbList |
| /tools/developer-utilities | 200 | Developer Utilities Free Tools \| DizitalGrow (44) | 162 | /tools/developer-utilities | en_IE | Developer Utilities |  | 0 | BreadcrumbList |
| /tools/everyday-calculators | 200 | Everyday Calculators Free Tools \| DizitalGrow (45) | 162 | /tools/everyday-calculators | en_IE | Everyday Calculators |  | 0 | BreadcrumbList |
| /tools/linkedin-headline-generator | 200 | Free LinkedIn Headline Generator \| DizitalGrow Tools (52) | 145 | /tools/linkedin-headline-generator | en_IE | LinkedIn Headline Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/linkedin-about-builder | 200 | Free LinkedIn About Section Builder \| DizitalGrow Tools (55) | 139 | /tools/linkedin-about-builder | en_IE | LinkedIn About Section Builder |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/resume-summary-builder | 200 | Free Resume Summary Builder \| DizitalGrow Tools (47) | 137 | /tools/resume-summary-builder | en_IE | Resume Summary Builder |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/portfolio-content-planner | 200 | Free Portfolio Content Planner \| DizitalGrow Tools (50) | 137 | /tools/portfolio-content-planner | en_IE | Portfolio Content Planner |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/freelance-rate-calculator | 200 | Free Freelance Rate Calculator \| DizitalGrow Tools (50) | 131 | /tools/freelance-rate-calculator | en_IE | Freelance Rate Calculator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/service-pricing-calculator | 200 | Free Service Pricing Calculator \| DizitalGrow Tools (51) | 126 | /tools/service-pricing-calculator | en_IE | Service Pricing Calculator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/invoice-generator | 200 | Free Invoice Generator with PDF Export \| DizitalGrow Tools (58) | 156 | /tools/invoice-generator | en_IE | Free Invoice Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/quotation-generator | 200 | Free Quotation Generator with PDF Export \| DizitalGrow Tools (60) | 122 | /tools/quotation-generator | en_IE | Free Quotation Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/meta-title-generator | 200 | Free Meta Title Generator & Pixel Counter \| DizitalGrow Tools (61) | 138 | /tools/meta-title-generator | en_IE | Meta Title Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/serp-preview | 200 | Free Google SERP Snippet Preview Tool \| DizitalGrow Tools (57) | 127 | /tools/serp-preview | en_IE | Google SERP Preview Tool |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/utm-builder | 200 | Free UTM Campaign URL Builder \| DizitalGrow Tools (49) | 135 | /tools/utm-builder | en_IE | UTM Campaign URL Builder |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/slug-generator | 200 | Free URL Slug Generator \| DizitalGrow Tools (43) | 131 | /tools/slug-generator | en_IE | URL Slug Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/open-graph-preview | 200 | Free Open Graph & Social Card Preview Tool \| DizitalGrow Tools (62) | 110 | /tools/open-graph-preview | en_IE | Open Graph Social Card Preview |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/instagram-bio-generator | 200 | Free Instagram Bio Generator & Formatter \| DizitalGrow Tools (60) | 124 | /tools/instagram-bio-generator | en_IE | Instagram Bio Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/caption-formatter | 200 | Free Instagram Caption Formatter with Clean Line Breaks \| DizitalGrow (69) | 138 | /tools/caption-formatter | en_IE | Social Caption Formatter |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/youtube-description-builder | 200 | Free YouTube Description Builder \| DizitalGrow Tools (52) | 142 | /tools/youtube-description-builder | en_IE | YouTube Description Builder |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/social-media-content-calendar | 200 | Free Social Media Content Calendar Generator \| DizitalGrow Tools (64) | 119 | /tools/social-media-content-calendar | en_IE | Social Media Content Calendar |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/json-formatter | 200 | Free Online JSON Formatter & Validator \| DizitalGrow Tools (58) | 128 | /tools/json-formatter | en_IE | JSON Formatter & Validator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/css-gradient-generator | 200 | Free CSS Gradient Generator & CSS Code Export \| DizitalGrow Tools (65) | 123 | /tools/css-gradient-generator | en_IE | CSS Gradient Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/box-shadow-generator | 200 | Free CSS Box Shadow Generator & Code Export \| DizitalGrow Tools (63) | 116 | /tools/box-shadow-generator | en_IE | CSS Box Shadow Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/qr-code-generator | 200 | Free QR Code Generator with SVG/PNG Download \| DizitalGrow Tools (64) | 133 | /tools/qr-code-generator | en_IE | Free QR Code Generator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/percentage-calculator | 200 | Free Percentage Calculator with Formula Breakdown \| DizitalGrow Tools (69) | 139 | /tools/percentage-calculator | en_IE | Percentage Calculator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/gst-calculator | 200 | Free GST Calculator (Inclusive & Exclusive) \| DizitalGrow Tools (63) | 153 | /tools/gst-calculator | en_IE | GST Tax Calculator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /tools/discount-calculator | 200 | Free Discount & Sale Price Calculator \| DizitalGrow Tools (57) | 127 | /tools/discount-calculator | en_IE | Discount & Sale Calculator |  | 0 | SoftwareApplication, FAQPage, BreadcrumbList |
| /blog/best-website-platform-for-small-business-india | 200 | Best Website Platform for Small Business in India (2026) (56) | 139 | /blog/best-website-platform-for-small-business-india |  | Best Website Platform for Small Business in India: WordPress, Shopify, Wix or Custom Build | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/whatsapp-business-automation-small-business-guide | 200 | WhatsApp Business Automation: Small Business Guide (50) | 138 | /blog/whatsapp-business-automation-small-business-guide |  | WhatsApp Business Automation: A Small Business Guide to Saving Time | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/meta-ads-for-small-business-first-campaign-india | 200 | Meta Ads for Small Business: Your First Campaign Guide (54) | 143 | /blog/meta-ads-for-small-business-first-campaign-india |  | Meta Ads for Small Business: How to Plan and Run Your First Campaign in India | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/google-ads-for-small-business-first-search-campaign | 200 | Google Ads for Small Business: First Search Campaign (52) | 139 | /blog/google-ads-for-small-business-first-search-campaign |  | Google Ads for Small Business: Set Up Your First Search Campaign | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/local-seo-india-guide-small-businesses | 200 | Local SEO India: Simple Guide for Small Businesses (50) | 136 | /blog/local-seo-india-guide-small-businesses |  | Local SEO India: A Simple Guide for Small Businesses | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/meta-pixel-vs-conversions-api | 200 | Meta Pixel vs Conversions API: A Simple Guide (45) | 130 | /blog/meta-pixel-vs-conversions-api |  | Meta Pixel vs Conversions API: What Each Does and How to Check Both | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/keyword-research-for-small-business-free-tools | 200 | Keyword Research for Small Business: Free Tools Guide (53) | 154 | /blog/keyword-research-for-small-business-free-tools |  | Keyword Research for Small Business Using Free Tools and Customer Questions | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/google-ads-conversion-tracking-calls-forms-whatsapp-clicks | 200 | Google Ads Conversion Tracking for Calls, Forms, WhatsApp (57) | 134 | /blog/google-ads-conversion-tracking-calls-forms-whatsapp-clicks |  | Google Ads Conversion Tracking: Set Up and Test Calls, Forms and WhatsApp Clicks | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/mobile-app-vs-website-for-business | 200 | Mobile App vs Website for Business: Which First? (48) | 152 | /blog/mobile-app-vs-website-for-business |  | Mobile App vs Website for Business: What a Small Business Should Build First | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/website-security-for-small-business-checklist | 200 | Website Security for Small Business: Simple Checklist (53) | 134 | /blog/website-security-for-small-business-checklist |  | Website Security for Small Business: A Simple Six Step Checklist | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/ai-tools-grow-your-business-2026 | 200 | AI Tools for Business: A Practical Guide for 2026 (49) | 154 | /blog/ai-tools-grow-your-business-2026 |  | How to Use AI Tools to Grow Your Business in 2026 | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/how-to-grow-your-business-online | 200 | How to Grow Your Business Online in 2026: A Practical Plan (58) | 152 | /blog/how-to-grow-your-business-online |  | How to Grow Your Business Online in 2026 | h2>h4 | 0 | BlogPosting, BreadcrumbList, FAQPage, BreadcrumbList |
| /blog/category/ai-and-digital-marketing | 200 | AI & Digital Marketing Articles & Guides \| DizitalGrow (54) | 122 | /blog/category/ai-and-digital-marketing |  | AI & Digital Marketing Playbooks & Insights. | h1>h3 | 0 | BreadcrumbList |
| /blog/category/ai-tools-and-automation-for-business | 200 | AI Tools and Automation for Business Articles & Guides \| DizitalGrow (68) | 136 | /blog/category/ai-tools-and-automation-for-business |  | AI Tools and Automation for Business Playbooks & Insights. | h1>h3 | 0 | BreadcrumbList |
| /blog/category/google-ads | 200 | Google Ads Articles & Guides \| DizitalGrow (42) | 110 | /blog/category/google-ads |  | Google Ads Playbooks & Insights. | h1>h3 | 0 | BreadcrumbList |
| /blog/category/meta-ads-and-conversions-api-tracking | 200 | Meta Ads and Conversions API Tracking Articles & Guides \| DizitalGrow (69) | 137 | /blog/category/meta-ads-and-conversions-api-tracking |  | Meta Ads and Conversions API Tracking Playbooks & Insights. | h1>h3 | 0 | BreadcrumbList |
| /blog/category/mobile-and-web-apps | 200 | Mobile & Web Apps Articles & Guides \| DizitalGrow (49) | 117 | /blog/category/mobile-and-web-apps |  | Mobile & Web Apps Playbooks & Insights. | h1>h3 | 0 | BreadcrumbList |
| /blog/category/seo-and-ai-search | 200 | SEO and AI Search Articles & Guides \| DizitalGrow (49) | 117 | /blog/category/seo-and-ai-search |  | SEO and AI Search Playbooks & Insights. | h1>h3 | 0 | BreadcrumbList |
| /blog/category/web-development | 200 | Web Development Articles & Guides \| DizitalGrow (47) | 115 | /blog/category/web-development |  | Web Development Playbooks & Insights. | h1>h3 | 0 | BreadcrumbList |
