"use client";

import { useState } from "react";
import { dateInput, readableDate, rupeesExact } from "../logic/format";
import { NumberField, TextField } from "../ui/fields";
import { PrintDocument } from "../ui/PrintDocument";
import { useLines } from "../ui/useLines";

const LINE = { work: "", time: "", cost: 0 };
const PARTY = { name: "", contact: "" };

export function QuotationGenerator() {
  const [number, setNumber] = useState("QUO-001");
  const [date, setDate] = useState(() => dateInput());
  const [validUntil, setValidUntil] = useState(() => dateInput(30));
  const [from, setFrom] = useState(PARTY);
  const [to, setTo] = useState(PARTY);
  const [project, setProject] = useState("Business website");
  const { lines, addLine, changeLine, removeLine } = useLines({ work: "Design of 5 pages, 2 rounds of changes", time: "1 week", cost: 25000 }, LINE);
  const [terms, setTerms] = useState("50% to start, 50% before launch.\nGST is extra if it applies.");
  const total = lines.reduce((sum, line) => sum + line.cost, 0);

  return (
    <div className="calc calc-doc">
      <div className="calc-in">
        <div className="pair">
          <TextField label="Quote number" value={number} onChange={setNumber} />
          <TextField label="Quote date" type="date" value={date} onChange={setDate} />
          <TextField label="Valid until" type="date" value={validUntil} onChange={setValidUntil} error={validUntil && date && validUntil < date ? "This is before the quote date." : null} />
        </div>
        {([["Your business", from, setFrom], ["Your client", to, setTo]] as const).map(([legend, party, setParty]) => (
          <fieldset className="part" key={legend}>
            <legend>{legend}</legend>
            <TextField label="Name" value={party.name} onChange={(name) => setParty({ ...party, name })} />
            <TextField label="Email, phone or city" value={party.contact} onChange={(contact) => setParty({ ...party, contact })} />
          </fieldset>
        ))}
        <TextField label="Project name" value={project} onChange={setProject} />
        {lines.map((line, index) => (
          <fieldset className="part" key={line.id}>
            <legend>Phase {index + 1}</legend>
            <TextField label="What you will deliver" value={line.work} onChange={(work) => changeLine(line.id, { work })} />
            <TextField label="Time needed" value={line.time} onChange={(time) => changeLine(line.id, { time })} placeholder="2 weeks" />
            <NumberField label="Price (₹)" max={1e10} value={line.cost} onChange={(cost) => changeLine(line.id, { cost })} />
            {lines.length > 1 && (
              <button type="button" className="btn sm" onClick={() => removeLine(line.id)}>
                Remove phase {index + 1}
              </button>
            )}
          </fieldset>
        ))}
        <button type="button" className="btn" onClick={addLine}>
          Add a phase
        </button>
        <TextField label="Payment stages and terms" rows={4} value={terms} onChange={setTerms} />
      </div>
      <PrintDocument
        heading="Quotation"
        number={number}
        facts={[["Number", number], ["Date", readableDate(date)], ["Valid until", readableDate(validUntil)]]}
        from={{ name: from.name || "Your business name", lines: [from.contact] }}
        to={{ label: "Prepared for", name: to.name || "Client name", lines: [to.contact] }}
        subject={project}
        columns={["Work", "Time", "Price"]}
        rows={lines.map((line) => [line.work || "Phase", line.time, rupeesExact(line.cost)])}
        totals={[["Total", rupeesExact(total)]]}
        notes={{ label: "Payment stages and terms", text: terms }}
      />
    </div>
  );
}
