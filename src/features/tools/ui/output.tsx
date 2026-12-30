"use client";

import { useEffect, useState, type ReactNode } from "react";
import { formatNumber } from "../logic/format";
import { countCharacters } from "../logic/writing";

/** Main answer on top, the rest as a list. */
export function Results({ label, value, rows, note }: { label: string; value: string; rows: [string, string][]; note?: ReactNode }) {
  return (
    <div className="calc-out">
      <div role="status">
        <p>{label}</p>
        <p className="res">{value}</p>
      </div>
      {rows.length > 0 && (
        <dl>
          {rows.map(([term, detail]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      )}
      {note && <p>{note}</p>}
    </div>
  );
}

/** Says "Copied" only when the browser confirms it. */
export function CopyButton({ text, label, describes }: { text: string; label: string; describes?: string }) {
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
    <button type="button" className="btn p" onClick={copy} disabled={!text}>
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select and copy the text" : label}</span>
      {describes && <span className="sr-only">: {describes}</span>}
    </button>
  );
}

interface TextOutputProps {
  label: string;
  text: string;
  copyLabel: string;
  /** Shown while there is no text. */
  empty: string;
  /** Character limit of the app the text goes to. */
  limit?: number;
  note?: ReactNode;
  children?: ReactNode;
}

/** Finished text to copy. */
export function TextOutput({ label, text, copyLabel, empty, limit, note, children }: TextOutputProps) {
  const count = countCharacters(text);
  return (
    <div className="calc-out ink">
      <div className="out-head">
        <p>{label}</p>
        {limit !== undefined && (
          <p className={count > limit ? "over" : undefined}>
            {formatNumber(count)} of {formatNumber(limit)} characters
          </p>
        )}
      </div>
      <pre className="out-text">{text || empty}</pre>
      {note && <p>{note}</p>}
      <div className="row g1">
        <CopyButton text={text} label={copyLabel} />
        {children}
      </div>
    </div>
  );
}

/** Several versions to choose from, each with its own copy button. */
export function TextOptions({ label, options, empty }: { label: string; options: { text: string; note: string; isOver?: boolean }[]; empty: string }) {
  return (
    <div className="calc-out ink">
      <p>{label}</p>
      {options.length === 0 && <p className="out-text">{empty}</p>}
      <ul className="out-list">
        {options.map(({ text, note, isOver }) => (
          <li key={text}>
            <p className="out-text">{text}</p>
            <div className="out-head">
              <p className={isOver ? "over" : undefined}>{note}</p>
              <CopyButton text={text} label="Copy" describes={text} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
