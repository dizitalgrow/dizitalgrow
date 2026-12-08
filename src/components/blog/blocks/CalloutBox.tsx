import type { CalloutBlock } from "@/lib/sanity";

interface CalloutBoxProps {
  value: CalloutBlock;
}

const LABELS: Record<CalloutBlock["type"], { label: string; tone: "" | "sand" | "lime" }> = {
  note: { label: "Note", tone: "sand" },
  tip: { label: "Our suggestion", tone: "lime" },
  important: { label: "Important", tone: "" },
  warning: { label: "Warning", tone: "" },
  caution: { label: "Caution", tone: "" },
};

export function CalloutBox({ value }: CalloutBoxProps) {
  if (!value || !value.content) return null;
  const style = LABELS[value.type] || LABELS.note;
  const isAlert = value.type === "warning" || value.type === "caution" || value.type === "important";

  return (
    <aside
      className={`box${style.tone ? ` ${style.tone}` : ""}`}
      role={isAlert ? "note" : undefined}
      style={isAlert ? { borderLeft: "4px solid #0A0A0A" } : undefined}
    >
      <span className="mono">{value.title || style.label}</span>
      <p style={{ whiteSpace: "pre-line" }}>{value.content}</p>
    </aside>
  );
}
