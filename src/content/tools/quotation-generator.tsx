// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Quote, estimate or invoice?",
    "answer": "A quote is a fixed offer. An estimate is a rough guess. An invoice asks for payment."
  },
  {
    "question": "How long should a quote be valid?",
    "answer": "15 to 30 days is common."
  },
  {
    "question": "Is my data saved?",
    "answer": "No. The tool runs in your browser and nothing you type is sent to our servers."
  }
];

export default function QuotationGeneratorBody({ tool }: { tool?: React.ReactNode }) {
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
        <Link href="/tools/business-freelancers">
          {"Business and freelancers"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Quotation generator"}
        </span>
      </nav>
      <h1>
        {"Free quotation "}
        <span className="hl">
          {"generator"}
        </span>
      </h1>
      <p className="lead">
        {"Send a professional quote with phases, deliverables, validity and payment milestones."}
      </p>
      <div className="row g1">
        <span className="chip l">
          {"Free"}
        </span>
        <span className="chip">
          {"No sign-up"}
        </span>
        <span className="chip">
          {"Runs in your browser"}
        </span>
      </div>
    </section>
    {tool}
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"How to use the quotation generator"}
        </h2>
        <div className="grid3">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"List phases and items"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Set validity and payment terms"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Download as PDF"}
            </h3>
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
            {"Quotation generator questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related tools"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/tools/freelance-rate-calculator">
              {"Freelance rate calculator"}
            </Link>
            <Link className="chip" href="/tools/service-pricing-calculator">
              {"Service pricing calculator"}
            </Link>
            <Link className="chip" href="/tools/invoice-generator">
              {"Invoice generator"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec sm ink">
      <div className="wrap split">
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"Made by DizitalGrow"}
          </p>
          <h2>
            {"Beyond the quotation generator"}
          </h2>
          <p style={{ color: "#C4C4C8", maxWidth: "560px" }}>
            {"This tool is free because it is a small part of what we do every day. When you need business websites done properly, our team can take it on."}
          </p>
        </div>
        <Link className="btn p" href="/solutions/business-websites" style={{ width: "fit-content" }}>
          {"See business websites"}
        </Link>
      </div>
    </section>
    </>
  );
}
