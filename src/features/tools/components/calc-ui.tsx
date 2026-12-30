"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { NumberInput } from "./NumberInput";

/** ₹ with Indian grouping, no paise. */
export const rupees = (value: number) => `${value < 0 ? "−" : ""}₹${Math.abs(Math.round(value)).toLocaleString("en-IN")}`;

export function NumberField({ label, hint, value, onChange, max, step }: { label: string; hint?: string; value: number; onChange: (value: number) => void; max?: number; step?: number }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <NumberInput id={id} min={0} max={max} step={step ?? "any"} value={value} onValueChange={onChange} aria-describedby={hint ? `${id}-hint` : undefined} />
      {hint && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

/** Main answer on top, the rest as a list. */
export function Results({ label, value, rows, note }: { label: string; value: string; rows: [string, string][]; note?: ReactNode }) {
  return (
    <div className="calc-out">
      <div role="status">
        <p>{label}</p>
        <p className="res">{value}</p>
      </div>
      <dl>
        {rows.map(([term, detail]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      {note && <p>{note}</p>}
    </div>
  );
}

export function CopyButton({ text, label, disabled }: { text: string; label: string; disabled?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" className="btn p" onClick={copy} disabled={disabled}>
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select and copy the text" : label}</span>
    </button>
  );
}
