"use client";

import { useState } from "react";
import { calculateEmi } from "../logic/business";
import { rupees } from "../logic/format";
import { NumberField } from "../ui/fields";
import { Results } from "../ui/output";

export function EmiCalculator() {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(9);
  const [term, setTerm] = useState(5);
  const [unit, setUnit] = useState<"years" | "months">("years");
  const months = Math.round(unit === "years" ? term * 12 : term);
  const { emi, total, interest } = calculateEmi(amount, rate, months);

  const changeUnit = (next: "years" | "months") => {
    if (next === unit) return;
    setTerm(next === "months" ? Math.round(term * 12) : Number((term / 12).toFixed(2)));
    setUnit(next);
  };

  return (
    <div className="calc">
      <div className="calc-in">
        <NumberField label="Loan amount (₹)" value={amount} onChange={setAmount} />
        <NumberField label="Interest rate per year (%)" max={100} value={rate} onChange={setRate} />
        <NumberField label={`Loan term (${unit})`} max={unit === "years" ? 50 : 600} value={term} onChange={setTerm} />
        <div className="row g1" role="group" aria-label="Term in">
          <button type="button" className="btn" aria-pressed={unit === "years"} onClick={() => changeUnit("years")}>
            Years
          </button>
          <button type="button" className="btn" aria-pressed={unit === "months"} onClick={() => changeUnit("months")}>
            Months
          </button>
        </div>
      </div>
      <Results
        label="Monthly EMI"
        value={rupees(emi)}
        rows={[
          ["Loan amount", rupees(amount)],
          ["Total interest", rupees(interest)],
          ["Total repayment", rupees(total)],
          ["Number of payments", String(months)],
        ]}
        note="Reducing balance. Processing fees, insurance and taxes are not included."
      />
    </div>
  );
}
