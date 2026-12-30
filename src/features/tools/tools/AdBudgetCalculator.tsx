"use client";

import { useState } from "react";
import { calculateAdBudget } from "../logic/business";
import { rupees } from "../logic/format";
import { NumberField } from "../ui/fields";
import { Results } from "../ui/output";

export function AdBudgetCalculator() {
  const [customers, setCustomers] = useState(10);
  const [closeRate, setCloseRate] = useState(20);
  const [pageRate, setPageRate] = useState(5);
  const [cpc, setCpc] = useState(20);
  const plan = calculateAdBudget(customers, closeRate, pageRate, cpc);

  return (
    <div className="calc">
      <div className="calc-in">
        <NumberField label="New customers you want each month" max={1e6} value={customers} onChange={setCustomers} />
        <NumberField label="Leads who become customers (%)" hint="Out of 100 enquiries, how many buy?" max={100} value={closeRate} onChange={setCloseRate} />
        <NumberField label="Visitors who become leads (%)" hint="Out of 100 people on your page, how many enquire?" max={100} value={pageRate} onChange={setPageRate} />
        <NumberField label="Cost per click (₹)" max={1e5} value={cpc} onChange={setCpc} />
        <p className="hint muted">The starting numbers are examples. Replace them with your own.</p>
      </div>
      <Results
        label="Monthly ad budget"
        value={plan ? rupees(plan.budget) : "Add both rates"}
        rows={
          plan
            ? [
                ["Per day", rupees(plan.daily)],
                ["Leads needed", plan.leads.toLocaleString("en-IN")],
                ["Clicks needed", plan.clicks.toLocaleString("en-IN")],
                ["Cost per lead", rupees(plan.costPerLead)],
                ["Cost per customer", rupees(plan.costPerCustomer)],
              ]
            : []
        }
        note="Ad spend only. Taxes and management fees are extra."
      />
    </div>
  );
}
