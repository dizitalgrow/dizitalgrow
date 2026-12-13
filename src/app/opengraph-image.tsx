import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "DizitalGrow: websites, ads and conversion tracking for growing Indian businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Space Grotesk Bold for the headline. Fetched from Google Fonts at build time
 * (no User-Agent -> TTF, which ImageResponse supports). Falls back to the
 * built-in font if the network is unavailable, so the build never fails on it.
 */
async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap")
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * Default social image for every route that does not set its own.
 * Mirrors the Instagram look: black, lime key word, bold uppercase headline, DG mark
 * (white DG with the lime rising arrow from the brand icon set). Flat: no shadows.
 */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "brand", "dg-mark-white-lime-1024.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const displayFont = await loadDisplayFont();
  const display = displayFont ? "Space Grotesk" : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050505",
          padding: "64px 72px",
          border: "2px solid rgba(213,255,64,0.25)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={logoSrc} width={72} height={72} alt="" />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, fontFamily: display, color: "#FFFFFF", letterSpacing: -0.5 }}>
            DIZITAL<span style={{ color: "#D5FF40", marginLeft: 8 }}>GROW</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#D5FF40", letterSpacing: 4, fontFamily: "monospace" }}>
            {"// DIGITAL GROWTH FOR INDIAN BUSINESSES"}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 104,
              fontWeight: 700,
              fontFamily: display,
              lineHeight: 1.02,
              color: "#FFFFFF",
              letterSpacing: -3,
            }}
          >
            GROW BEYOND&nbsp;<span style={{ color: "#D5FF40" }}>OFFLINE</span>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#B0B0B0" }}>
          <span>Websites · Apps · Meta &amp; Google Ads · SEO · Conversion tracking</span>
          <span style={{ color: "#D5FF40" }}>dizitalgrow.in</span>
        </div>
      </div>
    ),
    {
      ...size,
      ...(displayFont
        ? { fonts: [{ name: "Space Grotesk", data: displayFont, weight: 700 as const, style: "normal" as const }] }
        : {}),
    }
  );
}
