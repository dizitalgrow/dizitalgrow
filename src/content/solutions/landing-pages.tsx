// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Why not send ads to the homepage?",
    "answer": "A homepage offers many choices. A landing page offers one, so more people take it."
  },
  {
    "question": "How many landing pages do I need?",
    "answer": "Usually one per offer or main keyword group."
  },
  {
    "question": "Can you A/B test versions?",
    "answer": "Yes. We can split traffic between two headlines or layouts."
  }
];

export default function LandingPagesBody() {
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
          <Link href="/solutions">
            {"Solutions"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"Landing pages"}
          </span>
        </nav>
        <span className="tag mono">
          {"Solution 06 · Ad campaigns"}
        </span>
        <h1>
          {"Landing pages built for your "}
          <span className="hl">
            {"ads"}
          </span>
        </h1>
        <p className="lead">
          {"One page, one message, one action. Made to match your Google or Meta ad so more clicks turn into leads."}
        </p>
        <div className="row g2">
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
              {"offer.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Get your free quote"}
            </p>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Name"}
            </p>
            <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Phone"}
            </p>
            <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"What do you need?"}
            </p>
            <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
            <div className="ln lime" style={{ height: "40px", marginTop: "16px" }}></div>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"Who landing pages are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Google and Meta advertisers"}
            </h3>
            <p className="muted">
              {"A page that matches each keyword or ad."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Launches and offers"}
            </h3>
            <p className="muted">
              {"New products, webinars or seasonal promotions."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Lead generation"}
            </h3>
            <p className="muted">
              {"Pre-qualified enquiries from motivated people."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"Why it pays off"}
          </p>
          <h2>
            {"What landing pages give you"}
          </h2>
          <ul className="list">
            <li>
              {"Higher Quality Score, lower cost per click"}
            </li>
            <li>
              {"Headline matches the ad, so people stay"}
            </li>
            <li>
              {"No menu to wander off through"}
            </li>
            <li>
              {"Loads in under a second on mobile data"}
            </li>
          </ul>
        </div>
        <div className="stack g3">
          <p className="mono muted">
            {"Recommended pages"}
          </p>
          <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"01"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"The landing page"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Hook, problem, solution, proof, FAQ and a sticky form."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"02"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Thank-you page"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"What happens next, and the conversion trigger."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g5">
        <h2>
          {"Included in every landing page"}
        </h2>
        <div className="grid4">
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Light"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"No extra scripts slowing it down."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Tracked"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Enhanced Conversions and Meta CAPI events."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"UTMs kept"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Campaign and keyword saved with each lead."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Instant leads"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Sent to WhatsApp or your CRM right away."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"How we build your landing page"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Match the ad"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Headline and offer aligned to your best ad."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Write and design"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Persuasive copy, zero distractions."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Build"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Next.js page with bot-proof form."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Test tracking"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Pixels, redirects and lead alerts checked."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why build your landing page with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Matches the ad"}
            </h3>
            <p className="muted">
              {"Headline and offer mirror the ad, so visitors know they are in the right place."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Loads in under two seconds"}
            </h3>
            <p className="muted">
              {"No heavy themes or sliders, just what the visitor needs."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Leads go straight to you"}
            </h3>
            <p className="muted">
              {"Each form reaches WhatsApp or your CRM, tagged with its campaign."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"FAQ"}
          </p>
          <h2>
            {"Landing pages questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Services inside this solution"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/google-ads">
              {"Google Ads"}
            </Link>
            <Link className="chip" href="/services/meta-ads">
              {"Meta Ads"}
            </Link>
            <Link className="chip" href="/services/conversion-tracking">
              {"Conversion tracking"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Stop paying for clicks that bounce."}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Share your ad and your offer. We'll design the page that matches it."}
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
