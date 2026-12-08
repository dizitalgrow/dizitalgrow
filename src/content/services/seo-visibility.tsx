// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How long does SEO take?",
    "answer": "Usually months, not weeks. Technical fixes help quickly; rankings for competitive terms take longer."
  },
  {
    "question": "Do you guarantee first position?",
    "answer": "No. Nobody controls Google. We guarantee honest work and clear reporting."
  },
  {
    "question": "What is local SEO?",
    "answer": "Showing up in Google Maps and city searches, mostly through your Business Profile, reviews and local pages."
  },
  {
    "question": "Will you write the content?",
    "answer": "Yes. We plan and write it, and you check it for accuracy."
  }
];

export default function SeoVisibilityBody({ guides }: { guides?: React.ReactNode }) {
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
            {"SEO and visibility"}
          </span>
        </nav>
        <span className="tag mono">
          {"Reach · SEO and visibility"}
        </span>
        <h1>
          {"Get found on Google without paying per "}
          <span className="hl">
            {"click"}
          </span>
        </h1>
        <p className="lead">
          {"Technical fixes, clear page structure and useful content, so search engines and AI answers understand and recommend you."}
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
            <p style={{ font: "700 26px/1.1 var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Your page as a Google result"}
            </p>
            <div className="ln" style={{ width: "80%" }}></div>
            <div className="ln" style={{ width: "60%" }}></div>
            <div className="row g2" style={{ margin: "16px 0" }}>
              <span className="ln lime" style={{ width: "140px", height: "36px", margin: "0" }}></span>
              <span className="ln" style={{ width: "110px", height: "36px", margin: "0", border: "1px solid #E4E4E7", background: "#fff" }}></span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
              <div style={{ border: "1px solid #E4E4E7", height: "70px", background: "#F7F7F7" }}></div>
              <div style={{ border: "1px solid #E4E4E7", height: "70px", background: "#F7F7F7" }}></div>
              <div style={{ border: "1px solid #E4E4E7", height: "70px", background: "#F7F7F7" }}></div>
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
            {"Why your site doesn't show up on Google"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"You don't show up"}
            </h3>
            <p className="muted">
              {"Searches for your service show only competitors."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"All leads come from ads"}
            </h3>
            <p className="muted">
              {"When the budget stops, so does the phone."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Pages Google can't read"}
            </h3>
            <p className="muted">
              {"Messy structure and missing tags block indexing."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Missing from AI answers"}
            </h3>
            <p className="muted">
              {"Google AI Overviews skip sites with unclear content."}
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
            {"What our SEO work covers"}
          </h2>
        </div>
        <div className="grid4">
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"01"}
            </span>
            <h3>
              {"Visits that don't cost per click"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Organic traffic that builds month after month."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"02"}
            </span>
            <h3>
              {"A clean technical base"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Fast pages, tidy sitemap and valid schema."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"03"}
            </span>
            <h3>
              {"A stronger Google Business Profile"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"For businesses that serve a city or region."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"04"}
            </span>
            <h3>
              {"Content that answers questions"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Written so people and AI search both understand it."}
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
            {"Who benefits most from SEO"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 01"}
            </p>
            <h3>
              {"Local and regional businesses"}
            </h3>
            <p className="muted">
              {"Firms that want to win their city's searches."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 02"}
            </p>
            <h3>
              {"Consultants and authors"}
            </h3>
            <p className="muted">
              {"Experts who want steady sign-ups from search."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 03"}
            </p>
            <h3>
              {"Niche B2B providers"}
            </h3>
            <p className="muted">
              {"Companies with high-value, specific searches."}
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
            {"Our SEO method, month by month"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Audit the site"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Crawl, speed, indexing and the searches you should own."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Fix the foundation"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Titles, headings, links, schema and sitemap."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Plan content"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Pages and guides for real buyer questions."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Earn trust"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Reviews, mentions and links from relevant sites."}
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
          {"Why choose DizitalGrow for SEO and visibility"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Technical fixes first"}
            </h3>
            <p className="muted">
              {"Speed, indexing and structure come before content, so new pages can rank."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Content your customers ask for"}
            </h3>
            <p className="muted">
              {"We write pages that answer real questions from your buyers."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Local SEO included"}
            </h3>
            <p className="muted">
              {"Google Business Profile and local pages are part of the plan."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Honest timelines"}
            </h3>
            <p className="muted">
              {"SEO takes months. We tell you what to expect and report progress monthly."}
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
            {"Questions about SEO"}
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
          {"SEO works best alongside"}
        </h2>
        <div className="grid3">
          <Link className="card" href="/services/web-development">
            <h3>
              {"Website development"}
            </h3>
            <p className="muted">
              {"Start with an SEO-ready build."}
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
              {"Cover the gap while rankings grow."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/blog">
            <h3>
              {"Blog"}
            </h3>
            <p className="muted">
              {"See how we write useful guides."}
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
          {"Want customers to find you first?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Send us your website. We'll tell you the three fixes that matter most."}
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
