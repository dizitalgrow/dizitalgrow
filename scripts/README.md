# Scripts

## featured_image.py

Generates a 1600x900 lime-on-black blog featured image (see `.claude/skills/featured-image/SKILL.md`).

```bash
pip install pillow
python scripts/featured_image.py --example flow out.png          # built-in example (fan_in, flow, grid, columns)
python scripts/featured_image.py spec.json "my-slug - featured image.png"
```

Spec format (JSON):

```json
{
  "layout": "flow",
  "label": "// first search campaign, step by step",
  "steps": [
    { "title": "Goal", "sub": "Calls or form leads" },
    { "title": "Tracking", "sub": "Conversion tag live" },
    { "title": "Keywords", "sub": "Buyer-intent terms" },
    { "title": "Measured Leads", "sub": "Real cost per lead" }
  ]
}
```

| Layout    | Keys                                                  |
| --------- | ----------------------------------------------------- |
| `fan_in`  | `sources` (2–4 cards), `centre` (node text), `result` |
| `flow`    | `steps` (4–6 cards; the last one is lime)             |
| `grid`    | `tiles` (4 or 6; optional `highlight: true`)          |
| `columns` | `options` (3; each with `effort` 0–5)                 |

The script exits with code 1 and prints warnings when text had to be cut or something sits outside the safe zone (x 80–1520, y 215–685). Inter Display / JetBrains Mono are used when installed (or passed with `--fonts-dir`); otherwise it falls back to system fonts.

## route-inventory.mjs

Prints title, meta description, canonical, og:locale, H1s and JSON-LD types for every route (or the paths you pass) from a running server.

```bash
npm run build && npm run start
node scripts/route-inventory.mjs http://localhost:3000            # all routes from /sitemap.xml, Markdown table
node scripts/route-inventory.mjs http://localhost:3000 /blog /tools/gst-calculator
```
