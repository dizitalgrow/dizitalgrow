"use client";

import { useId } from "react";
import { NumberInput } from "./NumberInput";

/** No sum here needs more than a lakh crore, and longer numbers break the layout. */
const LARGEST = 1e12;

interface NumberFieldProps {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function NumberField({ label, hint, value, onChange, min = 0, max = LARGEST }: NumberFieldProps) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <NumberInput id={id} min={min} max={max} step="any" value={value} onValueChange={onChange} aria-describedby={hint ? `${id}-hint` : undefined} />
      {hint && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  /** Replaces the hint and marks the field as wrong. */
  error?: string | null;
  placeholder?: string;
  type?: "text" | "url" | "email" | "tel" | "date";
  /** Shows a taller box for longer text. */
  rows?: number;
}

export function TextField({ label, value, onChange, hint, error, placeholder, type = "text", rows }: TextFieldProps) {
  const id = useId();
  const note = error || hint;
  const shared = {
    id,
    value,
    placeholder,
    "aria-invalid": Boolean(error),
    "aria-describedby": note ? `${id}-note` : undefined,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {rows ? (
        <textarea {...shared} rows={rows} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...shared} type={type} autoComplete="off" onChange={(event) => onChange(event.target.value)} />
      )}
      {note && (
        <p className={error ? "err" : "hint"} id={`${id}-note`}>
          {note}
        </p>
      )}
    </div>
  );
}

interface ChoiceProps<Value> {
  label: string;
  value: Value;
  options: readonly (readonly [Value, string])[];
  onChange: (value: Value) => void;
}

/** A row of buttons where one is on. */
export function Choice<Value extends string | number>({ label, value, options, onChange }: ChoiceProps<Value>) {
  const id = useId();
  return (
    <div className="field">
      <p className="label" id={id}>
        {label}
      </p>
      <div className="row g1" role="group" aria-labelledby={id}>
        {options.map(([option, name]) => (
          <button type="button" className="btn sm" key={option} aria-pressed={option === value} onClick={() => onChange(option)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CheckField({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
