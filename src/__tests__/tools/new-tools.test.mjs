import test from "node:test";
import assert from "node:assert/strict";
import { calculateAdBudget, calculateEmi, calculateMargin, calculateRoas, priceForMargin } from "../../features/tools/logic/business.ts";
import { buildWhatsAppLink, countText, normalizeWhatsAppNumber } from "../../features/tools/logic/text.ts";

test("margin and markup differ", () => {
  const r = calculateMargin(100, 150);
  assert.equal(r.profit, 50);
  assert.equal(r.margin.toFixed(1), "33.3");
  assert.equal(r.markup, 50);
  assert.equal(calculateMargin(0, 0).margin, null);
  assert.equal(calculateMargin(150, 100).profit, -50);
});

test("price for a target margin", () => {
  assert.equal(priceForMargin(600, 40), 1000);
  assert.equal(priceForMargin(600, 100), null);
});

test("ROAS, break-even and profit", () => {
  const r = calculateRoas(10000, 40000, 25);
  assert.equal(r.roas, 4);
  assert.equal(r.breakEven, 4);
  assert.equal(r.profit, 0);
  assert.equal(calculateRoas(0, 40000, 25).roas, null);
  assert.equal(calculateRoas(10, 40, 0).breakEven, null);
});

test("ad budget works back from customers", () => {
  const r = calculateAdBudget(10, 10, 5, 20);
  assert.deepEqual([r.leads, r.clicks, r.budget], [100, 2000, 40000]);
  assert.equal(r.costPerLead, 400);
  assert.equal(r.costPerCustomer, 4000);
  assert.equal(calculateAdBudget(10, 0, 5, 20), null);
});

test("EMI", () => {
  const r = calculateEmi(1000000, 12, 12);
  assert.equal(Math.round(r.emi), 88849);
  assert.equal(calculateEmi(1200, 0, 12).emi, 100);
  assert.equal(calculateEmi(0, 12, 12).emi, 0);
});

test("WhatsApp numbers and links", () => {
  assert.equal(normalizeWhatsAppNumber("98765 43210"), "919876543210");
  assert.equal(normalizeWhatsAppNumber("098765-43210"), "919876543210");
  assert.equal(normalizeWhatsAppNumber("+91 98765 43210"), "919876543210");
  assert.equal(normalizeWhatsAppNumber("+65 9123 4567"), "6591234567");
  assert.equal(normalizeWhatsAppNumber("12"), null);
  assert.equal(buildWhatsAppLink("9876543210", "Hi & bye"), "https://wa.me/919876543210?text=Hi%20%26%20bye");
  assert.equal(buildWhatsAppLink("9876543210", " "), "https://wa.me/919876543210");
});

test("text counts", () => {
  const r = countText("Hello there. How are you?\n\nFine!");
  assert.deepEqual([r.words, r.sentences, r.paragraphs], [6, 3, 2]);
  assert.equal(countText("").words, 0);
  assert.equal(countText("👍").characters, 1);
});

test("EMI stays a number over a very long term", () => {
  assert.ok(Number.isFinite(calculateEmi(1000000, 100, 100000).emi));
});
