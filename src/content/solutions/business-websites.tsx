// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How will the new site get more enquiries?",
    "answer": "Clear copy, a visible next step on every page, fast loading and forms that reach you instantly."
  },
  {
    "question": "Can I update it myself?",
    "answer": "Yes, through a simple CMS for text, images and blog posts."
  },
  {
    "question": "Do I need a blog?",
    "answer": "Not at launch. It helps later for SEO, once the core pages are done."
  },
  {
    "question": "Will it work with my ads?",
    "answer": "Yes. We can add campaign landing pages that share the same tracking."
  }
];

export default function BusinessWebsitesBody() {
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
            {"Business websites"}
          </span>
        </nav>
        <span className="tag mono">
          {"Solution 04 · Lead generation"}
        </span>
        <h1>
          {"Business websites that explain and "}
          <span className="hl">
            {"sell"}
          </span>
        </h1>
        <p className="lead">
          {"Not an online brochure. A site that says what you offer, shows why to trust you, and makes the next step obvious."}
        </p>
        <div className="row g2">
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <Link className="btn" href="/work">
            {"See concept builds"}
          </Link>
        </div>
      </div>
      <div aria-hidden="true">
        <div className="mock">
          <div className="bar3">
            <i></i>
            <i></i>
            <i></i>
            <span>
              {"yourcompany.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 26px/1.1 var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Logistics for growing manufacturers"}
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
        <h2>
          {"Companies that need a business website"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"B2B service companies"}
            </h3>
            <p className="muted">
              {"Selling consulting, logistics or services to other businesses."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Regional and multi-city firms"}
            </h3>
            <p className="muted">
              {"Growing past word of mouth into new areas."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Contractors and suppliers"}
            </h3>
            <p className="muted">
              {"Need qualified quote requests with project details."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"Recommended pages"}
          </p>
          <h2>
            {"The pages a business site needs"}
          </h2>
          <p className="muted">
            {"Each page has one job. Together they answer every question a buyer asks before calling."}
          </p>
        </div>
        <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
          <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
            <span className="num">
              {"01"}
            </span>
            <div>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                {"Home"}
              </p>
              <p className="muted" style={{ fontSize: "15px" }}>
                {"Who you help and the one action to take."}
              </p>
            </div>
          </div>
          <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
            <span className="num">
              {"02"}
            </span>
            <div>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                {"Services"}
              </p>
              <p className="muted" style={{ fontSize: "15px" }}>
                {"One page per service, so each can rank."}
              </p>
            </div>
          </div>
          <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
            <span className="num">
              {"03"}
            </span>
            <div>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                {"About"}
              </p>
              <p className="muted" style={{ fontSize: "15px" }}>
                {"The people and the reason behind the company."}
              </p>
            </div>
          </div>
          <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
            <span className="num">
              {"04"}
            </span>
            <div>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                {"Work"}
              </p>
              <p className="muted" style={{ fontSize: "15px" }}>
                {"Projects and results, with permission."}
              </p>
            </div>
          </div>
          <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
            <span className="num">
              {"05"}
            </span>
            <div>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                {"Contact"}
              </p>
              <p className="muted" style={{ fontSize: "15px" }}>
                {"Form, WhatsApp, phone and map."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g5">
        <h2>
          {"Features in every business website"}
        </h2>
        <div className="grid4">
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Speed"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Pages built to pass Core Web Vitals on phones."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Search"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Titles, headings, schema and sitemap from day one."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Security"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"HTTPS, spam-protected forms, minimal plugins."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Tracking"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Every form and WhatsApp click counted in GA4."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Our build steps for business sites"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Strategy"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Who buys, what they ask, what makes them call."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Copy and structure"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Words and page map first."}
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
              {"Next.js, tested on real devices."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Conversion check"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Forms and tracking tested end to end."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why companies pick DizitalGrow for their site"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Written for buyers"}
            </h3>
            <p className="muted">
              {"We write each page around the questions your buyers ask before they call."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Ready for ads and SEO"}
            </h3>
            <p className="muted">
              {"Landing pages, tracking and schema are ready when you start marketing."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Fast on any phone"}
            </h3>
            <p className="muted">
              {"Pages are tested on low-cost Android phones and slow networks."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Easy to grow"}
            </h3>
            <p className="muted">
              {"Add services, locations and case studies without a rebuild."}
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
            {"Business website questions"}
          </h2>
          <div className="stack g2" style={{ marginTop: "16px" }}>
            <p className="mono">
              {"Services inside this solution"}
            </p>
            <div className="row g1">
              <Link className="chip" href="/services/web-development">
                {"Website development"}
              </Link>
              <Link className="chip" href="/services/seo-visibility">
                {"SEO"}
              </Link>
              <Link className="chip" href="/services/conversion-tracking">
                {"Conversion tracking"}
              </Link>
            </div>
            <p className="mono" style={{ marginTop: "8px" }}>
              {"Free tools"}
            </p>
            <div className="row g1">
              <Link className="chip" href="/tools/quotation-generator">
                {"Quotation generator"}
              </Link>
              <Link className="chip" href="/tools/serp-preview">
                {"SERP preview"}
              </Link>
            </div>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Want a site that brings in work?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Tell us about your business and buyers. We'll map the pages you need."}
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
