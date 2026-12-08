"use client";

import { useState, type InputHTMLAttributes } from "react";

type NumberInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> & {
  value: number;
  onValueChange: (value: number) => void;
};

/**
 * A number field that can be cleared. A plain controlled number input snaps
 * an empty field back to "0", so typing afterwards gives "05". This keeps
 * what the person typed and reports 0 to the calculator while it is empty.
 * With `min`, a lower value is reported as the minimum.
 */
export function NumberInput({ value, onValueChange, inputMode, min, ...props }: NumberInputProps) {
  const floor = min === undefined ? undefined : Number(min);
  const [draft, setDraft] = useState(String(value));
  const draftValue = draft.trim() === "" ? 0 : Number(draft);

  // The value changed from outside (a reset or preset): show the new value.
  if (draftValue !== value && !Number.isNaN(draftValue)) {
    setDraft(String(value));
  }

  return (
    <input
      {...props}
      type="number"
      min={min}
      inputMode={inputMode ?? "decimal"}
      value={draft}
      onChange={(event) => {
        const next = event.target.value;
        setDraft(next);
        const parsed = next.trim() === "" ? 0 : Number(next);
        if (!Number.isFinite(parsed)) return;
        // A value below the minimum (a negative price, say) snaps back to it.
        onValueChange(floor !== undefined && parsed < floor ? floor : parsed);
      }}
    />
  );
}
