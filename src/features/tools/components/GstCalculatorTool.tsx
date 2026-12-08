"use client";

import React, { useState } from "react";
import { calculateGst } from "../logic/gst";

export function GstCalculatorTool() {
  const [amount, setAmount] = useState(10000);
  const [calculationType, setCalculationType] = useState<"exclusive" | "inclusive">("exclusive");
  const [gstRate, setGstRate] = useState(18);
  const [isInterState, setIsInterState] = useState(false); // IGST vs CGST+SGST

  const {
    netAmount,
    totalGst,
    grossAmount,
    cgstAmount,
    sgstAmount,
    igstAmount,
  } = calculateGst(amount, calculationType, gstRate);

  return (
    <div className="space-y-6">
      {/* Configuration Controls */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="gst-amount" className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Amount (INR ₹)
          </label>
          <input
            id="gst-amount"
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none font-mono text-base font-bold"
          />
        </div>

        <div>
          <p className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Calculation Method
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCalculationType("exclusive")}
              className={`px-3 py-2 text-xs font-mono rounded-[2px] border text-center transition-colors cursor-pointer ${
                calculationType === "exclusive"
                  ? "bg-[#D5FF40] text-[#050505] font-bold border-[#5C7A00]"
                  : "bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#0A0A0A]"
              }`}
            >
              Add GST (Exclusive)
            </button>
            <button
              type="button"
              onClick={() => setCalculationType("inclusive")}
              className={`px-3 py-2 text-xs font-mono rounded-[2px] border text-center transition-colors cursor-pointer ${
                calculationType === "inclusive"
                  ? "bg-[#D5FF40] text-[#050505] font-bold border-[#5C7A00]"
                  : "bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#0A0A0A]"
              }`}
            >
              Remove GST (Inclusive)
            </button>
          </div>
        </div>
      </div>

      {/* Slabs */}
      <div>
        <p className="block text-xs font-mono uppercase tracking-wider text-[#52525B] font-bold mb-2">
          SELECT GST TAX SLAB (%)
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
          {[5, 12, 18, 28].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => setGstRate(rate)}
              className={`px-3 py-2 text-xs font-mono rounded-[2px] border transition-colors cursor-pointer ${
                gstRate === rate
                  ? "bg-[#D5FF40] text-[#050505] font-bold border-[#5C7A00]"
                  : "bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#0A0A0A]"
              }`}
            >
              {rate}% Slab
            </button>
          ))}
          <div className="relative">
            <input
              type="number"
              aria-label="Custom GST rate in percent"
              placeholder="Custom %"
              value={gstRate}
              onChange={(e) => setGstRate(Number(e.target.value))}
              className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-2 py-2 text-xs text-[#0A0A0A] text-center font-mono outline-none focus:border-[#0A0A0A]"
            />
          </div>
        </div>
      </div>

      {/* Intra-State vs Inter-State Toggle */}
      <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-[#E4E4E7]">
        <span className="text-[#52525B]">Transaction Type:</span>
        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="stateType"
              checked={!isInterState}
              onChange={() => setIsInterState(false)}
              className="accent-[#5C7A00]"
            />
            <span className={!isInterState ? "text-[#5C7A00] font-bold" : "text-[#52525B]"}>
              Intra-State (CGST + SGST)
            </span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="stateType"
              checked={isInterState}
              onChange={() => setIsInterState(true)}
              className="accent-[#5C7A00]"
            />
            <span className={isInterState ? "text-[#5C7A00] font-bold" : "text-[#52525B]"}>
              Inter-State (IGST)
            </span>
          </label>
        </div>
      </div>

      {/* Output Summary Card */}
      <div className="border border-[#E4E4E7] bg-white p-6 rounded-[2px] space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4 text-center sm:text-left">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B] block">
              FINAL TOTAL GROSS AMOUNT (INCLUDING TAX)
            </span>
            <p className="font-display text-4xl sm:text-5xl font-black text-[#5C7A00]">
              ₹{grossAmount.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="sm:text-right">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B] block">
              TOTAL GST TAX AMOUNT
            </span>
            <p className="font-display text-2xl font-bold text-[#0A0A0A]">
              ₹{totalGst.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Itemized Tax Breakdown */}
        <div className="space-y-2 text-xs font-mono text-[#52525B]">
          <div className="flex justify-between py-1 border-b border-[#E4E4E7]">
            <span>Net Pre-Tax Base Amount:</span>
            <span className="text-[#0A0A0A] font-bold">₹{netAmount.toLocaleString("en-IN")}</span>
          </div>

          {!isInterState ? (
            <>
              <div className="flex justify-between py-1 border-b border-[#E4E4E7]">
                <span>Central GST (CGST @ {(gstRate / 2).toFixed(1)}%):</span>
                <span className="text-[#0A0A0A]">₹{cgstAmount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E4E4E7]">
                <span>State GST (SGST @ {(gstRate / 2).toFixed(1)}%):</span>
                <span className="text-[#0A0A0A]">₹{sgstAmount.toLocaleString("en-IN")}</span>
              </div>
            </>
          ) : (
            <div className="flex justify-between py-1 border-b border-[#E4E4E7]">
              <span>Integrated GST (IGST @ {gstRate}%):</span>
              <span className="text-[#0A0A0A]">₹{igstAmount.toLocaleString("en-IN")}</span>
            </div>
          )}

          <div className="flex justify-between py-1 text-sm font-bold text-[#5C7A00] pt-2">
            <span>Gross Total Price:</span>
            <span>₹{grossAmount.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
