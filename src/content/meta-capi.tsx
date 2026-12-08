// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Do I still need the Meta Pixel?",
    "answer": "Yes. Meta recommends both. The Pixel sees browsing actions, CAPI confirms the important ones from your server."
  },
  {
    "question": "Does it work on Shopify and WordPress?",
    "answer": "Yes. Both have CAPI options. Custom sites get a direct server setup."
  },
  {
    "question": "How do I know it's working?",
    "answer": "We send test events and show you the deduplication and match quality in Events Manager."
  },
  {
    "question": "Is customer data safe?",
    "answer": "Personal details like email and phone are hashed before they leave your server."
  }
];

export default function MetaCapiBody() {
  return (
    <>
    <section className="wrap split" style={{ paddingTop: "56px", paddingBottom: "88px" }}>
      <div className="stack g3">
        <nav aria-label="Breadcrumb" className="crumb mono">
          <Link href="/">
            {"Home"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <Link href="/services">
            {"Services"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"Meta Conversions API"}
          </span>
        </nav>
        <span className="tag mono">
          {"Server-side tracking"}
        </span>
        <h1>
          {"Meta Conversions API "}
          <span className="hl">
            {"setup"}
          </span>
        </h1>
        <p className="lead">
          {"Ad blockers, iPhone privacy settings and slow networks stop the Meta Pixel from seeing some sales. CAPI sends those sales from your server instead."}
        </p>
        <div className="row g2">
          <Link className="btn p" href="/contact">
            {"Request a CAPI audit"}
          </Link>
          <a className="btn" href="#how">
            {"See how it works"}
          </a>
        </div>
      </div>
      <div className="panel stack g2">
        <p className="mono lbl">
          {"Without CAPI · illustration"}
        </p>
        <div className="row g2">
          <span style={{ font: "700 20px var(--font-head)", width: "120px" }}>
            {"Real sales"}
          </span>
          <div className="bar" style={{ flex: "1", margin: "0" }}>
            <i style={{ width: "100%" }}></i>
          </div>
        </div>
        <div className="row g2">
          <span style={{ font: "700 20px var(--font-head)", width: "120px" }}>
            {"Meta sees"}
          </span>
          <div className="bar" style={{ flex: "1", margin: "0" }}>
            <i style={{ width: "70%" }}></i>
          </div>
        </div>
        <p className="mono lbl" style={{ marginTop: "16px" }}>
          {"With Pixel + CAPI"}
        </p>
        <div className="row g2">
          <span style={{ font: "700 20px var(--font-head)", width: "120px" }}>
            {"Meta sees"}
          </span>
          <div className="bar" style={{ flex: "1", margin: "0" }}>
            <i style={{ width: "97%" }}></i>
          </div>
        </div>
        <p style={{ fontSize: "14px", color: "#B0B0B0" }}>
          {"Bar lengths are illustrative, not client data."}
        </p>
      </div>
    </section>
    <section className="sec sand" id="how">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"In plain words"}
          </p>
          <h2>
            {"Two messengers, one sale"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"The Pixel is the door counter"}
            </h3>
            <p className="muted">
              {"Code in the visitor's browser notes page views, clicks and purchases. Blockers can switch it off."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"CAPI is the billing desk"}
            </h3>
            <p className="muted">
              {"Your server tells Meta about each real lead or order. Browsers can't block it."}
            </p>
          </div>
          <div className="card" style={{ background: "#D5FF40" }}>
            <h3>
              {"The event ID links them"}
            </h3>
            <p style={{ fontSize: "15px" }}>
              {"Both send the same ID. Meta sees a match and counts the sale once."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2">
        <div className="stack g3">
          <p className="mono muted">
            {"Why it matters"}
          </p>
          <h2>
            {"Better data, smarter ads"}
          </h2>
          <ul className="list">
            <li>
              {"Reported sales get closer to your real sales"}
            </li>
            <li>
              {"Higher Event Match Quality in Events Manager"}
            </li>
            <li>
              {"Meta's bidding learns from actual buyers"}
            </li>
            <li>
              {"No double counting when both channels report"}
            </li>
          </ul>
        </div>
        <div className="stack g3">
          <p className="mono muted">
            {"What we need from you"}
          </p>
          <h2>
            {"Three things to start"}
          </h2>
          <ul className="list">
            <li>
              {"Admin or developer access to Meta Business Manager"}
            </li>
            <li>
              {"Access to your website code or Tag Manager"}
            </li>
            <li>
              {"A system user token from Events Manager (we show you how)"}
            </li>
          </ul>
        </div>
      </div>
    </section>
    <section className="sec sm ink">
      <div className="wrap split">
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"Honest expectations"}
          </p>
          <h2>
            {"CAPI fixes data. It doesn't fix a weak offer."}
          </h2>
        </div>
        <p style={{ fontSize: "18px", color: "#C4C4C8" }}>
          {"It won't make a poor product sell or guarantee profit. It gives you numbers you can trust, so every next decision is a better one."}
        </p>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"Why let DizitalGrow set up CAPI"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Tested end to end"}
            </h3>
            <p className="muted">
              {"We place test orders and confirm each event arrives once, with a good match quality score."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Works with your stack"}
            </h3>
            <p className="muted">
              {"Shopify, WooCommerce, custom sites and CRMs, through a gateway or your own server."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Privacy handled"}
            </h3>
            <p className="muted">
              {"Customer details are hashed before sending, and your privacy policy is updated to match."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Clear handover"}
            </h3>
            <p className="muted">
              {"You get a list of every event, where it fires and how to check it."}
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
            {"Meta CAPI questions"}
          </h2>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/services/conversion-tracking">
          <h3>
            {"Conversion tracking"}
          </h3>
          <p className="muted">
            {"GA4 and Google Ads, set up the same careful way."}
          </p>
          <span className="more">
            {"Go →"}
          </span>
        </Link>
        <Link className="card" href="/services/meta-ads">
          <h3>
            {"Meta Ads"}
          </h3>
          <p className="muted">
            {"Campaigns that use this clean data."}
          </p>
          <span className="more">
            {"Go →"}
          </span>
        </Link>
        <Link className="card" href="/blog/meta-pixel-vs-conversions-api">
          <h3>
            {"Guide: Pixel vs CAPI"}
          </h3>
          <p className="muted">
            {"Check your own setup in six steps."}
          </p>
          <span className="more">
            {"Read →"}
          </span>
        </Link>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Find out what your Pixel is missing."}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"We inspect your Pixel, server events and GA4 tags, then show you the gaps."}
        </p>
        <div className="row g2" style={{ justifyContent: "center", marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Request a CAPI audit"}
          </Link>
          <a className="btn" href="https://wa.me/919187126193" target="_blank" rel="noopener noreferrer">
            {"Chat on WhatsApp"}
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
