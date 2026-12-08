# Hero positioning options (not applied)

Status: **proposal, waiting for owner choice.** The live hero is unchanged.

Current hero (src/features/home/components/HeroSection.tsx):

> **BUILD YOUR DIGITAL PRESENCE.** / **REACH MORE PEOPLE. GROW WITH CLARITY.** (second line in lime)

It describes what every agency says. The site's real differentiator is measurement: server-side conversion tracking and the Meta Conversions API. The options below lead with that, keep the current layout (eyebrow, two-line uppercase H1 with the key words in lime, one supporting sentence, the same two buttons) and match the Instagram style.

## Option A: direct

- **Eyebrow:** `// WEBSITES · ADS · TRACKING`
- **H1:** WEBSITES AND ADS **YOU CAN MEASURE.**
- **Sub:** We build your website, run your Meta and Google Ads, and track every call, form and WhatsApp lead, so you know what each rupee brings back.

## Option B: problem first

- **Eyebrow:** `// FOR GROWING INDIAN BUSINESSES`
- **H1:** STOP GUESSING WHICH ADS **BRING YOU LEADS.**
- **Sub:** Fast websites, Meta and Google Ads, and server-side conversion tracking set up together, so your numbers match your enquiries.

## Option C: outcome

- **Eyebrow:** `// BUILD · ADVERTISE · MEASURE`
- **H1:** GROW ONLINE. **COUNT EVERY LEAD.**
- **Sub:** Websites, apps, ads and SEO, with GA4, Google Ads and Meta Conversions API tracking built in from day one.

## Recommendation

**Option A.** It says what you do and what makes you different in six words, it works as an Instagram headline too (key words in lime), and it doesn't promise a number you can't back up yet.

Primary CTA stays "Discuss Your Project"; secondary stays WhatsApp. To apply, change the H1 and `HERO_CONTENT.eyebrow` / `supportingText` in `src/constants/site-data.ts`.

## "< 0.8s LCP" claim

The hero's first stage card says "< 0.8s LCP · Next.js 16". See `docs/seo/results.md` for measured LCP. Unless a lab and field (CrUX) measurement backs it, suggested wording: **"Core Web Vitals in the green · Next.js 16"**.
