"use client";

import React, { useState } from "react";
import { calculateDiscount } from "../logic/discount";

export function DiscountCalculatorTool() {
  const [originalPrice, setOriginalPrice] = useState(4999);
  const [discountPercent, setDiscountPercent] = useState(25);
  const [additionalCouponPercent, setAdditionalCouponPercent] = useState(10);
  const [enableCoupon, setEnableCoupon] = useState(false);

  // Pure logic calculation:
  const {
    primarySavings: primaryDiscountAmount,
    couponSavings: couponDiscountAmount,
    finalPrice: finalPayablePrice,
    totalSavings: totalMoneySaved,
    effectiveDiscountPercent,
  } = calculateDiscount(
    originalPrice,
    discountPercent,
    enableCoupon ? additionalCouponPercent : 0
  );
  const effectiveDiscountRate = effectiveDiscountPercent.toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Original List Price (₹)
          </label>
          <input
            type="number"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(Number(e.target.value))}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none font-mono text-base font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Primary Discount (%)
          </label>
          <input
            type="number"
            value={discountPercent}
            onChange={(e) => setDiscountPercent(Number(e.target.value))}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none font-mono text-base font-bold"
          />
        </div>
      </div>

      {/* Preset Discount Chips */}
      <div>
        <span className="text-xs font-mono uppercase tracking-wider text-[#52525B] font-bold block mb-2">
          COMMON DISCOUNT PRESETS
        </span>
        <div className="flex flex-wrap gap-2">
          {[10, 15, 20, 25, 30, 40, 50, 70].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => setDiscountPercent(rate)}
              className={`px-3 py-1.5 text-xs font-mono rounded-[2px] border cursor-pointer transition-colors ${
                discountPercent === rate
                  ? "bg-[#D5FF40] text-[#050505] font-bold border-[#5C7A00]"
                  : "bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#0A0A0A]"
              }`}
            >
              {rate}% Off
            </button>
          ))}
        </div>
      </div>

      {/* Additional Coupon Option */}
      <div className="pt-2 border-t border-[#E4E4E7]">
        <label className="inline-flex items-center gap-2 text-xs font-mono text-[#52525B] cursor-pointer mb-2">
          <input
            type="checkbox"
            checked={enableCoupon}
            onChange={(e) => setEnableCoupon(e.target.checked)}
            className="accent-[#5C7A00]"
          />
          <span>Add Extra Promotional Coupon Code (%)</span>
        </label>

        {enableCoupon && (
          <div className="max-w-xs pt-1">
            <input
              type="number"
              value={additionalCouponPercent}
              onChange={(e) => setAdditionalCouponPercent(Number(e.target.value))}
              placeholder="Coupon %"
              className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none font-mono"
            />
          </div>
        )}
      </div>

      {/* Final Price Result Display */}
      <div className="border border-[#E4E4E7] bg-white p-6 rounded-[2px] space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4 text-center sm:text-left">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B] block">
              FINAL DISCOUNTED PRICE
            </span>
            <p className="font-display text-4xl sm:text-5xl font-black text-[#5C7A00]">
              ₹{finalPayablePrice.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="sm:text-right">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B] block">
              TOTAL MONEY SAVED
            </span>
            <p className="font-display text-2xl font-bold text-green-700">
              ₹{totalMoneySaved.toLocaleString("en-IN")}
            </p>
            <span className="text-[11px] font-mono text-[#71717A]">
              ({effectiveDiscountRate}% Total Savings)
            </span>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-1.5 text-xs font-mono text-[#52525B]">
          <div className="flex justify-between py-1">
            <span>Original Price:</span>
            <span className="text-[#0A0A0A] line-through">₹{originalPrice.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between py-1 text-green-700">
            <span>Primary Discount ({discountPercent}%):</span>
            <span>-₹{primaryDiscountAmount.toLocaleString("en-IN")}</span>
          </div>
          {enableCoupon && (
            <div className="flex justify-between py-1 text-green-700">
              <span>Extra Coupon Discount ({additionalCouponPercent}%):</span>
              <span>-₹{couponDiscountAmount.toLocaleString("en-IN")}</span>
            </div>
          )}
          <div className="flex justify-between py-1 text-sm font-bold text-[#0A0A0A] pt-2 border-t border-[#E4E4E7]">
            <span>Final You Pay:</span>
            <span className="text-[#5C7A00]">₹{finalPayablePrice.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
