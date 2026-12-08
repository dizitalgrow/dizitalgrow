# Services vs solutions: keyword overlap

Status: **proposal, waiting for owner decision.** Nothing has been merged, redirected or canonicalised.

Rule we propose (also in `.claude/agents/dizitalgrow-site.md`):

- **/services/** = *how we build it*. Target the service keyword ("web application development company", "Meta Ads agency").
- **/solutions/** = *what you get, by business type*. Target the business-type keyword ("website for doctors", "SaaS MVP development").

## Overlapping pairs

| # | Services page (title / H1) | Solutions page (title / H1) | Shared keyword | Overlap | Proposal |
| --- | --- | --- | --- | --- | --- |
| 1 | /services/web-applications — "Web Application Development in India" / "Custom Web Applications Built Around the Way You Work" | /solutions/web-applications — "Web Application Development" / "Web Applications Built Around Your Unique Operational Workflows" | web application development | **High**: same keyword in both titles, near-identical H1s | Keep **/services/web-applications** as the primary page. Re-aim the solutions page at "custom business software / internal tools / client portals" (title e.g. "Client Portals & Internal Tools for Businesses"). If you'd rather not keep two pages, 301 `/solutions/web-applications` → `/services/web-applications` (needs your approval). |
| 2 | /services/mobile-apps — "Mobile App Development in India" / "Mobile Applications Designed Around Real User Needs" | /solutions/mobile-applications — "Mobile Application Development" / "Mobile Applications Designed Around Real User Needs and High Engagement" | mobile app development | **High**: H1s are almost the same sentence | Keep **/services/mobile-apps** primary. Re-aim solutions page at business types ("Booking & Loyalty Apps for Clinics, Gyms and Retail"), or 301 it to the service page. |
| 3 | /services/web-development — "Website Development in India" / "Website Development That Gives Your Business a Stronger Online Presence" | /solutions/business-websites — "Business Website Development" / "Business Websites Engineered to Explain Your Value and Generate Enquiries" | website development / business website | **Medium** | Keep **/services/web-development** for "website development company". Make /solutions/business-websites about "website for small business / local business website", and link each to the other. |
| 4 | /services/web-development | /solutions/professional-websites, /solutions/personal-websites, /solutions/portfolio-websites | website development | **Low**: these already target a business type | Keep. Make sure titles lead with the audience ("Websites for Doctors, CAs and Lawyers"). |
| 5 | /services/web-applications | /solutions/saas-development | SaaS / web app development | **Low–medium** | Keep both. Solutions page targets "SaaS MVP development"; avoid "web application development" in its title (currently "SaaS Product Development & Web Applications"). |
| 6 | /services/conversion-tracking | /meta-capi | conversion tracking / Meta CAPI | **Low** | Keep both. /meta-capi targets "Meta Conversions API setup"; the service page targets GA4 / Google Ads / call and WhatsApp tracking. Already linked to each other. |

## Decisions needed

1. Pairs 1 and 2: **re-aim** the solutions page (copy change, no URL change) or **301** it to the services page?
2. Pair 3: OK to re-aim /solutions/business-websites at "small business website" searches?
3. Any page you want canonicalised instead of redirected? (We recommend against cross-canonicals between pages that both stay live; pick one primary per keyword.)

After a decision, update `src/constants/solutions-data.ts` (title, H1, metaDescription) or add the redirect in `next.config.ts`, then re-run `node scripts/route-inventory.mjs`.
