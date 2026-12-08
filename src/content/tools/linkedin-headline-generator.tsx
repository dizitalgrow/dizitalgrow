// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Is it free?",
    "answer": "Yes. No sign-up, no limits and no ads."
  },
  {
    "question": "Is my data saved?",
    "answer": "No. The tool runs in your browser and nothing you type is sent to our servers."
  },
  {
    "question": "How long can a LinkedIn headline be?",
    "answer": "Up to 220 characters, but the first 60 or so matter most in search results."
  }
];

export default function LinkedinHeadlineGeneratorBody({ tool }: { tool?: React.ReactNode }) {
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
        <Link href="/tools/career-students">
          {"Career and students"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"LinkedIn headline generator"}
        </span>
      </nav>
      <h1>
        {"LinkedIn headline "}
        <span className="hl">
          {"generator"}
        </span>
      </h1>
      <p className="lead">
        {"Your headline is the first thing recruiters and clients see. Get short, keyword-rich options that say what you do."}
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
          {"How to use the linkedin headline generator"}
        </h2>
        <div className="grid3">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Add your role and skills"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Pick a tone"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Copy the headline you like"}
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
            {"LinkedIn headline generator questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related tools"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/tools/linkedin-about-builder">
              {"LinkedIn about builder"}
            </Link>
            <Link className="chip" href="/tools/resume-summary-builder">
              {"Resume summary builder"}
            </Link>
            <Link className="chip" href="/tools/portfolio-content-planner">
              {"Portfolio content planner"}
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
            {"Beyond the linkedIn headline generator"}
          </h2>
          <p style={{ color: "#C4C4C8", maxWidth: "560px" }}>
            {"This tool is free because it is a small part of what we do every day. When you need website development done properly, our team can take it on."}
          </p>
        </div>
        <Link className="btn p" href="/services/web-development" style={{ width: "fit-content" }}>
          {"See website development"}
        </Link>
      </div>
    </section>
    </>
  );
}
