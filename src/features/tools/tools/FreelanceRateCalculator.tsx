"use client";

import { useState } from "react";
import { formatNumber, rupees } from "../logic/format";
import { calculateFreelanceRate } from "../logic/pricing";
import { NumberField } from "../ui/fields";
import { Results } from "../ui/output";

export function FreelanceRateCalculator() {
  const [takeHome, setTakeHome] = useState(1200000);
  const [expenses, setExpenses] = useState(180000);
  const [taxPercent, setTaxPercent] = useState(15);
  const [weeksOff, setWeeksOff] = useState(4);
  const [billableHours, setBillableHours] = useState(25);
  const rate = calculateFreelanceRate({ takeHome, expenses, taxPercent, weeksOff, billableHours });

  return (
    <div className="calc">
      <div className="calc-in">
        <NumberField label="Income you want to keep each year (₹)" hint="After tax and business costs." value={takeHome} onChange={setTakeHome} />
        <NumberField label="Business costs each year (₹)" hint="Software, equipment, internet, coworking." value={expenses} onChange={setExpenses} />
        <NumberField label="Tax rate (%)" hint="Your average rate, not the top slab. Ask your accountant if unsure." max={80} value={taxPercent} onChange={setTaxPercent} />
        <NumberField label="Weeks off each year" hint="Holidays, festivals and sick days." max={51} value={weeksOff} onChange={setWeeksOff} />
        <NumberField label="Hours you can bill each week" hint="Leave out calls, quotes and admin." max={100} value={billableHours} onChange={setBillableHours} />
      </div>
      <Results
        label="Lowest hourly rate"
        value={rate.hourly === null ? "Add your billable hours" : rupees(rate.hourly)}
        rows={[
          ["Day rate (8 hours)", rate.daily === null ? "Add hours" : rupees(rate.daily)],
          ["Billing needed each month", rupees(rate.monthly)],
          ["Billing needed each year", rupees(rate.billing)],
          ["Working weeks", formatNumber(rate.weeks)],
          ["Billable hours each year", formatNumber(rate.hours)],
        ]}
      />
    </div>
  );
}
