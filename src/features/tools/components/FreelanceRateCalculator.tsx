"use client";

import React, { useState } from "react";
import { NumberInput } from "./NumberInput";

export function FreelanceRateCalculator() {
  const [targetAnnualIncome, setTargetAnnualIncome] = useState(1200000); // 12 Lakhs INR
  const [annualExpenses, setAnnualExpenses] = useState(180000); // Software, equipment, office
  const [taxPercent, setTaxPercent] = useState(15); // Estimated tax %
  const [weeksOff, setWeeksOff] = useState(4); // Vacation + sick leave
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(25); // Realistic billable hours

  // Calculations
  // Keep every input in a range the formula can handle (tax of 100% or more
  // would divide by zero or turn the result negative).
  const safeIncome = Math.max(0, targetAnnualIncome);
  const safeExpenses = Math.max(0, annualExpenses);
  const safeTax = Math.min(80, Math.max(0, taxPercent));
  const workingWeeks = Math.max(1, 52 - Math.max(0, weeksOff));
  const totalBillableHoursPerYear = workingWeeks * Math.max(0, billableHoursPerWeek);

  // Total gross revenue needed before tax:
  // Net income = Gross * (1 - tax) - Expenses  =>  Gross = (Net + Expenses) / (1 - tax)
  const requiredGrossRevenue =
    (safeIncome + safeExpenses) / (1 - safeTax / 100);

  const hourlyRate =
    totalBillableHoursPerYear > 0
      ? Math.round(requiredGrossRevenue / totalBillableHoursPerYear)
      : 0;

  const dayRate = hourlyRate * 8;
  const monthlyRetainer = Math.round(requiredGrossRevenue / 12);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Target Take-Home Annual Income (₹)
          </label>
          <NumberInput
            min={0}
            value={targetAnnualIncome}
            onValueChange={setTargetAnnualIncome}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
          />
          <span className="text-[10px] text-[#71717A] font-mono mt-0.5 block">
            Net income after taxes and costs
          </span>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Annual Business Expenses (₹)
          </label>
          <NumberInput
            min={0}
            value={annualExpenses}
            onValueChange={setAnnualExpenses}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
          />
          <span className="text-[10px] text-[#71717A] font-mono mt-0.5 block">
            Software, hardware, internet & coworking
          </span>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Estimated Tax Rate (%)
          </label>
          <NumberInput
            min={0}
            value={taxPercent}
            onValueChange={setTaxPercent}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
          />
          <span className="text-[10px] text-[#71717A] font-mono mt-0.5 block">
            e.g. 10% to 25% effective rate
          </span>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Weeks Off / Holidays (Weeks)
          </label>
          <NumberInput
            min={0}
            value={weeksOff}
            onValueChange={setWeeksOff}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
          />
          <span className="text-[10px] text-[#71717A] font-mono mt-0.5 block">
            Vacation, festivals & sick days
          </span>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#0A0A0A] font-bold mb-1">
            Billable Hours / Week (Hours)
          </label>
          <NumberInput
            min={0}
            value={billableHoursPerWeek}
            onValueChange={setBillableHoursPerWeek}
            className="w-full bg-white border border-[#E4E4E7] rounded-[2px] px-3.5 py-2.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] outline-none"
          />
          <span className="text-[10px] text-[#71717A] font-mono mt-0.5 block">
            Realistic billable work (typically 20–30h)
          </span>
        </div>
      </div>

      {/* Results Matrix */}
      <div className="pt-4 border-t border-[#E4E4E7] space-y-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#5C7A00] font-bold">
            REQUIRED PRICING TIERS (SUGGESTED MINIMUMS)
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="border border-[#E4E4E7] bg-white p-5 rounded-[2px] text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B]">
              HOURLY RATE
            </span>
            <p className="font-display text-3xl font-extrabold text-[#5C7A00]">
              ₹{hourlyRate.toLocaleString("en-IN")}
            </p>
            <span className="text-[11px] text-[#71717A] font-mono block">
              per billable hour
            </span>
          </div>

          <div className="border border-[#E4E4E7] bg-white p-5 rounded-[2px] text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B]">
              DAY RATE (8 HOURS)
            </span>
            <p className="font-display text-3xl font-extrabold text-[#0A0A0A]">
              ₹{dayRate.toLocaleString("en-IN")}
            </p>
            <span className="text-[11px] text-[#71717A] font-mono block">
              per dedicated work day
            </span>
          </div>

          <div className="border border-[#E4E4E7] bg-white p-5 rounded-[2px] text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#52525B]">
              MONTHLY RETAINER
            </span>
            <p className="font-display text-3xl font-extrabold text-[#0A0A0A]">
              ₹{monthlyRetainer.toLocaleString("en-IN")}
            </p>
            <span className="text-[11px] text-[#71717A] font-mono block">
              target gross monthly billing
            </span>
          </div>
        </div>

        {/* Calculation breakdown */}
        <div className="border border-[#E4E4E7] bg-white p-4 rounded-[2px] text-xs font-mono text-[#52525B] space-y-1.5">
          <div className="flex justify-between">
            <span>Working Weeks / Year:</span>
            <span className="text-[#0A0A0A] font-bold">{workingWeeks} weeks</span>
          </div>
          <div className="flex justify-between">
            <span>Total Billable Hours / Year:</span>
            <span className="text-[#0A0A0A] font-bold">{totalBillableHoursPerYear} hours</span>
          </div>
          <div className="flex justify-between">
            <span>Required Total Gross Revenue:</span>
            <span className="text-[#5C7A00] font-bold">
              ₹{Math.round(requiredGrossRevenue).toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

