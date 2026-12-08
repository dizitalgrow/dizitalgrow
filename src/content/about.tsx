// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function AboutBody() {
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
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"About"}
          </span>
        </nav>
        <span className="tag mono">
          {"About DizitalGrow"}
        </span>
        <h1>
          {"We build, advertise and measure, "}
          <span className="hl">
            {"together"}
          </span>
        </h1>
        <p className="lead">
          {"DizitalGrow started because we kept seeing the same thing: good businesses let down by websites, ads and analytics that never talked to each other."}
        </p>
      </div>
      <div aria-label="Diagram: one team covers build, reach and measure" style={{ border: "1px solid #E4E4E7", background: "#fff", padding: "32px" }} className="stack g2">
        <p className="mono muted">
          {"One team, three jobs"}
        </p>
        <div style={{ border: "1px solid #E4E4E7", padding: "16px 20px", background: "#D5FF40" }}>
          <p className="mono">
            {"Build"}
          </p>
          <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A" }}>
            {"Websites, web apps, mobile apps"}
          </p>
        </div>
        <div style={{ textAlign: "center", font: "700 22px var(--font-head)" }} aria-hidden="true">
          {"↓"}
        </div>
        <div style={{ border: "1px solid #E4E4E7", padding: "16px 20px" }}>
          <p className="mono">
            {"Reach"}
          </p>
          <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A" }}>
            {"Google Ads, Meta Ads, SEO"}
          </p>
        </div>
        <div style={{ textAlign: "center", font: "700 22px var(--font-head)" }} aria-hidden="true">
          {"↓"}
        </div>
        <div style={{ border: "1px solid #E4E4E7", padding: "16px 20px", background: "#0A0A0A" }}>
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"Measure"}
          </p>
          <p style={{ font: "700 20px var(--font-head)", color: "#fff" }}>
            {"GA4, Tag Manager, Conversions API"}
          </p>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap grid2">
        <div className="card">
          <p className="mono muted">
            {"Our vision"}
          </p>
          <h2 style={{ fontSize: "30px" }}>
            {"Help people and businesses grow online."}
          </h2>
          <p className="muted">
            {"A small shop or a solo founder should get the same quality of website, ads and data that large companies pay for."}
          </p>
        </div>
        <div className="card">
          <p className="mono muted">
            {"Our mission"}
          </p>
          <h2 style={{ fontSize: "30px" }}>
            {"Keep it simple and honest."}
          </h2>
          <p className="muted">
            {"Clean code, honest ad management and tracking you can verify, from one team."}
          </p>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <div className="stack g2" style={{ maxWidth: "760px" }}>
          <p className="mono muted">
            {"Why we exist"}
          </p>
          <h2>
            {"The problem is the handover."}
          </h2>
          <p className="lead">
            {"Developers build sites without thinking about ads. Marketers run ads without looking at the landing page. Tracking gets installed and never checked. When results drop, each one blames the other."}
          </p>
        </div>
        <div className="grid3">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Developer alone"}
            </h3>
            <p className="muted">
              {"A nice site. No plan to bring visitors."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Marketer alone"}
            </h3>
            <p className="muted">
              {"Paid clicks land on a page that doesn't convert."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Analyst alone"}
            </h3>
            <p className="muted">
              {"Tags installed, revenue never matched."}
            </p>
          </div>
        </div>
        <div className="callout">
          <p style={{ font: "700 22px var(--font-head)", color: "#0A0A0A" }}>
            {"Our answer: one team owns the build, the traffic and the numbers."}
          </p>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"Who you work with"}
          </p>
          <h2>
            {"Small team. Direct access."}
          </h2>
          <p style={{ fontSize: "18px", color: "#C4C4C8", maxWidth: "680px" }}>
            {"We don't claim decades of history or hundreds of staff. You talk to the people who design, code and run your campaigns."}
          </p>
        </div>
        <div className="grid3">
          <div className="stack g2" style={{ border: "1px solid #D5FF40", padding: "24px" }}>
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Your developer"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Designs and codes your site or app, and answers your build questions directly."}
            </p>
          </div>
          <div className="stack g2" style={{ border: "1px solid #D5FF40", padding: "24px" }}>
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Your ads manager"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Plans your Google and Meta campaigns, writes the ads and checks spend every week."}
            </p>
          </div>
          <div className="stack g2" style={{ border: "1px solid #D5FF40", padding: "24px" }}>
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Your tracking specialist"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Sets up GA4, Tag Manager and the Conversions API, and checks the numbers match your sales."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"What we won't compromise"}
          </p>
          <h2>
            {"Three values"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Tell the truth"}
            </h3>
            <p className="muted">
              {"No inflated numbers, fake case studies or promises of overnight wealth."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Build to last"}
            </h3>
            <p className="muted">
              {"Fast pages, clean TypeScript and tracking that survives updates."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Count what matters"}
            </h3>
            <p className="muted">
              {"Calls, enquiries and revenue. Never vanity likes."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/process">
          <h3>
            {"How a project runs"}
          </h3>
          <p className="muted">
            {"Five stages, from first call to launch."}
          </p>
          <span className="more">
            {"See the process →"}
          </span>
        </Link>
        <Link className="card" href="/work">
          <h3>
            {"How we build"}
          </h3>
          <p className="muted">
            {"Concept projects that show our approach."}
          </p>
          <span className="more">
            {"See the work →"}
          </span>
        </Link>
        <Link className="card" href="/blog/editorial-policy">
          <h3>
            {"How we write"}
          </h3>
          <p className="muted">
            {"Our rules for blog research and fact-checks."}
          </p>
          <span className="more">
            {"Editorial policy →"}
          </span>
        </Link>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Let's talk about your business."}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Share where you are and where you want to be. We'll give you an honest view."}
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
