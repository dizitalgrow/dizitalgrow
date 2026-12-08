#!/usr/bin/env node
/**
 * Validates JSON-LD on every sitemap URL (or the paths given) against the required
 * and recommended properties Google documents for each rich result type, and checks
 * that every FAQ question marked up is visible in the page HTML.
 *
 *   node scripts/validate-structured-data.mjs http://localhost:3000 [--md] [/path ...]
 *
 * This is a local structural check. After deploying, spot-check one page of each type
 * with https://search.google.com/test/rich-results and https://validator.schema.org.
 */

const args = process.argv.slice(2);
const base = (args.find((a) => /^https?:\/\//.test(a)) || "http://localhost:3000").replace(/\/$/, "");
const asMd = args.includes("--md");
let paths = args.filter((a) => a.startsWith("/"));

const has = (o, k) => o && o[k] !== undefined && o[k] !== null && o[k] !== "" && !(Array.isArray(o[k]) && o[k].length === 0);

const RULES = {
  ProfessionalService: { required: ["name", "url"], recommended: ["logo", "telephone", "email", "areaServed", "sameAs"] },
  Organization: { required: ["name"], recommended: ["url", "logo"] },
  WebSite: { required: ["name", "url"], recommended: ["publisher"] },
  BreadcrumbList: { required: ["itemListElement"] },
  Service: { required: ["name", "provider"], recommended: ["description", "areaServed", "url"] },
  BlogPosting: { required: ["headline", "author", "datePublished"], recommended: ["image", "dateModified", "publisher", "mainEntityOfPage", "description"] },
  FAQPage: { required: ["mainEntity"] },
  WebApplication: { required: ["name", "offers"], recommended: ["applicationCategory", "operatingSystem", "url"] },
  CollectionPage: { required: ["name"] },
  ItemList: { required: ["itemListElement"] },
  HowTo: { required: ["name", "step"] },
};

const FORBIDDEN = ["AggregateRating", "Review"];

function typesOf(node) {
  return [].concat(node["@type"] || []);
}

function checkNode(node, html, problems, warnings) {
  const json = JSON.stringify(node);
  for (const f of FORBIDDEN) if (json.includes(`"${f}"`)) problems.push(`${f} present (needs real, verifiable data)`);

  for (const type of typesOf(node)) {
    const rule = RULES[type];
    if (!rule) continue;
    for (const k of rule.required || []) if (!has(node, k)) problems.push(`${type}: missing required "${k}"`);
    for (const k of rule.recommended || []) if (!has(node, k)) warnings.push(`${type}: missing recommended "${k}"`);

    if (type === "BreadcrumbList") {
      const items = node.itemListElement || [];
      items.forEach((it, i) => {
        if (it.position !== i + 1) problems.push(`BreadcrumbList: position ${it.position} at index ${i}`);
        if (!it.name) problems.push(`BreadcrumbList: item ${i + 1} has no name`);
        if (!it.item && i !== items.length - 1) problems.push(`BreadcrumbList: item ${i + 1} has no URL`);
      });
    }
    if (type === "FAQPage") {
      const decoded = html.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
      for (const q of node.mainEntity || []) {
        if (!q.name || !q.acceptedAnswer?.text) problems.push("FAQPage: question without name/answer");
        // Visible check: the question must appear in an element, not only inside the JSON-LD
        const withoutLd = decoded.replace(/<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi, "");
        if (q.name && !withoutLd.includes(q.name.slice(0, 60))) problems.push(`FAQPage: question not visible on page: "${q.name.slice(0, 60)}"`);
      }
    }
    if (type === "WebApplication") {
      const o = node.offers || {};
      if (String(o.price) !== "0" || o.priceCurrency !== "INR") problems.push("WebApplication: offers should be price 0 INR");
    }
    if (type === "BlogPosting") {
      const a = node.author || {};
      if (!a["@type"] || !a.name) problems.push("BlogPosting: author needs @type and name");
      if (node.headline && node.headline.length > 110) problems.push("BlogPosting: headline over 110 characters");
    }
  }
}

async function main() {
  if (paths.length === 0) {
    const xml = await (await fetch(`${base}/sitemap.xml`)).text();
    paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  }

  const results = [];
  for (const p of paths) {
    const html = await (await fetch(base + p)).text();
    const problems = [];
    const warnings = [];
    const types = [];
    for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
      let data;
      try {
        data = JSON.parse(m[1]);
      } catch {
        problems.push("Invalid JSON in ld+json block");
        continue;
      }
      for (const node of [].concat(data["@graph"] || data)) {
        types.push(typesOf(node).join("/"));
        checkNode(node, html, problems, warnings);
      }
    }
    if (!types.some((t) => t.includes("ProfessionalService"))) problems.push("Sitewide Organization/ProfessionalService missing");
    if (p !== "/" && !types.includes("BreadcrumbList")) warnings.push("No BreadcrumbList");
    results.push({ path: p, types, problems: [...new Set(problems)], warnings: [...new Set(warnings)] });
  }

  const failing = results.filter((r) => r.problems.length);
  if (asMd) {
    const byType = {};
    for (const r of results) for (const t of r.types) byType[t] = (byType[t] || 0) + 1;
    console.log(`Checked ${results.length} URLs on ${base}. ${failing.length} with errors.\n`);
    console.log("| Type | Pages |\n| --- | --- |");
    for (const [t, n] of Object.entries(byType).sort((a, b) => b[1] - a[1])) console.log(`| ${t} | ${n} |`);
    console.log("\n| URL | Types | Errors | Warnings |\n| --- | --- | --- | --- |");
    for (const r of results) {
      console.log(`| ${r.path} | ${r.types.join(", ")} | ${r.problems.join("; ") || "none"} | ${r.warnings.join("; ") || ""} |`);
    }
  } else {
    for (const r of results) {
      if (r.problems.length || r.warnings.length) {
        console.log(r.path);
        r.problems.forEach((x) => console.log("  ERROR", x));
        r.warnings.forEach((x) => console.log("  warn ", x));
      }
    }
    console.log(`\n${results.length} URLs checked, ${failing.length} with errors.`);
  }
  process.exit(failing.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
