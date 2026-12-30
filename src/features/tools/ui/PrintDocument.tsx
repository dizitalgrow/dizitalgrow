"use client";

/** Prints only the document (see the print rules in tools.css) and suggests its number as the file name. */
function printDocument(fileName: string) {
  const pageTitle = document.title;
  if (fileName.trim()) document.title = fileName.trim();
  window.print();
  document.title = pageTitle;
}

interface PartyProps {
  label: string;
  name: string;
  lines: string[];
}

function Party({ label, name, lines }: PartyProps) {
  return (
    <div>
      <p className="doc-l">{label}</p>
      <p className="doc-n">{name}</p>
      {lines
        .filter((line) => line.trim())
        .map((line) => (
          <p key={line}>{line}</p>
        ))}
    </div>
  );
}

interface PrintDocumentProps {
  heading: string;
  number: string;
  facts: [string, string][];
  from: Omit<PartyProps, "label">;
  to: PartyProps;
  subject?: string;
  columns: string[];
  rows: string[][];
  /** The last one is the amount to pay. */
  totals: [string, string][];
  notes: { label: string; text: string };
}

/** The paper view shared by the invoice and the quotation. */
export function PrintDocument({ heading, number, facts, from, to, subject, columns, rows, totals, notes }: PrintDocumentProps) {
  return (
    <div className="stack g2">
      <div className="out-head">
        <h2 className="doc-t">Preview</h2>
        <button type="button" className="btn p" onClick={() => printDocument(number)}>
          Print or save as PDF
        </button>
      </div>
      <p className="hint">For a PDF, choose &quot;Save as PDF&quot; in the print window. Nothing is stored, so save it before you close this page.</p>
      <div className="print-doc">
        <div className="doc-top">
          <p className="doc-h">{heading}</p>
          <dl>
            {facts
              .filter(([, value]) => value)
              .map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </div>
        <div className="doc-parties">
          <Party label="From" {...from} />
          <Party {...to} />
        </div>
        {subject && <p className="doc-n">{subject}</p>}
        <div className="doc-scroll">
          <table>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th scope="col" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  {row.map((cell, column) => (
                    <td key={columns[column]}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dl className="doc-total">
          {totals.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {notes.text.trim() && (
          <div>
            <p className="doc-l">{notes.label}</p>
            <p className="doc-notes">{notes.text}</p>
          </div>
        )}
      </div>
    </div>
  );
}
