import type { ComparisonTableBlock } from "@/lib/sanity";

interface ComparisonTableProps {
  value: ComparisonTableBlock;
}

export function ComparisonTable({ value }: ComparisonTableProps) {
  if (!value || !value.headers || value.headers.length === 0) return null;
  const { caption, headers, highlightColumnIndex, rows = [] } = value;
  const hi = (index: number) => (index === highlightColumnIndex ? "hi" : undefined);

  return (
    <figure className="tbl">
      {caption && <figcaption className="mono muted">{caption}</figcaption>}
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index} scope="col" className={hi(index)}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={row._key || rowIndex}>
                {row.cells?.map((cell, cellIndex) => (
                  <td key={cellIndex} className={hi(cellIndex)}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
