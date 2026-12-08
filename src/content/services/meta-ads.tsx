// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "What budget do I need for Meta Ads?",
    "answer": "You choose the budget. We suggest a starting amount based on your goal and cost per lead in your category."
  },
  {
    "question": "Is the ad budget part of your fee?",
    "answer": "No. You pay Meta directly. Our management fee is separate and written down."
  },
  {
    "question": "Do you make the ad creatives?",
    "answer": "Yes, we write the copy and design static and simple video creatives. You can also supply your own."
  },
  {
    "question": "How soon will I see leads?",
    "answer": "Usually within the first weeks, but the first month is for learning what works."
  }
];

export default function MetaAdsBody({ guides }: { guides?: React.ReactNode }) {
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
            {"Meta Ads"}
          </span>
        </nav>
        <span className="tag mono">
          {"Reach · Meta Ads"}
        </span>
        <h1>
          {"Facebook and Instagram ads that bring "}
          <span className="hl">
            {"leads"}
          </span>
        </h1>
        <p className="lead">
          {"We plan, run and improve Meta campaigns around one goal: real enquiries and sales, not likes."}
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
              {"instagram.com"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p className="mono muted" style={{ fontSize: "12px", margin: "0 0 8px" }}>
              {"Sponsored"}
            </p>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 8px" }}>
              {"Book your free trial class"}
            </p>
            <div className="ln" style={{ width: "90%" }}></div>
            <div className="ln" style={{ width: "70%" }}></div>
            <div style={{ border: "1px solid #E4E4E7", height: "120px", background: "#F7F7F7", margin: "12px 0" }}></div>
            <div className="row g2" style={{ justifyContent: "space-between" }}>
              <span className="ln" style={{ width: "40%", margin: "0" }}></span>
              <span className="ln lime" style={{ width: "110px", height: "32px", margin: "0" }}></span>
            </div>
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
            {"Where Facebook and Instagram budgets leak"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Boosting posts"}
            </h3>
            <p className="muted">
              {"Likes go up. Enquiries don't."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Ad fatigue"}
            </h3>
            <p className="muted">
              {"The same creative runs too long and cost per lead climbs."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Leads that don't exist"}
            </h3>
            <p className="muted">
              {"Meta reports sales your records never show."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Ads that blend in"}
            </h3>
            <p className="muted">
              {"Generic copy gets scrolled past."}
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
            {"What our Meta Ads management covers"}
          </h2>
        </div>
        <div className="grid4">
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"01"}
            </span>
            <h3>
              {"Leads sent to WhatsApp or your CRM"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"No copying from Ads Manager by hand."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"02"}
            </span>
            <h3>
              {"Creative testing"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"New hooks and visuals tried each cycle, losers paused."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"03"}
            </span>
            <h3>
              {"Conversions API included"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Server-side tracking so blocked sales still count."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"04"}
            </span>
            <h3>
              {"Weekly budget checks"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Money moves to what works, away from what doesn't."}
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
            {"Who Meta Ads suit best"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 01"}
            </p>
            <h3>
              {"Ecommerce stores"}
            </h3>
            <p className="muted">
              {"Brands that need profitable sales and catalogue retargeting."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 02"}
            </p>
            <h3>
              {"Local and professional services"}
            </h3>
            <p className="muted">
              {"Businesses that want daily consultation requests."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 03"}
            </p>
            <h3>
              {"Startups"}
            </h3>
            <p className="muted">
              {"Teams testing demand with focused audiences."}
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
            {"How we plan and run your campaigns"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Know the buyer"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Who buys, why, and what stops them."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Build the campaign"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Audiences, offers and three creative angles."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Track it properly"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Pixel plus Conversions API, tested before launch."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Improve weekly"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Pause losers, scale winners, report in plain words."}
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
          {"Why choose DizitalGrow for Meta Ads"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Tracking before spending"}
            </h3>
            <p className="muted">
              {"We fix the Pixel and Conversions API first, so Meta learns from real buyers."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"New creatives every month"}
            </h3>
            <p className="muted">
              {"Fresh ad ideas are tested regularly to avoid fatigue."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Budget checked weekly"}
            </h3>
            <p className="muted">
              {"We move money from weak ad sets to strong ones every week."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Plain reports"}
            </h3>
            <p className="muted">
              {"Cost per lead and sales in a short report, without vanity numbers."}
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
            {"Questions about Facebook and Instagram ads"}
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
          {"Make Meta Ads work harder with"}
        </h2>
        <div className="grid3">
          <Link className="card" href="/meta-capi">
            <h3>
              {"Meta Conversions API"}
            </h3>
            <p className="muted">
              {"Why our tracking is different."}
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
              {"Catch people already searching."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/landing-pages">
            <h3>
              {"Landing pages"}
            </h3>
            <p className="muted">
              {"Send ad clicks to a focused page."}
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
          {"Want ads that pay for themselves?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Share your offer and your budget. We'll show you how we'd run the first month."}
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
