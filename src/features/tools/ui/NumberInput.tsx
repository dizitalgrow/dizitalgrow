"use client";

import { useState, type InputHTMLAttributes } from "react";

type NumberInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange" | "min" | "max"> & {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
};

/**
 * A number field that can be cleared. A plain controlled number input snaps
 * an empty field back to "0", so typing afterwards gives "05". This keeps
 * what the person typed and reports 0 to the calculator while it is empty.
 * A value outside min and max snaps to the nearest one.
 */
export function NumberInput({ value, onValueChange, min = -Infinity, max = Infinity, ...props }: NumberInputProps) {
  const [draft, setDraft] = useState(String(value));
  const draftValue = Number(draft);

  // The value changed from outside (a reset, a preset or a limit): show the new value.
  if (draftValue !== value && !Number.isNaN(draftValue)) {
    setDraft(String(value));
  }

  return (
    <input
      inputMode="decimal"
      {...props}
      type="number"
      min={Number.isFinite(min) ? min : undefined}
      max={Number.isFinite(max) ? max : undefined}
      value={draft}
      onChange={(event) => {
        const next = event.target.value;
        const parsed = Number(next);
        setDraft(next);
        if (Number.isFinite(parsed)) onValueChange(next.trim() === "" ? 0 : Math.min(max, Math.max(min, parsed)));
      }}
    />
  );
}
