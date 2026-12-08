// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Hyphens or underscores?",
    "answer": "Hyphens. Google reads them as spaces between words."
  },
  {
    "question": "Keep words like 'and' or 'the'?",
    "answer": "Usually drop them to keep slugs short."
  },
  {
    "question": "Is my data saved?",
    "answer": "No. The tool runs in your browser and nothing you type is sent to our servers."
  }
];

export default function SlugGeneratorBody({ tool }: { tool?: React.ReactNode }) {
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
          {"Slug generator"}
        </span>
      </nav>
      <h1>
        {"URL slug "}
        <span className="hl">
          {"generator"}
        </span>
      </h1>
      <p className="lead">
        {"Turn a title into a short, clean, lowercase URL slug."}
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
          {"How to use the slug generator"}
        </h2>
        <div className="grid3">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Paste a title"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Remove extra words if you like"}
            </h3>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Copy the slug"}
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
            {"Slug generator questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related tools"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/tools/meta-title-generator">
              {"Meta title generator"}
            </Link>
            <Link className="chip" href="/tools/serp-preview">
              {"SERP preview"}
            </Link>
            <Link className="chip" href="/tools/utm-builder">
              {"UTM builder"}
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
            {"Beyond the slug generator"}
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
