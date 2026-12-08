// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Will big images slow my site?",
    "answer": "No. Images are resized and compressed automatically for each screen."
  },
  {
    "question": "Can I add projects myself?",
    "answer": "Yes, through a simple CMS with image upload."
  },
  {
    "question": "Can it have a dark mode?",
    "answer": "Yes, with contrast checked for your photos in both modes."
  }
];

export default function PortfolioWebsitesBody() {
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
            {"Portfolio websites"}
          </span>
        </nav>
        <span className="tag mono">
          {"Solution 02 · Creative showcase"}
        </span>
        <h1>
          {"Portfolio websites that let your work "}
          <span className="hl">
            {"speak"}
          </span>
        </h1>
        <p className="lead">
          {"Fast project galleries for designers, architects, studios and agencies, with a simple way for clients to enquire."}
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
              {"studio.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <div className="row g2" style={{ justifyContent: "space-between", marginBottom: "12px" }}>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0" }}>
                {"Selected projects"}
              </p>
              <span className="ln ink" style={{ width: "60px", margin: "0" }}></span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"Who portfolio websites are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Architects and interior designers"}
            </h3>
            <p className="muted">
              {"Big, sharp photos that still load quickly."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"UI/UX and product designers"}
            </h3>
            <p className="muted">
              {"Deep case studies with problem, process and result."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Studios and agencies"}
            </h3>
            <p className="muted">
              {"A polished place for campaigns and reels."}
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
            {"What portfolio websites give you"}
          </h2>
          <ul className="list">
            <li>
              {"Your best work is the first thing people see"}
            </li>
            <li>
              {"Big images without slow pages"}
            </li>
            <li>
              {"Each project tells a clear story"}
            </li>
            <li>
              {"Clients enquire with a proper brief"}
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
                  {"Selected work"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"A curated grid of your best projects."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"02"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Case studies"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Challenge, idea, execution and result."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"03"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Studio"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Your approach, awards and team."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"04"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Enquiry"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"A short brief form with timeline options."}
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
          {"Included in every portfolio website"}
        </h2>
        <div className="grid4">
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Images"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Auto-converted to WebP and AVIF, no layout jumps."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Filters"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Sort projects by type without reloading."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Viewer"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Lightbox with keyboard navigation."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Search"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"CreativeWork schema for Google."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"How we build your portfolio website"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Curate"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Pick projects, crop ratios and story order."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Build"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Next.js with image optimisation."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Polish"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Sliders, zoom and enquiry prompts."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Test"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Checked on iPhone, Android and wide screens."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why build your portfolio website with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Images that load fast"}
            </h3>
            <p className="muted">
              {"Large photos are compressed and lazy-loaded without losing quality."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Projects told as stories"}
            </h3>
            <p className="muted">
              {"Each case shows the brief, your thinking and the result."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Enquiries with context"}
            </h3>
            <p className="muted">
              {"The form asks for budget and timeline, so you get better leads."}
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
            {"Portfolio websites questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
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
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Show your work the way it deserves."}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Send us three projects you're proudest of. We'll design the site around them."}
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
