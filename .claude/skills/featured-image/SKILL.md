---
name: featured-image
description: Generate a lime-on-black DizitalGrow blog featured image that explains the post as a simple diagram, plus alt text and caption.
---

Spec
- 1600x900 PNG. Background #050505 with a faint 50px grid (#0E0E0E) and a soft lime radial glow at centre.
- Lime #D5FF40, white #F2F2EE, grey #8C8C87, card fill #101010, card border #30302C, 2px radius.
- Fonts: Inter Display Bold for card titles, Inter Medium for small text, JetBrains Mono Bold uppercase for labels and tags (the script falls back to system fonts if these are not installed; pass `--fonts-dir` to point at the TTFs).
- No headline, no logo, no URL, no footer. The post title already sits above the image on the site.
- Top label in mono lime, starting with "// ", describing what the diagram shows.
- Keep everything inside the safe zone x 80–1520, y 215–685, so 16:9, 1.6:1 and 3.4:1 crops all work.
- Pick one layout that fits the post:
  - Fan-in: 2–4 source cards on the left, lines into a centre node, arrow to a lime result card on the right.
  - Flow: 4–6 step cards left to right with arrows, last card lime as the result.
  - Grid: 4 or 6 numbered tiles (2x2 or 3x2) for checklists or comparisons.
  - Columns: 3 options with an effort bar for comparisons.
- Text must be true to the post. No invented numbers.

Steps
1. Read the post's H2s/H3s and excerpt. Choose the layout and write the card text (titles ≤3 words, sub-lines ≤6 words).
2. Write a JSON spec and render it: `python scripts/featured_image.py spec.json "<slug> - featured image.png"`. The script draws at 2x and downscales. See `scripts/README.md` for the spec format and examples of each layout.
3. Look at the result. Fix overflow, crowding or anything outside the safe zone (the script warns when text is cut).
4. Write alt text (what the diagram shows, ≤200 characters) and a one-sentence caption.
5. Save as "<slug> - featured image.png" in the post's Drive folder and upload to the post's featuredImage in Sanity Studio (with owner approval).
