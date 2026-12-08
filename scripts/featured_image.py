"""DizitalGrow blog featured image generator.

Renders a 1600x900 lime-on-black diagram from a small JSON spec, following the
featured-image skill (.claude/skills/featured-image/SKILL.md).

Usage:
    python scripts/featured_image.py spec.json "my-slug - featured image.png"
    python scripts/featured_image.py --example flow out.png   # render a built-in example

Requires Pillow (pip install pillow).
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from dataclasses import dataclass

from PIL import Image, ImageDraw, ImageFilter, ImageFont

# ---------------------------------------------------------------------------
# Brand tokens
# ---------------------------------------------------------------------------
W, H = 1600, 900
SCALE = 2  # draw at 2x, downscale for crisp edges
BG = (5, 5, 5)
GRID = (14, 14, 14)
LIME = (213, 255, 64)
WHITE = (242, 242, 238)
GREY = (140, 140, 135)
CARD = (16, 16, 16)
CARD_BORDER = (48, 48, 44)
RADIUS = 2
SAFE = (80, 215, 1520, 685)  # x0, y0, x1, y1
CONTENT = (80, 270, 1520, 685)  # safe zone below the top label

FONT_CANDIDATES = {
    "title": ["InterDisplay-Bold.ttf", "Inter-Bold.ttf", "segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"],
    "body": ["Inter-Medium.ttf", "Inter-Regular.ttf", "segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"],
    "mono": ["JetBrainsMono-Bold.ttf", "consolab.ttf", "DejaVuSansMono-Bold.ttf", "cour.ttf"],
}
FONT_DIRS = [
    "",
    "C:/Windows/Fonts",
    "/usr/share/fonts/truetype/dejavu",
    "/Library/Fonts",
    os.path.expanduser("~/Library/Fonts"),
]

warnings: list[str] = []


def _font(kind: str, size: int, fonts_dir: str | None = None) -> ImageFont.FreeTypeFont:
    dirs = ([fonts_dir] if fonts_dir else []) + FONT_DIRS
    for name in FONT_CANDIDATES[kind]:
        for d in dirs:
            path = os.path.join(d, name) if d else name
            try:
                return ImageFont.truetype(path, size * SCALE)
            except OSError:
                continue
    return ImageFont.load_default()


@dataclass
class Ctx:
    img: Image.Image
    draw: ImageDraw.ImageDraw
    fonts_dir: str | None = None

    def f(self, kind: str, size: int) -> ImageFont.FreeTypeFont:
        return _font(kind, size, self.fonts_dir)


def s(v: float) -> int:
    return int(round(v * SCALE))


def _check_safe(x0: float, y0: float, x1: float, y1: float, what: str) -> None:
    sx0, sy0, sx1, sy1 = SAFE
    tol = 0.5  # ignore float rounding
    if x0 < sx0 - tol or y0 < sy0 - tol or x1 > sx1 + tol or y1 > sy1 + tol:
        warnings.append(f"{what} is outside the safe zone: ({x0:.0f},{y0:.0f})-({x1:.0f},{y1:.0f})")


def _fit(ctx: Ctx, text: str, kind: str, size: int, max_w: float) -> tuple[str, ImageFont.FreeTypeFont]:
    """Shrink the font until text fits; warn and truncate as a last resort."""
    for sz in range(size, max(10, size - 10) - 1, -1):
        font = ctx.f(kind, sz)
        if ctx.draw.textlength(text, font=font) <= s(max_w):
            return text, font
    font = ctx.f(kind, max(10, size - 10))
    warnings.append(f'Text cut to fit: "{text}"')
    while text and ctx.draw.textlength(text + "…", font=font) > s(max_w):
        text = text[:-1]
    return text + "…", font


# ---------------------------------------------------------------------------
# Primitives
# ---------------------------------------------------------------------------
def canvas(fonts_dir: str | None = None) -> Ctx:
    img = Image.new("RGB", (s(W), s(H)), BG)
    # Soft lime radial glow at centre
    glow = Image.new("L", (s(W), s(H)), 0)
    gd = ImageDraw.Draw(glow)
    gd.ellipse([s(W / 2 - 420), s(H / 2 - 260), s(W / 2 + 420), s(H / 2 + 260)], fill=38)
    glow = glow.filter(ImageFilter.GaussianBlur(s(140)))
    img = Image.composite(Image.new("RGB", img.size, LIME), img, glow)
    draw = ImageDraw.Draw(img)
    # Faint 50px grid
    for x in range(0, W + 1, 50):
        draw.line([(s(x), 0), (s(x), s(H))], fill=GRID, width=SCALE)
    for y in range(0, H + 1, 50):
        draw.line([(0, s(y)), (s(W), s(y))], fill=GRID, width=SCALE)
    return Ctx(img, draw, fonts_dir)


def top_label(ctx: Ctx, text: str) -> None:
    if not text.startswith("// "):
        text = "// " + text
    text = text.upper()
    t, font = _fit(ctx, text, "mono", 22, SAFE[2] - SAFE[0])
    ctx.draw.text((s(SAFE[0]), s(SAFE[1])), t, font=font, fill=LIME)


def card(ctx: Ctx, x: float, y: float, w: float, h: float, title: str, sub: str = "",
         highlight: bool = False, number: str | None = None) -> None:
    _check_safe(x, y, x + w, y + h, f'Card "{title}"')
    fill = LIME if highlight else CARD
    border = LIME if highlight else CARD_BORDER
    fg = BG if highlight else WHITE
    fg2 = BG if highlight else GREY
    ctx.draw.rounded_rectangle([s(x), s(y), s(x + w), s(y + h)], radius=s(RADIUS), fill=fill,
                               outline=border, width=s(1.5))
    pad = 22
    ty = y + pad
    if number:
        tag(ctx, x + pad, ty, number, on_lime=highlight)
        ty += 44
    t, font = _fit(ctx, title, "title", 30, w - 2 * pad)
    ctx.draw.text((s(x + pad), s(ty)), t, font=font, fill=fg)
    if sub:
        t2, font2 = _fit(ctx, sub, "body", 19, w - 2 * pad)
        ctx.draw.text((s(x + pad), s(ty + 44)), t2, font=font2, fill=fg2)


def tag(ctx: Ctx, x: float, y: float, text: str, on_lime: bool = False) -> float:
    font = ctx.f("mono", 15)
    text = text.upper()
    tw = ctx.draw.textlength(text, font=font) / SCALE
    color = BG if on_lime else LIME
    ctx.draw.rounded_rectangle([s(x), s(y), s(x + tw + 20), s(y + 30)], radius=s(RADIUS),
                               outline=color, width=s(1.5))
    ctx.draw.text((s(x + 10), s(y + 6)), text, font=font, fill=color)
    return tw + 20


def node(ctx: Ctx, cx: float, cy: float, r: float, label: str) -> None:
    _check_safe(cx - r, cy - r, cx + r, cy + r, f'Node "{label}"')
    ctx.draw.ellipse([s(cx - r), s(cy - r), s(cx + r), s(cy + r)], fill=CARD, outline=LIME, width=s(2))
    t, font = _fit(ctx, label.upper(), "mono", 18, 2 * r - 20)
    tw = ctx.draw.textlength(t, font=font) / SCALE
    ctx.draw.text((s(cx - tw / 2), s(cy - 12)), t, font=font, fill=LIME)


def arrow(ctx: Ctx, x0: float, y0: float, x1: float, y1: float, color=LIME) -> None:
    ctx.draw.line([(s(x0), s(y0)), (s(x1), s(y1))], fill=color, width=s(2))
    import math

    ang = math.atan2(y1 - y0, x1 - x0)
    size = 12
    p1 = (x1 - size * math.cos(ang - 0.45), y1 - size * math.sin(ang - 0.45))
    p2 = (x1 - size * math.cos(ang + 0.45), y1 - size * math.sin(ang + 0.45))
    ctx.draw.polygon([(s(x1), s(y1)), (s(p1[0]), s(p1[1])), (s(p2[0]), s(p2[1]))], fill=color)


def line(ctx: Ctx, x0: float, y0: float, x1: float, y1: float, color=GREY) -> None:
    ctx.draw.line([(s(x0), s(y0)), (s(x1), s(y1))], fill=color, width=s(1.5))


def result_card(ctx: Ctx, x: float, y: float, w: float, h: float, title: str, sub: str = "") -> None:
    card(ctx, x, y, w, h, title, sub, highlight=True)


# ---------------------------------------------------------------------------
# Layouts
# ---------------------------------------------------------------------------
def fan_in(ctx: Ctx, sources: list[dict], centre: str, result: dict) -> None:
    n = len(sources)
    if not 2 <= n <= 4:
        raise ValueError("fan_in needs 2-4 sources")
    x0, y0, x1, y1 = CONTENT
    cw, ch, gap = 380, 96, 20
    total = n * ch + (n - 1) * gap
    top = y0 + ((y1 - y0) - total) / 2
    cx, cy, r = 800, (y0 + y1) / 2, 90
    for i, src in enumerate(sources):
        y = top + i * (ch + gap)
        card(ctx, x0, y, cw, ch, src["title"], src.get("sub", ""))
        line(ctx, x0 + cw, y + ch / 2, cx - r, cy)
    node(ctx, cx, cy, r, centre)
    rw, rh = 420, 150
    arrow(ctx, cx + r, cy, x1 - rw - 10, cy)
    result_card(ctx, x1 - rw, cy - rh / 2, rw, rh, result["title"], result.get("sub", ""))


def flow(ctx: Ctx, steps: list[dict]) -> None:
    n = len(steps)
    if not 4 <= n <= 6:
        raise ValueError("flow needs 4-6 steps")
    x0, y0, x1, y1 = CONTENT
    gap = 40
    cw = ((x1 - x0) - (n - 1) * gap) / n
    ch = 200
    y = (y0 + y1) / 2 - ch / 2
    for i, st in enumerate(steps):
        x = x0 + i * (cw + gap)
        card(ctx, x, y, cw, ch, st["title"], st.get("sub", ""), highlight=(i == n - 1), number=f"{i + 1:02d}")
        if i < n - 1:
            arrow(ctx, x + cw + 4, y + ch / 2, x + cw + gap - 4, y + ch / 2)


def grid(ctx: Ctx, tiles: list[dict]) -> None:
    n = len(tiles)
    if n not in (4, 6):
        raise ValueError("grid needs 4 or 6 tiles")
    cols = 2 if n == 4 else 3
    rows = 2
    x0, y0, x1, y1 = CONTENT
    gap = 24
    cw = ((x1 - x0) - (cols - 1) * gap) / cols
    ch = ((y1 - y0) - (rows - 1) * gap) / rows
    for i, t in enumerate(tiles):
        r, c = divmod(i, cols)
        card(ctx, x0 + c * (cw + gap), y0 + r * (ch + gap), cw, ch, t["title"], t.get("sub", ""),
             number=f"{i + 1:02d}", highlight=bool(t.get("highlight")))


def columns(ctx: Ctx, options: list[dict]) -> None:
    if len(options) != 3:
        raise ValueError("columns needs exactly 3 options")
    x0, y0, x1, y1 = CONTENT
    gap = 32
    cw = ((x1 - x0) - 2 * gap) / 3
    ch = y1 - y0
    for i, op in enumerate(options):
        x = x0 + i * (cw + gap)
        card(ctx, x, y0, cw, ch, op["title"], op.get("sub", ""), highlight=bool(op.get("highlight")))
        effort = max(0, min(5, int(op.get("effort", 0))))
        label_font = ctx.f("mono", 15)
        fg = BG if op.get("highlight") else GREY
        ctx.draw.text((s(x + 22), s(y1 - 82)), "EFFORT", font=label_font, fill=fg)
        for k in range(5):
            bx = x + 22 + k * 44
            filled = k < effort
            col = (BG if op.get("highlight") else LIME) if filled else CARD_BORDER
            ctx.draw.rectangle([s(bx), s(y1 - 52), s(bx + 36), s(y1 - 40)], fill=col)


LAYOUTS = {"fan_in", "flow", "grid", "columns"}


def render(spec: dict, out_path: str, fonts_dir: str | None = None) -> list[str]:
    warnings.clear()
    ctx = canvas(fonts_dir)
    top_label(ctx, spec["label"])
    layout = spec["layout"]
    if layout == "fan_in":
        fan_in(ctx, spec["sources"], spec["centre"], spec["result"])
    elif layout == "flow":
        flow(ctx, spec["steps"])
    elif layout == "grid":
        grid(ctx, spec["tiles"])
    elif layout == "columns":
        columns(ctx, spec["options"])
    else:
        raise ValueError(f"Unknown layout {layout!r}; use one of {sorted(LAYOUTS)}")
    final = ctx.img.resize((W, H), Image.LANCZOS)
    final.save(out_path, "PNG", optimize=True)
    return list(warnings)


EXAMPLES = {
    "fan_in": {
        "layout": "fan_in",
        "label": "// how conversions reach Meta",
        "sources": [
            {"title": "Browser Pixel", "sub": "Fires in the visitor's browser"},
            {"title": "Server Event", "sub": "Sent from your server"},
            {"title": "Event ID", "sub": "Same ID on both"},
        ],
        "centre": "Dedupe",
        "result": {"title": "One Conversion", "sub": "Counted once in Meta"},
    },
    "flow": {
        "layout": "flow",
        "label": "// first search campaign, step by step",
        "steps": [
            {"title": "Goal", "sub": "Calls or form leads"},
            {"title": "Tracking", "sub": "Conversion tag live"},
            {"title": "Keywords", "sub": "Buyer-intent terms"},
            {"title": "Ads", "sub": "Match the search"},
            {"title": "Measured Leads", "sub": "Real cost per lead"},
        ],
    },
    "grid": {
        "layout": "grid",
        "label": "// website security checklist",
        "tiles": [
            {"title": "HTTPS", "sub": "Valid certificate"},
            {"title": "Updates", "sub": "Core and plugins"},
            {"title": "Backups", "sub": "Off-site, tested"},
            {"title": "Logins", "sub": "Two-factor on"},
        ],
    },
    "columns": {
        "layout": "columns",
        "label": "// three ways to build a website",
        "options": [
            {"title": "Builder", "sub": "Fastest start", "effort": 1},
            {"title": "WordPress", "sub": "Flexible, more upkeep", "effort": 3},
            {"title": "Custom", "sub": "Built for your needs", "effort": 5, "highlight": True},
        ],
    },
}


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("spec", nargs="?", help="Path to a JSON spec")
    p.add_argument("out", help="Output PNG path")
    p.add_argument("--example", choices=sorted(EXAMPLES), help="Render a built-in example instead of a spec")
    p.add_argument("--fonts-dir", help="Folder holding Inter / JetBrains Mono TTF files")
    args = p.parse_args(argv)

    if args.example:
        spec = EXAMPLES[args.example]
    elif args.spec:
        with open(args.spec, encoding="utf-8") as fh:
            spec = json.load(fh)
    else:
        p.error("give a spec file or --example")
        return 2

    warns = render(spec, args.out, args.fonts_dir)
    for w in warns:
        print("WARNING:", w, file=sys.stderr)
    print(f"Saved {args.out} ({W}x{H})")
    return 1 if warns else 0


if __name__ == "__main__":
    raise SystemExit(main())
