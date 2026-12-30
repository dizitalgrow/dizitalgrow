// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";

export default function AboutBody() {
  return (
    <>
    <section className="wrap split sx-hero">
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
      <HeroStage>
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
      </HeroStage>
    </section>
    <section className="sec sand sx-belief">
      <div className="wrap grid2">
        <div className="card">
          <h2>
            {"Help people and businesses grow online."}
          </h2>
          <p className="muted">
            {"A small shop or a solo founder should get the same quality of website, ads and data that large companies pay for."}
          </p>
        </div>
        <div className="card">
          <h2>
            {"Keep it simple and honest."}
          </h2>
          <p className="muted">
            {"Clean code, honest ad management and tracking you can verify, from one team."}
          </p>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <div className="stack g2" style={{ maxWidth: "760px" }}>
          <h2>
            {"The problem is the handover."}
          </h2>
          <p className="lead">
            {"Developers build sites without thinking about ads. Marketers run ads without looking at the landing page. Tracking gets installed and never checked. When results drop, each one blames the other."}
          </p>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Developer alone"}
            </h3>
            <p className="muted">
              {"A nice site. No plan to bring visitors."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Marketer alone"}
            </h3>
            <p className="muted">
              {"Paid clicks land on a page that doesn't convert."}
            </p>
          </div>
          <div className="card">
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
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Three values"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Tell the truth"}
            </h3>
            <p className="muted">
              {"No inflated numbers, fake case studies or promises of overnight wealth."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Build to last"}
            </h3>
            <p className="muted">
              {"Fast pages, clean TypeScript and tracking that survives updates."}
            </p>
          </div>
          <div className="card">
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
    <Detail
      title="What working with us is like"
      items={[
        {
          title: "Who we work with",
          text: "Small and growing businesses across India: clinics, shops, schools, manufacturers, consultants and founders with a new product. Many come to us with one problem and add more work later.",
          link: {
            label: "See industries",
            href: "/industries"
          }
        },
        {
          title: "What we are based on",
          text: "We are an online-first agency based in Bengaluru. Calls, WhatsApp and shared documents mean you can work with us from any city."
        },
        {
          title: "What we will say no to",
          text: "Fake reviews, bought followers, promises of a first position on Google and claims you can't prove. They cost more to undo than they ever bring in."
        },
        {
          title: "What you own",
          text: "The website, the ad accounts and the data are in your name, and the custom code is yours once it is paid for. If you leave, you take it with you.",
          link: {
            label: "See all services",
            href: "/services"
          }
        }
      ]}
    />
    <section className="sec sand sx-next">
      <div className="wrap grid3 links">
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
    <ClosingCta
      title={"Let's talk about your business."}
      text={"Share where you are and where you want to be. We'll give you an honest view."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
