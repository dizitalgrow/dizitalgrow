import type { StatisticCalloutBlock } from "@/lib/sanity";

interface StatCalloutProps {
  value: StatisticCalloutBlock;
}

export function StatisticCallout({ value }: StatCalloutProps) {
  if (!value || !value.value) return null;

  return (
    <aside className="box sand stat-box">
      <b>{value.value}</b>
      <span style={{ flex: "1 1 240px" }}>
        <span style={{ color: "#0A0A0A", fontWeight: 600 }}>{value.label}</span>
        {value.source && (
          <>
            <br />
            <span className="mono muted">Source: {value.source}</span>
          </>
        )}
      </span>
    </aside>
  );
}
