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
    "question": "Do these QR codes expire?",
    "answer": "No. They are static and work as long as the link does."
  }
];

export default function QrCodeGeneratorBody({ tool }: { tool?: React.ReactNode }) {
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
        <Link href="/tools/developer-utilities">
          {"Developer utilities"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"QR code generator"}
        </span>
      </nav>
      <h1>
        {"Free QR code "}
        <span className="hl">
          {"generator"}
        </span>
      </h1>
      <p className="lead">
        {"Make high-contrast QR codes for links, WhatsApp, menus or Wi-Fi. Download as SVG or PNG."}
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
          {"How to use the qr code generator"}
        </h2>
        <div className="grid3">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Choose the type"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Enter the content"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Download SVG or PNG"}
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
            {"QR code generator questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related tools"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/tools/json-formatter">
              {"JSON formatter"}
            </Link>
            <Link className="chip" href="/tools/css-gradient-generator">
              {"CSS gradient generator"}
            </Link>
            <Link className="chip" href="/tools/box-shadow-generator">
              {"Box shadow generator"}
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
            {"Beyond the QR code generator"}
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
