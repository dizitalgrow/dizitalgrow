// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "What is the difference between GST inclusive and exclusive?",
    "answer": "Exclusive means tax is added on top of the price. Inclusive means the price already has tax inside it."
  },
  {
    "question": "When do I use CGST and SGST, and when IGST?",
    "answer": "CGST and SGST apply to sales within your state, split half and half. IGST applies to sales to another state."
  },
  {
    "question": "Which GST rate applies to digital agency services?",
    "answer": "Most IT and digital services fall under 18%. Confirm with your accountant for your exact case."
  },
  {
    "question": "Is my data saved?",
    "answer": "No. The calculation runs in your browser and nothing is sent anywhere."
  }
];

export default function GstCalculatorBody({ tool }: { tool?: React.ReactNode }) {
  return (
    <>
    <section className="wrap stack g3" style={{ paddingTop: "56px", paddingBottom: "48px" }}>
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <Link href="/tools">
          {"Free tools"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <Link href="/tools/everyday-calculators">
          {"Everyday calculators"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"GST calculator"}
        </span>
      </nav>
      <h1>
        {"GST "}
        <span className="hl">
          {"calculator"}
        </span>
      </h1>
      <p className="lead">
        {"Add GST to a price or take it out of a total. See the CGST and SGST split instantly."}
      </p>
    </section>
    {tool}
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"How to use the GST calculator"}
          </h2>
          <ol className="stack g2" style={{ paddingLeft: "20px", margin: "0" }}>
            <li>
              {"Type the amount."}
            </li>
            <li>
              {"Choose Add GST if the price is before tax, or Remove GST if tax is already inside."}
            </li>
            <li>
              {"Pick the rate."}
            </li>
            <li>
              {"Read the split and total on the right."}
            </li>
          </ol>
        </div>
        <div className="stack g3">
          <h2>
            {"The formula"}
          </h2>
          <div className="card" style={{ font: "500 15px var(--font-body)" }}>
            <p>
              {"Add: GST = amount × rate ÷ 100"}
            </p>
            <p>
              {"Remove: GST = amount − (amount × 100 ÷ (100 + rate))"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"FAQ"}
          </p>
          <h2>
            {"GST calculator questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related tools"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/tools/invoice-generator">
              {"Invoice generator"}
            </Link>
            <Link className="chip" href="/tools/discount-calculator">
              {"Discount calculator"}
            </Link>
            <Link className="chip" href="/tools/quotation-generator">
              {"Quotation generator"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec sm sand">
      <div className="wrap split">
        <div className="stack g2">
          <h2>
            {"Selling products with GST?"}
          </h2>
          <p className="muted">
            {"We build ecommerce sites with GST-ready invoices and checkout."}
          </p>
        </div>
        <Link className="btn p" href="/solutions/ecommerce-websites" style={{ width: "fit-content" }}>
          {"See ecommerce websites"}
        </Link>
      </div>
    </section>
    </>
  );
}
