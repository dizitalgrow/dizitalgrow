"use client";

import { useState } from "react";
import { dateInput, formatNumber, readableDate, rupeesExact } from "../logic/format";
import { calculateInvoice } from "../logic/pricing";
import { Choice, NumberField, TextField } from "../ui/fields";
import { PrintDocument } from "../ui/PrintDocument";
import { useLines } from "../ui/useLines";

const LINE = { description: "", code: "", quantity: 1, rate: 0 };
const PARTY = { name: "", address: "", contact: "", gstin: "" };
const PLACES = [["same", "Same state"], ["other", "Another state"]] as const;

const partyLines = ({ address, contact, gstin }: typeof PARTY) => [address, contact, gstin && `GSTIN ${gstin.toUpperCase()}`];

export function InvoiceGenerator() {
  const [number, setNumber] = useState("INV-001");
  const [date, setDate] = useState(() => dateInput());
  const [due, setDue] = useState(() => dateInput(15));
  const [from, setFrom] = useState(PARTY);
  const [to, setTo] = useState(PARTY);
  const { lines, addLine, changeLine, removeLine } = useLines({ ...LINE, description: "Website design", rate: 25000 }, LINE);
  const [discount, setDiscount] = useState(0);
  const [gstRate, setGstRate] = useState(18);
  const [place, setPlace] = useState<(typeof PLACES)[number][0]>("same");
  const [notes, setNotes] = useState("Pay by bank transfer or UPI.");

  const sum = calculateInvoice(lines, discount, gstRate);
  const hasCodes = lines.some((line) => line.code.trim());

  const totals: [string, string][] = [["Subtotal", rupeesExact(sum.subtotal)]];
  if (sum.discount > 0) totals.push(["Discount", rupeesExact(-sum.discount)]);
  if (gstRate > 0 && place === "same") {
    const half = formatNumber(gstRate / 2);
    totals.push([`CGST (${half}%)`, rupeesExact(sum.cgst)], [`SGST (${half}%)`, rupeesExact(sum.sgst)]);
  }
  if (gstRate > 0 && place === "other") totals.push([`IGST (${formatNumber(gstRate)}%)`, rupeesExact(sum.tax)]);
  totals.push(["Total due", rupeesExact(sum.total)]);

  return (
    <div className="calc calc-doc">
      <div className="calc-in">
        <div className="pair">
          <TextField label="Invoice number" value={number} onChange={setNumber} />
          <TextField label="Invoice date" type="date" value={date} onChange={setDate} />
          <TextField label="Payment due" type="date" value={due} onChange={setDue} error={due && date && due < date ? "This is before the invoice date." : null} />
        </div>
        {([["Your business", from, setFrom], ["Your client", to, setTo]] as const).map(([legend, party, setParty]) => (
          <fieldset className="part" key={legend}>
            <legend>{legend}</legend>
            <TextField label="Name" value={party.name} onChange={(name) => setParty({ ...party, name })} />
            <TextField label="Address" value={party.address} onChange={(address) => setParty({ ...party, address })} />
            <TextField label="Email or phone" value={party.contact} onChange={(contact) => setParty({ ...party, contact })} />
            <TextField label="GSTIN (if registered)" value={party.gstin} onChange={(gstin) => setParty({ ...party, gstin })} />
          </fieldset>
        ))}
        {lines.map((line, index) => (
          <fieldset className="part" key={line.id}>
            <legend>Item {index + 1}</legend>
            <TextField label="Description" value={line.description} onChange={(description) => changeLine(line.id, { description })} />
            <TextField label="HSN or SAC code (optional)" value={line.code} onChange={(code) => changeLine(line.id, { code })} />
            <NumberField label="Quantity" max={1e5} value={line.quantity} onChange={(quantity) => changeLine(line.id, { quantity })} />
            <NumberField label="Rate (₹)" max={1e9} value={line.rate} onChange={(rate) => changeLine(line.id, { rate })} />
            {lines.length > 1 && (
              <button type="button" className="btn sm" onClick={() => removeLine(line.id)}>
                Remove item {index + 1}
              </button>
            )}
          </fieldset>
        ))}
        <button type="button" className="btn" onClick={addLine}>
          Add an item
        </button>
        <div className="pair">
          <NumberField label="Discount (₹)" value={discount} onChange={setDiscount} />
          <NumberField label="GST rate (%)" hint="Use 0 if you are not registered." max={100} value={gstRate} onChange={setGstRate} />
        </div>
        <Choice label="Your client is in" value={place} options={PLACES} onChange={setPlace} />
        <TextField label="Payment details and notes" rows={3} value={notes} onChange={setNotes} placeholder="Bank account, UPI ID, late fee" />
      </div>
      <PrintDocument
        heading={gstRate > 0 ? "Tax invoice" : "Invoice"}
        number={number}
        facts={[["Number", number], ["Date", readableDate(date)], ["Due", readableDate(due)]]}
        from={{ name: from.name || "Your business name", lines: partyLines(from) }}
        to={{ label: "Bill to", name: to.name || "Client name", lines: partyLines(to) }}
        columns={["Item", ...(hasCodes ? ["HSN/SAC"] : []), "Qty", "Rate", "Amount"]}
        rows={lines.map((line) => [
          line.description || "Item",
          ...(hasCodes ? [line.code] : []),
          formatNumber(line.quantity),
          rupeesExact(line.rate),
          rupeesExact(line.quantity * line.rate),
        ])}
        totals={totals}
        notes={{ label: "Payment details and notes", text: notes }}
      />
    </div>
  );
}
