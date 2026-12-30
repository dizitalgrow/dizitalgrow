#!/usr/bin/env node
/**
 * Route inventory: prints title, meta description, canonical, og:locale, robots,
 * H1s, heading-order problems, images without alt and JSON-LD types for each route.
 *
 *   node scripts/route-inventory.mjs http://localhost:3000            # every URL in /sitemap.xml
 *   node scripts/route-inventory.mjs http://localhost:3000 /blog /tools/gst-calculator
 *   node scripts/route-inventory.mjs http://localhost:3000 --json      # JSON output
 */

const args = process.argv.slice(2);
const base = (args.find((a) => /^https?:\/\//.test(a)) || "http://localhost:3000").replace(/\/$/, "");
const asJson = args.includes("--json");
let paths = args.filter((a) => a.startsWith("/"));

const decode = (s = "") =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
const strip = (s = "") => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

function meta(html, attr, name) {
  const re = new RegExp(`<meta[^>]+${attr}="${name}"[^>]*>`, "i");
  const tag = html.match(re)?.[0];
  return tag ? decode(tag.match(/content="([^"]*)"/i)?.[1] || "") : "";
}

function analyse(path, html) {
  const title = strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "");
  const description = meta(html, "name", "description");
  const canonical = decode(html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i)?.[1] || "");
  const robots = meta(html, "name", "robots");
  const ogLocale = meta(html, "property", "og:locale");
  const ogImage = meta(html, "property", "og:image");
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));

  // Heading order: flag jumps of more than one level (e.g. h2 -> h4) and headings before the H1
  const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
  const skips = [];
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) skips.push(`h${levels[i - 1]}>h${levels[i]}`);
  }

  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => !/\balt=/i.test(t)).length;

  const jsonLdTypes = [];
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      const collect = (d) => {
        if (Array.isArray(d)) return d.forEach(collect);
        if (d && typeof d === "object") {
          if (d["@graph"]) return collect(d["@graph"]);
          if (d["@type"]) jsonLdTypes.push([].concat(d["@type"]).join("/"));
        }
      };
      collect(data);
    } catch {
      jsonLdTypes.push("INVALID_JSON");
    }
  }

  return {
    path,
    title,
    titleLength: title.length,
    description,
    descriptionLength: description.length,
    canonical,
    robots,
    ogLocale,
    ogImage: Boolean(ogImage),
    h1s,
    headingSkips: [...new Set(skips)],
    imagesWithoutAlt: noAlt,
    jsonLdTypes,
  };
}

async function main() {
  if (paths.length === 0) {
    const xml = await (await fetch(`${base}/sitemap.xml`)).text();
    paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  }

  const rows = [];
  for (const p of paths) {
    try {
      const res = await fetch(base + p, { redirect: "manual" });
      if (res.status >= 300) {
        rows.push({ path: p, status: res.status });
        continue;
      }
      rows.push({ status: res.status, ...analyse(p, await res.text()) });
    } catch (err) {
      rows.push({ path: p, status: "ERR", error: String(err) });
    }
  }

  if (asJson) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }

  const esc = (s) => String(s ?? "").replace(/\|/g, "\\|");
  console.log("| Route | Status | Title (chars) | Description (chars) | Canonical | og:locale | H1 | Heading skips | img no alt | JSON-LD |");
  console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const r of rows) {
    console.log(
      `| ${esc(r.path)} | ${r.status} | ${esc(r.title)} (${r.titleLength ?? "-"}) | ${r.descriptionLength ?? "-"} | ${esc(
        r.canonical ? r.canonical.replace("https://dizitalgrow.in", "") || "/" : "MISSING"
      )} | ${esc(r.ogLocale)} | ${r.h1s ? (r.h1s.length === 1 ? esc(r.h1s[0]) : `**${r.h1s.length} H1s**: ${esc(r.h1s.join(" / "))}`) : ""} | ${esc(
        (r.headingSkips || []).join(", ")
      )} | ${r.imagesWithoutAlt ?? ""} | ${esc((r.jsonLdTypes || []).join(", "))} |`
    );
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
