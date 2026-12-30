import { calculateGst } from "./gst.ts";
import { roundPaise } from "./format.ts";
import { priceForMargin } from "./business.ts";

const atLeastZero = (value: number) => (Number.isFinite(value) && value > 0 ? value : 0);

/** Business costs come off before tax, so only the take-home part is grossed up. */
export function calculateFreelanceRate({ takeHome, taxPercent, expenses, weeksOff, billableHours }: { takeHome: number; taxPercent: number; expenses: number; weeksOff: number; billableHours: number }) {
  const tax = Math.min(80, atLeastZero(taxPercent)) / 100;
  const billing = Math.round(atLeastZero(takeHome) / (1 - tax) + atLeastZero(expenses));
  const weeks = Math.max(1, 52 - atLeastZero(weeksOff));
  const hours = roundPaise(weeks * atLeastZero(billableHours));
  const hourly = hours > 0 ? Math.ceil(billing / hours) : null;

  return { billing, weeks, hours, hourly, daily: hourly === null ? null : hourly * 8, monthly: Math.round(billing / 12) };
}

/** Fixed price: costs, then a margin on the selling price, then a separate buffer. Null at a margin of 100% or more. */
export function calculateProjectPrice({ hours, hourlyCost, directCosts, overheadPercent, marginPercent, bufferPercent }: { hours: number; hourlyCost: number; directCosts: number; overheadPercent: number; marginPercent: number; bufferPercent: number }) {
  const labour = atLeastZero(hours) * atLeastZero(hourlyCost);
  const direct = atLeastZero(directCosts);
  const overhead = ((labour + direct) * atLeastZero(overheadPercent)) / 100;
  const cost = labour + direct + overhead;
  const beforeBuffer = priceForMargin(cost, marginPercent);
  if (beforeBuffer === null) return null;
  const buffer = (beforeBuffer * atLeastZero(bufferPercent)) / 100;

  return { labour, direct, overhead, cost, profit: beforeBuffer - cost, buffer, price: beforeBuffer + buffer };
}

interface InvoiceLine {
  quantity: number;
  rate: number;
}

/** The discount comes off before GST. */
export function calculateInvoice(lines: InvoiceLine[], discount: number, gstRate: number) {
  const subtotal = roundPaise(lines.reduce((sum, line) => sum + atLeastZero(line.quantity) * atLeastZero(line.rate), 0));
  const discountUsed = Math.min(subtotal, atLeastZero(discount));
  const { totalGst, cgstAmount, sgstAmount, grossAmount } = calculateGst(roundPaise(subtotal - discountUsed), "exclusive", gstRate);

  return { subtotal, discount: discountUsed, tax: totalGst, cgst: cgstAmount, sgst: sgstAmount, total: grossAmount };
}
