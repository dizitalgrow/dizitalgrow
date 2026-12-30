"use client";

import { useState } from "react";
import { formatNumber, rupeesExact } from "../logic/format";
import { calculateGst } from "../logic/gst";
import { Choice, NumberField } from "../ui/fields";
import { Results } from "../ui/output";

const SLABS = [5, 18, 40].map((rate) => [rate, `${rate}%`] as const);
const MODES = [["exclusive", "Add GST"], ["inclusive", "Remove GST"]] as const;
const PLACES = [["same", "Same state"], ["other", "Another state"]] as const;

export function GstCalculator() {
  const [amount, setAmount] = useState(10000);
  const [mode, setMode] = useState<(typeof MODES)[number][0]>("exclusive");
  const [rate, setRate] = useState(18);
  const [place, setPlace] = useState<(typeof PLACES)[number][0]>("same");
  const gst = calculateGst(amount, mode, rate);
  const before = rupeesExact(gst.netAmount);
  const total = rupeesExact(gst.grossAmount);
  const split: [string, string][] =
    place === "same"
      ? [
          [`CGST (${formatNumber(rate / 2)}%)`, rupeesExact(gst.cgstAmount)],
          [`SGST (${formatNumber(rate / 2)}%)`, rupeesExact(gst.sgstAmount)],
        ]
      : [[`IGST (${formatNumber(rate)}%)`, rupeesExact(gst.igstAmount)]];

  return (
    <div className="calc">
      <div className="calc-in">
        <Choice label="What do you want to do?" value={mode} options={MODES} onChange={setMode} />
        <NumberField label={mode === "exclusive" ? "Amount before GST (₹)" : "Amount with GST (₹)"} value={amount} onChange={setAmount} />
        <Choice label="GST rate" value={rate} options={SLABS} onChange={setRate} />
        <NumberField label="Or another rate (%)" max={100} value={rate} onChange={setRate} />
        <Choice label="Sale is to" value={place} options={PLACES} onChange={setPlace} />
      </div>
      <Results
        label={mode === "exclusive" ? "Total with GST" : "Amount before GST"}
        value={mode === "exclusive" ? total : before}
        rows={[mode === "exclusive" ? ["Amount before GST", before] : ["Total with GST", total], ["GST amount", rupeesExact(gst.totalGst)], ...split]}
      />
    </div>
  );
}
