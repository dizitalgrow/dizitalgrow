/** ₹ with Indian grouping, rounded to the rupee. */
export const rupees = (value: number) => `${value < 0 ? "−" : ""}₹${Math.abs(Math.round(value)).toLocaleString("en-IN")}`;

/** ₹ with paise, but only when there are any. For tax, invoices and prices. */
export function rupeesExact(value: number) {
  const amount = Math.abs(roundPaise(value));
  const digits = Number.isInteger(amount) ? 0 : 2;
  return `${value < 0 ? "−" : ""}₹${amount.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: 2 })}`;
}

export const roundPaise = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

export const formatNumber = (value: number) => value.toLocaleString("en-IN", { maximumFractionDigits: 2 });

/** Today plus some days as YYYY-MM-DD in the visitor's own time zone. */
export function dateInput(daysFromNow = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

/** "2026-12-30" becomes "30 Dec 2026". */
export function readableDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
