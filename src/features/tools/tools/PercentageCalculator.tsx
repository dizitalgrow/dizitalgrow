"use client";

import { useState } from "react";
import { calculatePercentageChange, calculatePercentageOf, calculateWhatPercentIs } from "../logic/percentage";
import { Choice, NumberField } from "../ui/fields";
import { Results } from "../ui/output";

const OPTIONS = [["of", "X% of a number"], ["what", "X is what % of Y"], ["change", "Increase or decrease"]] as const;
type Mode = (typeof OPTIONS)[number][0];

const MODES = {
  of: { labels: ["Percentage (%)", "Number"], solve: calculatePercentageOf },
  what: { labels: ["Part", "Total"], solve: calculateWhatPercentIs },
  change: { labels: ["Old value", "New value"], solve: calculatePercentageChange },
};
const START: Record<Mode, [number, number]> = { of: [18, 5000], what: [450, 3000], change: [2500, 3500] };
const LOWEST = -1e12;

export function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");
  const [values, setValues] = useState(START);
  const { labels, solve } = MODES[mode];
  const [first, second] = values[mode];
  const { answer, summary, formula } = solve(first, second);

  return (
    <div className="calc">
      <div className="calc-in">
        <Choice label="What do you want to find?" value={mode} options={OPTIONS} onChange={setMode} />
        <NumberField key={`${mode}-1`} label={labels[0]} min={LOWEST} value={first} onChange={(value) => setValues({ ...values, [mode]: [value, second] })} />
        <NumberField key={`${mode}-2`} label={labels[1]} min={LOWEST} value={second} onChange={(value) => setValues({ ...values, [mode]: [first, value] })} />
      </div>
      <Results label="Answer" value={answer ?? "No answer"} rows={[]} note={`${summary} How it is worked out: ${formula}`} />
    </div>
  );
}
