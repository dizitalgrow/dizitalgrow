// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Why is a freelance rate higher than a salary rate?",
    "answer": "You pay your own tools, tax and unpaid admin time, and you don't bill every hour."
  },
  {
    "question": "How many hours are really billable?",
    "answer": "Often 20 to 30 a week once admin and sales are counted."
  },
  {
    "question": "Is my data saved?",
    "answer": "No. The tool runs in your browser and nothing you type is sent to our servers."
  }
];

export default function FreelanceRateCalculatorBody({ tool }: { tool?: React.ReactNode }) {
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
          {"Freelance rate calculator"}
        </span>
      </nav>
      <h1>
        {"Freelance rate "}
        <span className="hl">
          {"calculator"}
        </span>
      </h1>
      <p className="lead">
        {"Most freelancers undercharge. Add your target income, real billable hours, costs and tax to find a fair rate."}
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
          {"How to use the freelance rate calculator"}
        </h2>
        <div className="grid3">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Enter your income goal"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Be honest about billable hours"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Read hourly, daily and monthly rates"}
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
            {"Freelance rate calculator questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related tools"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/tools/service-pricing-calculator">
              {"Service pricing calculator"}
            </Link>
            <Link className="chip" href="/tools/invoice-generator">
              {"Invoice generator"}
            </Link>
            <Link className="chip" href="/tools/quotation-generator">
              {"Quotation generator"}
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
            {"Beyond the freelance rate calculator"}
          </h2>
          <p style={{ color: "#C4C4C8", maxWidth: "560px" }}>
            {"This tool is free because it is a small part of what we do every day. When you need conversion tracking done properly, our team can take it on."}
          </p>
        </div>
        <Link className="btn p" href="/services/conversion-tracking" style={{ width: "fit-content" }}>
          {"See conversion tracking"}
        </Link>
      </div>
    </section>
    </>
  );
}
