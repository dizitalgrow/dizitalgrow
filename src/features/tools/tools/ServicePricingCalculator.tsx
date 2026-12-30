"use client";

import { useState } from "react";
import { rupees } from "../logic/format";
import { calculateProjectPrice } from "../logic/pricing";
import { NumberField } from "../ui/fields";
import { Results } from "../ui/output";

export function ServicePricingCalculator() {
  const [hours, setHours] = useState(60);
  const [hourlyCost, setHourlyCost] = useState(800);
  const [directCosts, setDirectCosts] = useState(5000);
  const [overheadPercent, setOverheadPercent] = useState(15);
  const [marginPercent, setMarginPercent] = useState(25);
  const [bufferPercent, setBufferPercent] = useState(10);
  const quote = calculateProjectPrice({ hours, hourlyCost, directCosts, overheadPercent, marginPercent, bufferPercent });

  return (
    <div className="calc">
      <div className="calc-in">
        <NumberField label="Project hours" hint="Include calls, changes, testing and handover." max={1e5} value={hours} onChange={setHours} />
        <NumberField label="Cost per hour (₹)" hint="What the hour costs you, not what you charge." max={1e6} value={hourlyCost} onChange={setHourlyCost} />
        <NumberField label="Other direct costs (₹)" hint="Software, travel, anyone you pay to help." max={1e10} value={directCosts} onChange={setDirectCosts} />
        <NumberField label="Overhead (%)" hint="Rent, internet and tools, as a share of costs." max={500} value={overheadPercent} onChange={setOverheadPercent} />
        <NumberField label="Profit margin (%)" hint="The share of the price you keep as profit." max={99} value={marginPercent} onChange={setMarginPercent} />
        <NumberField label="Buffer for extra work (%)" max={500} value={bufferPercent} onChange={setBufferPercent} />
      </div>
      <Results
        label="Price to quote"
        value={quote ? rupees(quote.price) : "Use a margin below 100%"}
        rows={
          quote
            ? [
                ["Your time", rupees(quote.labour)],
                ["Other direct costs", rupees(quote.direct)],
                ["Overhead", rupees(quote.overhead)],
                ["Break-even cost", rupees(quote.cost)],
                ["Profit", rupees(quote.profit)],
                ["Buffer", rupees(quote.buffer)],
              ]
            : []
        }
        note="GST is extra if you are registered."
      />
    </div>
  );
}
