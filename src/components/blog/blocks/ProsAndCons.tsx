import type { ProsAndConsBlock } from "@/lib/sanity";

interface ProsAndConsProps {
  value: ProsAndConsBlock;
}

export function ProsAndCons({ value }: ProsAndConsProps) {
  if (!value || (!value.pros?.length && !value.cons?.length)) return null;

  return (
    <figure className="tbl">
      {value.title && <figcaption className="mono muted">{value.title}</figcaption>}
      <div className="pc2" style={{ margin: 0 }}>
        {value.pros?.length > 0 && (
          <div style={{ background: "#F7FFE0" }}>
            <span className="mono">Pros</span>
            <ul className="list" style={{ marginTop: 8 }}>
              {value.pros.map((pro, index) => (
                <li key={index}>{pro}</li>
              ))}
            </ul>
          </div>
        )}
        {value.cons?.length > 0 && (
          <div style={{ background: "#F7F7F7" }}>
            <span className="mono">Cons</span>
            <ul className="list" style={{ marginTop: 8 }}>
              {value.cons.map((con, index) => (
                <li key={index}>{con}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </figure>
  );
}
