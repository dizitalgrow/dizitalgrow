// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Search ads or Meta ads: which first?",
    "answer": "If people already search for what you sell, start with Google search ads. If they don't, Meta helps create demand."
  },
  {
    "question": "Can you track phone calls from ads?",
    "answer": "Yes. We set up call tracking and click-to-call conversions in Google Ads and GA4."
  },
  {
    "question": "Do you need access to my Google Ads account?",
    "answer": "Yes, as a manager. The account stays yours."
  },
  {
    "question": "How often do you change the campaigns?",
    "answer": "We check search terms and bids every week."
  }
];

export default function GoogleAdsBody({ guides }: { guides?: React.ReactNode }) {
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
            {"Google Ads"}
          </span>
        </nav>
        <span className="tag mono">
          {"Reach · Google Ads"}
        </span>
        <h1>
          {"Show up when people search for "}
          <span className="hl">
            {"you"}
          </span>
        </h1>
        <p className="lead">
          {"Search, Display and Shopping campaigns that put you in front of people who are already looking to buy."}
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
              {"google.com/search"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p className="mono muted" style={{ fontSize: "12px", margin: "0 0 8px" }}>
              {"Sponsored"}
            </p>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 8px" }}>
              {"Plumber near you · Open now"}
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
            {"Common reasons Google Ads waste money"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Broad keywords waste money"}
            </h3>
            <p className="muted">
              {"You pay for searches that were never going to buy."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Clicks land on the homepage"}
            </h3>
            <p className="muted">
              {"Visitors hunt for what they searched, then leave."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"No negative keywords"}
            </h3>
            <p className="muted">
              {"People looking for free advice or jobs click your ads."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Calls aren't tracked"}
            </h3>
            <p className="muted">
              {"You can't tell which keyword made the phone ring."}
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
            {"What our Google Ads work includes"}
          </h2>
        </div>
        <div className="grid4">
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"01"}
            </span>
            <h3>
              {"Top-of-page visibility"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"For the searches that matter to your business."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"02"}
            </span>
            <h3>
              {"Less wasted spend"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Negative keyword lists cleaned every week."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"03"}
            </span>
            <h3>
              {"Better Quality Scores"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Relevant ads and pages lower your cost per click over time."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"04"}
            </span>
            <h3>
              {"Calls and forms tied to keywords"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"You see what each keyword brought in."}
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
            {"Businesses that do well on Google Ads"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 01"}
            </p>
            <h3>
              {"Local service providers"}
            </h3>
            <p className="muted">
              {"Lawyers, clinics, repair and contractors who need calls now."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 02"}
            </p>
            <h3>
              {"B2B and industrial firms"}
            </h3>
            <p className="muted">
              {"Buyers searching for specific machines or services."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 03"}
            </p>
            <h3>
              {"Ecommerce stores"}
            </h3>
            <p className="muted">
              {"Retailers selling through Google Shopping."}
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
            {"How we set up and improve campaigns"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Find buying searches"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Keywords with clear intent, not just volume."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Write ads and pages"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Each ad group sends people to a page that matches."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Set up call and form tracking"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Before a single rupee is spent."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Prune and raise"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Cut waste, raise bids on what converts."}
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
          {"Why choose DizitalGrow for Google Ads"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Buyer keywords only"}
            </h3>
            <p className="muted">
              {"We target searches that show intent to buy and block the rest."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"A page for every ad group"}
            </h3>
            <p className="muted">
              {"Clicks land on a page that matches the search, not your homepage."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Calls and forms tracked"}
            </h3>
            <p className="muted">
              {"Each lead is tied to the keyword that brought it."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Your account, your data"}
            </h3>
            <p className="muted">
              {"The Google Ads account stays in your name."}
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
            {"Questions about Google Ads"}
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
          {"Get more from search with"}
        </h2>
        <div className="grid3">
          <Link className="card" href="/services/seo-visibility">
            <h3>
              {"SEO and visibility"}
            </h3>
            <p className="muted">
              {"Rank for the same searches for free."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/services/conversion-tracking">
            <h3>
              {"Conversion tracking"}
            </h3>
            <p className="muted">
              {"Track calls, forms and WhatsApp."}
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
              {"Reach people before they search."}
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
          {"Ready to be the first result?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Tell us what people type when they need you. We'll check what those clicks cost."}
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
