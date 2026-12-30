import { formatNumber } from "./format.ts";

/** answer is null when the sum has no answer (dividing by zero). */
interface PercentageResult {
  answer: string | null;
  summary: string;
  formula: string;
}

export function calculatePercentageOf(percent: number, base: number): PercentageResult {
  const answer = formatNumber((percent / 100) * base);
  return { answer, summary: `${formatNumber(percent)}% of ${formatNumber(base)} is ${answer}`, formula: `${percent} ÷ 100 × ${base}` };
}

export function calculateWhatPercentIs(part: number, whole: number): PercentageResult {
  if (whole === 0) return { answer: null, summary: "The total can't be 0.", formula: "part ÷ total × 100" };
  const answer = `${formatNumber((part / whole) * 100)}%`;
  return { answer, summary: `${formatNumber(part)} is ${answer} of ${formatNumber(whole)}`, formula: `${part} ÷ ${whole} × 100` };
}

export function calculatePercentageChange(from: number, to: number): PercentageResult {
  if (from === 0) return { answer: null, summary: "A change from 0 has no percentage.", formula: "(new − old) ÷ old × 100" };
  const change = ((to - from) / Math.abs(from)) * 100;
  const size = `${formatNumber(Math.abs(change))}%`;
  const direction = change > 0 ? "increase" : "decrease";
  return {
    answer: `${change > 0 ? "+" : change < 0 ? "−" : ""}${size}`,
    summary: change === 0 ? "No change." : `From ${formatNumber(from)} to ${formatNumber(to)} is a ${size} ${direction}.`,
    formula: `(${to} − ${from}) ÷ ${Math.abs(from)} × 100`,
  };
}
