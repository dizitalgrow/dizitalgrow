import test from "node:test";
import assert from "node:assert/strict";

import { calculateGst } from "../../features/tools/logic/gst.ts";
import {
  calculatePercentageOf,
  calculateWhatPercentIs,
  calculatePercentageChange,
} from "../../features/tools/logic/percentage.ts";
import { calculateDiscount } from "../../features/tools/logic/discount.ts";
import { calculateFreelanceRate, calculateInvoice, calculateProjectPrice } from "../../features/tools/logic/pricing.ts";
import { generateSlug } from "../../features/tools/logic/slug.ts";
import { buildUtmUrl } from "../../features/tools/logic/utm.ts";
import { generateQRCodeSVG, wifiCode } from "../../features/tools/logic/qr-code.ts";

test("calculateGst - Exclusive calculation (Add GST)", () => {
  const result = calculateGst(10000, "exclusive", 18);
  assert.equal(result.netAmount, 10000);
  assert.equal(result.totalGst, 1800);
  assert.equal(result.grossAmount, 11800);
  assert.equal(result.cgstAmount, 900);
  assert.equal(result.sgstAmount, 900);
  assert.equal(result.igstAmount, 1800);
});

test("calculateGst - Inclusive calculation (Extract GST)", () => {
  const result = calculateGst(11800, "inclusive", 18);
  assert.equal(result.grossAmount, 11800);
  assert.equal(result.netAmount, 10000);
  assert.equal(result.totalGst, 1800);
  assert.equal(result.cgstAmount, 900);
  assert.equal(result.sgstAmount, 900);
});

test("calculateGst - Boundary rates (0%, 5%, 12%, 28%) and zero amount", () => {
  const zeroAmount = calculateGst(0, "exclusive", 18);
  assert.equal(zeroAmount.netAmount, 0);
  assert.equal(zeroAmount.totalGst, 0);
  assert.equal(zeroAmount.grossAmount, 0);

  const zeroRate = calculateGst(5000, "exclusive", 0);
  assert.equal(zeroRate.totalGst, 0);
  assert.equal(zeroRate.grossAmount, 5000);

  const rate5 = calculateGst(1000, "exclusive", 5);
  assert.equal(rate5.totalGst, 50);
  assert.equal(rate5.grossAmount, 1050);

  const rate28 = calculateGst(1000, "exclusive", 28);
  assert.equal(rate28.totalGst, 280);
  assert.equal(rate28.grossAmount, 1280);
});

test("GST works to the paisa, and the halves add up", () => {
  const small = calculateGst(99, "exclusive", 18);
  assert.equal(small.totalGst, 17.82);
  assert.equal(small.grossAmount, 116.82);
  assert.equal(small.cgstAmount + small.sgstAmount, small.totalGst);
  assert.equal(calculateGst(116.82, "inclusive", 18).netAmount, 99);
});

test("percentages", () => {
  assert.equal(calculatePercentageOf(20, 5000).answer, "1,000");
  assert.equal(calculatePercentageOf(0, 5000).answer, "0");
  assert.equal(calculatePercentageOf(12.5, 80).answer, "10");
  assert.equal(calculateWhatPercentIs(250, 1000).answer, "25%");
  assert.equal(calculatePercentageChange(100, 150).answer, "+50%");
  assert.equal(calculatePercentageChange(100, 75).answer, "−25%");
  assert.equal(calculatePercentageChange(100, 100).answer, "0%");
});

test("percentages with no answer say so instead of showing 0%", () => {
  assert.equal(calculateWhatPercentIs(100, 0).answer, null);
  assert.equal(calculatePercentageChange(0, 50).answer, null);
});

test("calculateDiscount - Single and Stacked coupons", () => {
  // 1000 with 20% discount = 800
  const single = calculateDiscount(1000, 20, 0);
  assert.equal(single.discountedPrice, 800);
  assert.equal(single.finalPrice, 800);
  assert.equal(single.totalSavings, 200);

  // 1000 with 20% discount + 10% coupon = 800 - 80 = 720 (28% effective)
  const stacked = calculateDiscount(1000, 20, 10);
  assert.equal(stacked.finalPrice, 720);
  assert.equal(stacked.totalSavings, 280);
  assert.equal(stacked.effectiveDiscountPercent, 28);
});

test("calculateDiscount - Boundary cases (0% and 100% discount)", () => {
  const noDiscount = calculateDiscount(1500, 0, 0);
  assert.equal(noDiscount.finalPrice, 1500);
  assert.equal(noDiscount.totalSavings, 0);

  const fullDiscount = calculateDiscount(2000, 100, 0);
  assert.equal(fullDiscount.finalPrice, 0);
  assert.equal(fullDiscount.totalSavings, 2000);
});

