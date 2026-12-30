"use client";

import { useState } from "react";
import { calculateRoas } from "../logic/business";
import { rupees } from "../logic/format";
import { NumberField } from "../ui/fields";
import { Results } from "../ui/output";

export function RoasCalculator() {
  const [spend, setSpend] = useState(10000);
  const [revenue, setRevenue] = useState(45000);
  const [margin, setMargin] = useState(30);
  const { roas, breakEven, profit } = calculateRoas(spend, revenue, margin);

  return (
    <div className="calc">
      <div className="calc-in">
        <NumberField label="Ad spend (₹)" value={spend} onChange={setSpend} />
        <NumberField label="Sales from those ads (₹)" value={revenue} onChange={setRevenue} />
        <NumberField label="Gross margin (%)" hint="What is left from each sale after product, packing and delivery costs." max={100} value={margin} onChange={setMargin} />
      </div>
      <Results
        label="Your ROAS"
        value={roas === null ? "Add ad spend" : `${roas.toFixed(2)}x`}
        rows={[
          ["ROAS needed to break even", breakEven === null ? "Add your margin" : `${breakEven.toFixed(2)}x`],
          [profit < 0 ? "Loss after ad spend" : "Profit after ad spend", rupees(profit)],
        ]}
        note={
          roas === null || breakEven === null
            ? undefined
            : Math.abs(profit) < 0.5
              ? "You are breaking even: the ads pay for themselves and nothing more."
              : profit > 0
                ? "Your ads bring in more than they cost, before rent, salaries and tax."
                : "These sales don't cover the ads. Raise the margin, improve the page or lower the cost per sale."
        }
      />
    </div>
  );
}
