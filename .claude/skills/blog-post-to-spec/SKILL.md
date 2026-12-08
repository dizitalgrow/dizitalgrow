---
name: blog-post-to-spec
description: Plan, write and prepare a DizitalGrow blog post that meets every Sanity field and SEO rule, ready for review. Use when creating or refreshing a blog post.
---

1. Confirm the topic fits the focus list in the dizitalgrow-site agent and doesn't overlap an existing post (query Sanity for titles and primaryKeyword: `*[_type=="post"]{title, primaryKeyword, "slug": slug.current}`).
2. Pick one primary keyword and 3–7 secondary keywords from real customer questions, Search Console, autocomplete or Trends. Note where each came from.
3. Outline: H2s that answer the searcher's questions in order; pick the articleType and searchIntent; choose the template that fits (do not default to 6 steps + 8 FAQs + 30-day plan).
4. Write in the brand voice. India-specific details, honest caveats, no invented numbers. Every statistic needs a reference with a real URL.
5. Add 2–4 contextual links to DizitalGrow service pages and 1–2 links to related posts.
6. Fill every required field: seoTitle ≤60, metaDescription ≤160, excerpt ≤300, category from the fixed list (`src/constants/blog-categories.ts`), ctaConfiguration.targetService, faqItems only if they add value, references.
7. Create the featured image with the featured-image skill; write alt and caption.
8. Save as editorialStatus = review (never published) and tell the owner it's ready for review. Save the Google Doc and image in Drive using the folder convention.
