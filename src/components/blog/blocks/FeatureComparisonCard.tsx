import Link from "next/link";
import type { FeatureComparisonCardBlock } from "@/lib/sanity";

interface FeatureCardProps {
  value: FeatureComparisonCardBlock;
}

export function FeatureComparisonCard({ value }: FeatureCardProps) {
  if (!value || !value.name) return null;
  const isExternal = value.ctaUrl?.startsWith("http");

  return (
    <div className="box stack g2">
      <div className="row g2" style={{ justifyContent: "space-between" }}>
        <h3 style={{ margin: 0 }}>{value.name}</h3>
        <span className="row g1">
          {value.badge && <span className="chip l">{value.badge}</span>}
          {value.rating && <span className="chip">{value.rating}</span>}
        </span>
      </div>
      {value.bestFor && (
        <p className="muted" style={{ margin: 0 }}>
          <strong>Best for:</strong> {value.bestFor}
        </p>
      )}
      {(value.pros?.length || value.cons?.length) && (
        <div className="pc2" style={{ margin: "8px 0" }}>
          {value.pros && value.pros.length > 0 && (
            <div>
              <span className="mono">Strengths</span>
              <ul className="list" style={{ marginTop: 8 }}>
                {value.pros.map((pro, index) => (
                  <li key={index}>{pro}</li>
                ))}
              </ul>
            </div>
          )}
          {value.cons && value.cons.length > 0 && (
            <div>
              <span className="mono">Limits</span>
              <ul className="list" style={{ marginTop: 8 }}>
                {value.cons.map((con, index) => (
                  <li key={index}>{con}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      {value.verdict && (
        <p style={{ margin: 0 }}>
          <strong>Verdict:</strong> {value.verdict}
        </p>
      )}
      {value.ctaUrl &&
        (isExternal ? (
          <a className="btn sm" href={value.ctaUrl} target="_blank" rel="noopener noreferrer" style={{ width: "fit-content" }}>
            {value.ctaLabel || "Learn more"}
          </a>
        ) : (
          <Link className="btn sm" href={value.ctaUrl} style={{ width: "fit-content" }}>
            {value.ctaLabel || "Learn more"}
          </Link>
        ))}
    </div>
  );
}