test("freelance rate: costs come off before tax", () => {
  const rate = calculateFreelanceRate({ takeHome: 1200000, taxPercent: 25, expenses: 100000, weeksOff: 4, billableHours: 25 });
  assert.equal(rate.billing, 1700000);
  assert.equal(rate.hours, 1200);
  assert.equal(rate.hourly, 1417);
  assert.equal(rate.daily, 1417 * 8);
  assert.equal(calculateFreelanceRate({ takeHome: 1, taxPercent: 0, expenses: 0, weeksOff: 0, billableHours: 0 }).hourly, null);
});

test("project price: the margin is a share of the price, not of the cost", () => {
  const quote = calculateProjectPrice({ hours: 100, hourlyCost: 700, directCosts: 5000, overheadPercent: 0, marginPercent: 25, bufferPercent: 10 });
  assert.equal(quote.cost, 75000);
  assert.equal(quote.profit, 25000);
  assert.equal(Math.round(quote.price), 110000);
  assert.equal(calculateProjectPrice({ hours: 1, hourlyCost: 1, directCosts: 0, overheadPercent: 0, marginPercent: 100, bufferPercent: 0 }), null);
});

test("invoice: discount before GST, and never below zero", () => {
  const sum = calculateInvoice([{ quantity: 2, rate: 1000 }, { quantity: 1, rate: 499.5 }], 499.5, 18);
  assert.deepEqual([sum.subtotal, sum.tax, sum.cgst, sum.sgst, sum.total], [2499.5, 360, 180, 180, 2360]);
  assert.equal(calculateInvoice([{ quantity: 1, rate: 100 }], 500, 18).total, 0);
});

test("generateSlug - URL sanitization", () => {
  assert.equal(generateSlug("Hello World!"), "hello-world");
  assert.equal(generateSlug("  Next.js 16 Web Development & Apps  "), "nextjs-16-web-development-apps");
  assert.equal(generateSlug("Café & Résumé 2026"), "cafe-resume-2026");
  assert.equal(generateSlug("---Multiple---Dashes---"), "multiple-dashes");
  assert.equal(generateSlug(""), "");
  assert.equal(generateSlug("Price - What's in 2.5 kg?"), "price-whats-in-2-5-kg");
  assert.equal(generateSlug("The Cost of a Cake", { separator: "_", removeStopWords: true }), "cost_cake");
  assert.equal(generateSlug("To be or not to be", { removeStopWords: true }), "to-be-or-not-to-be");
});

test("buildUtmUrl - Tracking URL construction", () => {
  const url = buildUtmUrl("dizitalgrow.in/services", {
    source: "Google",
    medium: "CPC",
    campaign: "Summer Sale 2026",
  });

  assert.equal(
    url,
    "https://dizitalgrow.in/services?utm_source=google&utm_medium=cpc&utm_campaign=summer-sale-2026"
  );

  const withExistingQuery = buildUtmUrl("https://dizitalgrow.in/contact?plan=pro", {
    source: "newsletter",
    medium: "email",
  });
  assert.ok(withExistingQuery.includes("plan=pro"));
  assert.ok(withExistingQuery.includes("utm_source=newsletter"));
  assert.equal(buildUtmUrl("HTTPS://example.com/a#b", { source: "x", medium: "", campaign: "" }), "https://example.com/a?utm_source=x#b");
  assert.equal(buildUtmUrl("https://example.com/?utm_term=old", { source: "x", medium: "", campaign: "", term: "" }), "https://example.com/?utm_source=x");
  for (const bad of ["", "not a link", "hello", "ftp://example.com"]) assert.equal(buildUtmUrl(bad, { source: "x", medium: "y", campaign: "z" }), null);
});

test("generateQRCodeSVG - Valid SVG markup generation", () => {
  const svg = generateQRCodeSVG("https://dizitalgrow.in");
  assert.ok(svg.includes("<svg"));
  assert.ok(svg.includes("viewBox="));
  assert.ok(svg.includes("<rect"));
  assert.ok(svg.includes("<path d="));
  assert.ok(svg.endsWith("</svg>"));
});

test("QR code: nothing to show for empty or oversized text", () => {
  assert.equal(generateQRCodeSVG("  "), null);
  assert.equal(generateQRCodeSVG("x".repeat(5000)), null);
  assert.equal(wifiCode("My;Cafe", 'a"b'), 'WIFI:T:WPA;S:My\\;Cafe;P:a\\"b;;');
  assert.equal(wifiCode("Open", ""), "WIFI:T:nopass;S:Open;;");
});
