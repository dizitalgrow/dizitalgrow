import test from "node:test";
import assert from "node:assert/strict";
import { REDIRECTS, cleanPath, resolveRedirect } from "../lib/redirects.ts";
import { SERVICE_DETAIL_PAGES } from "../constants/site-data.ts";
import { SOLUTIONS_DATA } from "../constants/solutions-data.ts";
import { INDUSTRIES_DATA } from "../constants/industries-data.ts";
import { TOOLS_DATA, TOOL_CATEGORIES } from "../constants/tools-data.ts";

const go = (pathname, search = "", host = "dizitalgrow.in") => resolveRedirect({ host, pathname, search });
const under = (base, data) => Object.keys(data).map((slug) => `${base}/${slug}`);

const PAGES = new Set([
  "/", "/about", "/blog", "/blog/editorial-policy", "/contact", "/industries", "/meta-capi", "/privacy-policy",
  "/process", "/services", "/solutions", "/terms", "/tools", "/work", "/sitemap.xml",
  "/blog/category/web-development",
  ...under("/services", SERVICE_DETAIL_PAGES),
  ...under("/solutions", SOLUTIONS_DATA),
  ...under("/industries", INDUSTRIES_DATA),
  ...under("/tools", TOOLS_DATA),
]);

test("every redirect ends on a live page, in one step", () => {
  for (const [from, to] of Object.entries(REDIRECTS)) {
    const [page, hash] = to.split("#");
    assert.ok(PAGES.has(page), `${from} points to ${to}, which is not a page`);
    assert.ok(!REDIRECTS[page], `${from} points to another redirect`);
    if (page === "/tools" && hash) assert.ok(TOOL_CATEGORIES[hash], `${to} has no matching section`);
  }
});

test("no live page is redirected away", () => {
  for (const page of PAGES) {
    assert.equal(REDIRECTS[page], undefined, `${page} is live but listed as moved`);
    assert.equal(go(page), null);
  }
});

test("typing mistakes are corrected in one step", () => {
  assert.equal(go("/ABOUT"), "/about");
  assert.equal(go("/about/"), "/about");
  assert.equal(go("/Services/Google-Ads/"), "/services/google-ads");
  assert.equal(go("//services//google-ads"), "/services/google-ads");
  assert.equal(go("/index.html"), "/");
  assert.equal(go("/services/index.html"), "/services");
  assert.equal(go("/about.html"), "/about");
  assert.equal(go("/about%20"), "/about");
  assert.equal(go("/about)."), "/about");
});

test("a mistake and an old address together still take one step", () => {
  assert.equal(go("/FAQ/"), "/#faq");
  assert.equal(go("/Solutions/SaaS-MVP.html"), "/solutions/saas-development");
  assert.equal(go("/faq", "", "www.dizitalgrow.in"), "https://dizitalgrow.in/#faq");
  assert.equal(go("/Terms-Of-Service/", "?a=B", "WWW.dizitalgrow.in:443"), "https://dizitalgrow.in/terms?a=B");
});

test("www moves to the main address and keeps files and queries", () => {
  assert.equal(go("/", "", "www.dizitalgrow.in"), "https://dizitalgrow.in/");
  assert.equal(go("/Logo.PNG", "?v=2", "www.dizitalgrow.in"), "https://dizitalgrow.in/Logo.PNG?v=2");
});

test("campaign tags survive, before any #section", () => {
  assert.equal(go("/faq", "?utm_source=ig&utm_campaign=A%20b"), "/?utm_source=ig&utm_campaign=A%20b#faq");
});

test("old blog paging maps to the new numbers", () => {
  assert.equal(go("/blog/page/3/"), "/blog?page=3");
  assert.equal(go("/blog/page/1"), "/blog");
  assert.equal(go("/blog", "?page=1&utm_source=x"), "/blog?utm_source=x");
  assert.equal(go("/blog", "?page=2"), null);
});

test("unknown addresses and files are left alone", () => {
  for (const path of ["/nothing-here", "/tools/unknown", "/robots.txt", "/Images/Photo.JPG", "/%E0%A4%A8"]) {
    assert.equal(go(path), null, path);
  }
});

test("a corrected address is never corrected again", () => {
  for (const path of ["/A/index/index.html/", "/x.html.html", "/about/.,/", "/", "/INDEX.HTM"]) {
    const once = cleanPath(path);
    assert.equal(cleanPath(once), once);
  }
});
