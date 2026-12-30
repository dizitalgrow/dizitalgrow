"use client";

import { useState } from "react";
import { calculateDiscount } from "../logic/discount";
import { formatNumber, rupeesExact } from "../logic/format";
import { Choice, NumberField } from "../ui/fields";
import { Results } from "../ui/output";

const PRESETS = [10, 20, 25, 30, 50, 70].map((rate) => [rate, `${rate}%`] as const);

export function DiscountCalculator() {
  const [price, setPrice] = useState(4999);
  const [discount, setDiscount] = useState(25);
  const [coupon, setCoupon] = useState(0);
  const result = calculateDiscount(price, discount, coupon);
  const rows: [string, string][] = [["Discount", rupeesExact(result.primarySavings)]];
  if (coupon > 0) rows.push(["Coupon", rupeesExact(result.couponSavings)]);
  rows.push(["You save", rupeesExact(result.totalSavings)], ["Total discount", `${formatNumber(result.effectiveDiscountPercent)}%`]);

  return (
    <div className="calc">
      <div className="calc-in">
        <NumberField label="Original price (₹)" value={price} onChange={setPrice} />
        <NumberField label="Discount (%)" max={100} value={discount} onChange={setDiscount} />
        <Choice label="Common discounts" value={discount} options={PRESETS} onChange={setDiscount} />
        <NumberField label="Extra coupon (%), optional" hint="Taken off the price that is already discounted." max={100} value={coupon} onChange={setCoupon} />
      </div>
      <Results label="You pay" value={rupeesExact(result.finalPrice)} rows={rows} />
    </div>
  );
}
