/** Money and advertising sums. Bad input counts as 0; results that cannot exist are null. */
const clean = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

/** Margin is on the selling price, markup is on the cost. */
export function calculateMargin(cost: number, price: number) {
  const c = clean(cost);
  const p = clean(price);
  const profit = p - c;
  return {
    price: p,
    profit,
    margin: p > 0 ? (profit / p) * 100 : null,
    markup: c > 0 ? (profit / c) * 100 : null,
  };
}

/** Selling price that leaves the wanted margin. Null at 100% or more: no price can do that. */
export function priceForMargin(cost: number, margin: number): number | null {
  const m = clean(margin);
  return m >= 100 ? null : clean(cost) / (1 - m / 100);
}

export function calculateRoas(spend: number, revenue: number, margin: number) {
  const s = clean(spend);
  const r = clean(revenue);
  const m = Math.min(clean(margin), 100) / 100;
  return {
    roas: s > 0 ? r / s : null,
    breakEven: m > 0 ? 1 / m : null,
    profit: r * m - s,
  };
}

/** Works back from customers to leads, clicks and spend. */
export function calculateAdBudget(customers: number, closeRate: number, pageRate: number, costPerClick: number) {
  const close = Math.min(clean(closeRate), 100) / 100;
  const page = Math.min(clean(pageRate), 100) / 100;
  if (close === 0 || page === 0) return null;
  // toFixed first: 10 / 0.1 style float noise must not round up to an extra lead.
  const up = (n: number) => Math.ceil(Number(n.toFixed(6)));
  const wanted = clean(customers);
  const leads = up(wanted / close);
  const clicks = up(leads / page);
  const budget = clicks * clean(costPerClick);
  return {
    leads,
    clicks,
    budget,
    daily: budget / 30,
    costPerLead: leads > 0 ? budget / leads : 0,
    costPerCustomer: wanted > 0 ? budget / wanted : 0,
  };
}

/** Reducing-balance EMI. */
export function calculateEmi(principal: number, yearlyRate: number, months: number) {
  const p = clean(principal);
  const n = Math.floor(clean(months));
  const r = clean(yearlyRate) / 1200;
  if (p === 0 || n === 0) return { emi: 0, total: 0, interest: 0 };
  const growth = Math.pow(1 + r, n);
  // Over a very long term the growth passes what a number can hold; the EMI is then just the interest.
  const emi = r === 0 ? p / n : Number.isFinite(growth) ? (p * r * growth) / (growth - 1) : p * r;
  return { emi, total: emi * n, interest: emi * n - p };
}
