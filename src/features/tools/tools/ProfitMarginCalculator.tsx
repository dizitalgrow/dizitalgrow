"use client";

import { useState } from "react";
import { calculateMargin, priceForMargin } from "../logic/business";
import { rupees } from "../logic/format";
import { NumberField } from "../ui/fields";
import { Results } from "../ui/output";

const percent = (value: number | null) => (value === null ? "Add a price" : `${value.toFixed(1)}%`);

export function ProfitMarginCalculator() {
  const [mode, setMode] = useState<"margin" | "price">("margin");
  const [cost, setCost] = useState(600);
  const [price, setPrice] = useState(1000);
  const [target, setTarget] = useState(40);

  const wanted = priceForMargin(cost, target);
  const result = calculateMargin(cost, mode === "margin" ? price : (wanted ?? 0));

  return (
    <div className="calc">
      <div className="calc-in">
        <div className="row g1" role="group" aria-label="What do you want to find?">
          <button type="button" className="btn" aria-pressed={mode === "margin"} onClick={() => setMode("margin")}>
            Find my margin
          </button>
          <button type="button" className="btn" aria-pressed={mode === "price"} onClick={() => setMode("price")}>
            Find a price
          </button>
        </div>
        <NumberField label="Cost (₹)" hint="Include packing, delivery and payment fees." value={cost} onChange={setCost} />
        {mode === "margin" ? (
          <NumberField key="price" label="Selling price (₹)" value={price} onChange={setPrice} />
        ) : (
          <NumberField key="target" label="Margin you want (%)" max={99} value={target} onChange={setTarget} />
        )}
      </div>
      {mode === "margin" ? (
        <Results
          label="Profit margin"
          value={percent(result.margin)}
          rows={[
            [result.profit < 0 ? "Loss on each sale" : "Profit on each sale", rupees(result.profit)],
            ["Markup on cost", result.markup === null ? "Add a cost" : `${result.markup.toFixed(1)}%`],
          ]}
        />
      ) : (
        <Results
          label="Selling price"
          value={wanted === null ? "Use a margin below 100%" : `₹${wanted.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`}
          rows={
            wanted === null
              ? []
              : [
                  ["Profit on each sale", rupees(result.profit)],
                  ["Markup on cost", result.markup === null ? "Add a cost" : `${result.markup.toFixed(1)}%`],
                ]
          }
        />
      )}
    </div>
  );
}
