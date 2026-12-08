// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "What is GA4?",
    "answer": "Google Analytics 4, the free tool that shows what visitors do on your site."
  },
  {
    "question": "What is Google Tag Manager?",
    "answer": "A tool that holds all your tracking codes in one place, so changes don't need a developer."
  },
  {
    "question": "Can you track WhatsApp clicks?",
    "answer": "Yes, as a conversion event in GA4, Google Ads and Meta."
  },
  {
    "question": "Do you work with Shopify or WordPress sites?",
    "answer": "Yes. Tracking works on most platforms, not only sites we build."
  }
];

export default function ConversionTrackingBody({ guides }: { guides?: React.ReactNode }) {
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
            {"Conversion tracking and analytics"}
          </span>
        </nav>
        <span className="tag mono">
          {"Measure · Conversion tracking and analytics"}
        </span>
        <h1>
          {"Know which ad brought each "}
          <span className="hl">
            {"customer"}
          </span>
        </h1>
        <p className="lead">
          {"GA4, Google Tag Manager and ad platform tracking set up so every call, form, WhatsApp click and sale is counted once."}
        </p>
        <div className="row g2" style={{ marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <a className="btn" href="https://wa.me/919187126193" target="_blank" rel="noopener noreferrer">
            {"Chat on WhatsApp"}
          </a>
        </div>
      </div>
      <div aria-hidden="true">
        <div className="mock">
          <div className="bar3">
            <i></i>
            <i></i>
            <i></i>
            <span>
              {"analytics.google.com"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0 0 14px" }}>
              {"Leads by source"}
            </p>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Google Ads"}
            </p>
            <div className="bar">
              <i style={{ width: "78%" }}></i>
            </div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Meta Ads"}
            </p>
            <div className="bar">
              <i style={{ width: "61%" }}></i>
            </div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Organic search"}
            </p>
            <div className="bar">
              <i style={{ width: "44%" }}></i>
            </div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"WhatsApp"}
            </p>
            <div className="bar">
              <i style={{ width: "36%" }}></i>
            </div>
            <p className="mono muted" style={{ fontSize: "12px", marginTop: "12px" }}>
              {"Sample layout · not client data"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"What goes wrong"}
          </p>
          <h2>
            {"Signs your tracking is broken"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Leads that never arrive"}
            </h3>
            <p className="muted">
              {"Ad platforms claim results your records don't show."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Broken tags"}
            </h3>
            <p className="muted">
              {"A site update quietly stops conversions recording."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Double counting"}
            </h3>
            <p className="muted">
              {"The same sale counted twice makes ROI look better than it is."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"No idea what works"}
            </h3>
            <p className="muted">
              {"You can't see which channel or keyword found your best customers."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"What you get"}
          </p>
          <h2>
            {"What a tracking setup includes"}
          </h2>
        </div>
        <div className="grid4">
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"01"}
            </span>
            <h3>
              {"Ad spend tied to real revenue"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"See cost per lead and cost per sale you can trust."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"02"}
            </span>
            <h3>
              {"One clean naming system"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"The same event names across GA4, Google and Meta."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"03"}
            </span>
            <h3>
              {"WhatsApp and calls counted"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Not just forms. Every way people reach you."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"04"}
            </span>
            <h3>
              {"Better ad optimisation"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Clean data teaches Google and Meta who your buyers are."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"Who it's for"}
          </p>
          <h2>
            {"Who needs proper tracking"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 01"}
            </p>
            <h3>
              {"Anyone running paid ads"}
            </h3>
            <p className="muted">
              {"If you spend on ads, you need to know your return."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 02"}
            </p>
            <h3>
              {"Ecommerce stores"}
            </h3>
            <p className="muted">
              {"Purchases and order values tracked across channels."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 03"}
            </p>
            <h3>
              {"Lead generation businesses"}
            </h3>
            <p className="muted">
              {"Forms, calls, bookings and WhatsApp in one view."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"How we do it"}
          </p>
          <h2>
            {"How we set up and test tracking"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Audit what exists"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"We test every tag and event you have now."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Write a tracking plan"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Which actions matter and what each is called."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Install and connect"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"GTM, GA4, Google Ads, Meta Pixel and CAPI."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Verify and hand over"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Test events, check dashboards, train your team."}
            </p>
          </div>
        </div>
        <Link className="btn" href="/process" style={{ width: "fit-content" }}>
          {"See the full process →"}
        </Link>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why choose DizitalGrow for conversion tracking and analytics"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Every source counted"}
            </h3>
            <p className="muted">
              {"Calls, forms, WhatsApp clicks and sales all report to GA4 and your ad accounts."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Counted once"}
            </h3>
            <p className="muted">
              {"Deduplication stops one sale from showing up twice."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Tested before handover"}
            </h3>
            <p className="muted">
              {"We trigger every event and check it arrives before we sign off."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Documented for you"}
            </h3>
            <p className="muted">
              {"You get a simple list of every event and where it fires."}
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
            {"Questions about conversion tracking"}
          </h2>
          <p className="muted">
            {"Short answers. Ask us on WhatsApp for the long ones."}
          </p>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec sm sand">
      <div className="wrap stack g4">
        <h2>
          {"Use your tracking data with"}
        </h2>
        <div className="grid3">
          <Link className="card" href="/meta-capi">
            <h3>
              {"Meta Conversions API"}
            </h3>
            <p className="muted">
              {"Add server-side tracking for Meta."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/services/google-ads">
            <h3>
              {"Google Ads"}
            </h3>
            <p className="muted">
              {"Feed clean data into your campaigns."}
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
              {"Run ads on top of solid tracking."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Not sure your numbers are right?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Ask for a tracking audit. We'll show what is counted, what is missed and what is doubled."}
        </p>
        <div className="row g2" style={{ justifyContent: "center", marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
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
