// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Do keywords in the description help ranking?",
    "answer": "Not directly, but they can raise clicks because Google bolds them."
  },
  {
    "question": "Why does Google show a different title?",
    "answer": "Google sometimes rewrites titles it thinks don't match the page."
  },
  {
    "question": "Is my data saved?",
    "answer": "No. The tool runs in your browser and nothing you type is sent to our servers."
  }
];

export default function SerpPreviewBody({ tool }: { tool?: React.ReactNode }) {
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
        <Link href="/tools/marketing-seo">
          {"Marketing and SEO"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"SERP preview"}
        </span>
      </nav>
      <h1>
        {"Google search result "}
        <span className="hl">
          {"preview"}
        </span>
      </h1>
      <p className="lead">
        {"See how your page looks on Google desktop and mobile before you publish."}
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
          {"How to use the serp preview"}
        </h2>
        <div className="grid3">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Paste title, description and URL"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Switch desktop and mobile"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Fix anything that's cut off"}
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
            {"SERP preview questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related tools"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/tools/meta-title-generator">
              {"Meta title generator"}
            </Link>
            <Link className="chip" href="/tools/utm-builder">
              {"UTM builder"}
            </Link>
            <Link className="chip" href="/tools/slug-generator">
              {"Slug generator"}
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
            {"Beyond the SERP preview"}
          </h2>
          <p style={{ color: "#C4C4C8", maxWidth: "560px" }}>
            {"This tool is free because it is a small part of what we do every day. When you need seo done properly, our team can take it on."}
          </p>
        </div>
        <Link className="btn p" href="/services/seo-visibility" style={{ width: "fit-content" }}>
          {"See seo"}
        </Link>
      </div>
    </section>
    </>
  );
}
