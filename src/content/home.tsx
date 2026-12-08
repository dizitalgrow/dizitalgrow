// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import type { ReactNode } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How much does a website cost?",
    "answer": "It depends on the pages and features. Most projects fit one of the ranges on our contact form, from under ₹25,000 to above ₹2,50,000. You get a fixed written quote before any work starts."
  },
  {
    "question": "Is ad spend included in your fee?",
    "answer": "No. Your ad budget goes straight to Google or Meta. Our fee is separate and written in the plan, so you always see both."
  },
  {
    "question": "Do you promise results?",
    "answer": "No one honest can. We promise clean work, clear numbers and weekly fixes to whatever is weak."
  },
  {
    "question": "Can you fix tracking on a site someone else built?",
    "answer": "Yes. We audit your Pixel, GA4 and tags, then repair what's broken without rebuilding the site."
  }
];

export default function HomeBody({ posts }: { posts?: ReactNode }) {
  return (
    <>
    <section className="wrap split" style={{ paddingTop: "88px", paddingBottom: "96px" }}>
      <div className="stack g3">
        <span className="tag mono">
          {"Websites · Apps · Ads · Tracking"}
        </span>
        <h1 className="h1-hero">
          {"We help people and businesses "}
          <span className="hl">
            {"grow online."}
          </span>
        </h1>
        <p className="lead">
          {"We build your website or app, bring the right visitors through Google and Meta ads, and show you which ad brought which customer."}
        </p>
        <div className="row g2" style={{ marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Book a free call"}
          </Link>
          <Link className="btn" href="/services">
            {"See what we do"}
          </Link>
        </div>
        <p className="mono muted" style={{ marginTop: "8px" }}>
          {"Reply within one business day · No sales pressure"}
        </p>
        <div className="svc-row" aria-label="What we do">
          <span>
            {"Websites"}
          </span>
          <span>
            {"Web apps"}
          </span>
          <span>
            {"Mobile apps"}
          </span>
          <span>
            {"Meta Ads"}
          </span>
          <span>
            {"Google Ads"}
          </span>
          <span>
            {"Conversion tracking"}
          </span>
        </div>
      </div>
      <div className="panel" aria-label="Example report with sample numbers">
        <p className="mono lbl">
          {"Example report · sample data"}
        </p>
        <p className="big" style={{ margin: "8px 0 24px" }}>
          <CountUp to={128} suffix=" leads" />
        </p>
        <p className="mono lbl">
          {"Leads from calls"}
        </p>
        <div className="bar">
          <i style={{ width: "82%" }}></i>
        </div>
        <p className="mono lbl">
          {"Leads from forms"}
        </p>
        <div className="bar">
          <i style={{ width: "64%" }}></i>
        </div>
        <p className="mono lbl">
          {"Leads from WhatsApp"}
        </p>
        <div className="bar">
          <i style={{ width: "48%" }}></i>
        </div>
        <p style={{ fontSize: "14px", color: "#B0B0B0", marginTop: "8px" }}>
          {"Every lead tagged with the ad or search that sent it."}
        </p>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"Sound familiar?"}
          </p>
          <h2>
            {"Having a website is not the same as getting customers from it."}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"No one finds you"}
            </h3>
            <p className="muted">
              {"People search for what you sell. Your name doesn't show up."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Visitors leave"}
            </h3>
            <p className="muted">
              {"The site is slow or unclear, so they close the tab."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Ads burn money"}
            </h3>
            <p className="muted">
              {"You pay for clicks. The phone stays quiet."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Numbers don't add up"}
            </h3>
            <p className="muted">
              {"You can't tell which ad or search brought a sale."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand" id="what-we-do">
      <div className="wrap stack g5">
        <div className="row g3" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
          <div className="stack g2">
            <p className="mono muted">
              {"What we do"}
            </p>
            <h2>
              {"Six services. One team runs all of them."}
            </h2>
          </div>
          <Link className="btn sm" href="/services">
            {"All services →"}
          </Link>
        </div>
        <div className="grid3">
          <Link className="card" href="/services/web-development">
            <h3>
              {"Website development"}
            </h3>
            <p className="muted">
              {"Fast pages that explain what you sell and turn visits into enquiries."}
            </p>
            <span className="more">
              {"Learn more →"}
            </span>
          </Link>
          <Link className="card" href="/services/web-applications">
            <h3>
              {"Web application development"}
            </h3>
            <p className="muted">
              {"Portals, dashboards and internal tools that replace messy spreadsheets."}
            </p>
            <span className="more">
              {"Learn more →"}
            </span>
          </Link>
          <Link className="card" href="/services/mobile-apps">
            <h3>
              {"Mobile app development"}
            </h3>
            <p className="muted">
              {"One codebase for Android and iPhone, with push alerts and offline screens."}
            </p>
            <span className="more">
              {"Learn more →"}
            </span>
          </Link>
          <Link className="card" href="/services/meta-ads">
            <h3>
              {"Meta Ads"}
            </h3>
            <p className="muted">
              {"Facebook and Instagram campaigns aimed at buyers, not likes."}
            </p>
            <span className="more">
              {"Learn more →"}
            </span>
          </Link>
          <Link className="card" href="/services/google-ads">
            <h3>
              {"Google Ads"}
            </h3>
            <p className="muted">
              {"Show up at the top when someone searches for what you sell."}
            </p>
            <span className="more">
              {"Learn more →"}
            </span>
          </Link>
          <Link className="card" href="/services/conversion-tracking">
            <h3>
              {"Conversion tracking and analytics"}
            </h3>
            <p className="muted">
              {"GA4, Tag Manager and ad tracking so every call and form is counted."}
            </p>
            <span className="more">
              {"Learn more →"}
            </span>
          </Link>
        </div>
        <p className="muted">
          {"We also handle "}
          <Link href="/services/seo-visibility">
            {"SEO and visibility"}
          </Link>
          {" and "}
          <Link href="/meta-capi">
            {"Meta Conversions API setup"}
          </Link>
          {" as part of these projects."}
        </p>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap split">
        <div className="stack g3">
          <span className="tag mono">
            {"Our strongest edge"}
          </span>
          <h2>
            {"Ad blockers hide sales. We get them back."}
          </h2>
          <p style={{ fontSize: "18px", color: "#C4C4C8" }}>
            {"Browser tracking misses sales when people use ad blockers or iPhone privacy settings. We also send each sale from your server, so Meta still sees it, and count it once."}
          </p>
          <ul className="list" style={{ color: "#D4D4D8" }}>
            <li>
              {"Your browser pixel and your server both report"}
            </li>
            <li>
              {"A shared event ID stops double counting"}
            </li>
            <li>
              {"Meta learns from real buyers and wastes less"}
            </li>
          </ul>
          <div className="row g2" style={{ marginTop: "8px" }}>
            <Link className="btn p" href="/meta-capi">
              {"How Meta CAPI works"}
            </Link>
          </div>
        </div>
        <div className="stack g2" aria-label="Diagram: browser pixel and server both send one sale to Meta">
          <div className="row g2" style={{ flexWrap: "nowrap" }}>
            <div style={{ flex: "1", border: "1px solid #D5FF40", padding: "20px" }}>
              <p className="mono" style={{ color: "#D5FF40" }}>
                {"Channel A"}
              </p>
              <p style={{ font: "700 20px var(--font-head)", color: "#fff" }}>
                {"Browser pixel"}
              </p>
              <p style={{ fontSize: "14px", color: "#B0B0B0" }}>
                {"Can be blocked"}
              </p>
            </div>
            <div style={{ flex: "1", border: "1px solid #D5FF40", padding: "20px", background: "#D5FF40", color: "#0A0A0A" }}>
              <p className="mono">
                {"Channel B"}
              </p>
              <p style={{ font: "700 20px var(--font-head)" }}>
                {"Your server"}
              </p>
              <p style={{ fontSize: "14px" }}>
                {"Not affected by blockers"}
              </p>
            </div>
          </div>
          <div style={{ textAlign: "center", font: "700 28px var(--font-head)", color: "#D5FF40" }} aria-hidden="true">
            {"↓ same event_id ↓"}
          </div>
          <div style={{ border: "2px solid #fff", padding: "24px", textAlign: "center" }}>
            <p className="mono" style={{ color: "#B0B0B0" }}>
              {"Meta Events Manager"}
            </p>
            <p style={{ font: "700 26px var(--font-head)", color: "#fff" }}>
              {"1 sale, counted once"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <div className="row g3" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
          <div className="stack g2">
            <p className="mono muted">
              {"How a project runs"}
            </p>
            <h2>
              {"Five steps. No surprises."}
            </h2>
          </div>
          <Link className="btn sm" href="/process">
            {"See the full process →"}
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "32px" }}>
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Understand"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"We look at your goals, site and ad accounts."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Plan"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"A fixed written scope, price and dates."}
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
              {"Site, app, ads or tracking, tested on phones."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Check"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Every form, event and page tested before launch."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"5"}
            </span>
            <h3>
              {"Launch"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Go live, watch results, keep improving."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="stack g2" style={{ maxWidth: "720px" }}>
          <p className="mono muted">
            {"Who we work with"}
          </p>
          <h2>
            {"Built for people who sell something real."}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Local businesses"}
            </h3>
            <p className="muted">
              {"Clinics, coaching centres, shops and service firms that want more calls and walk-ins from their area."}
            </p>
            <Link className="more" href="/industries">
              {"Industries we serve →"}
            </Link>
          </div>
          <div className="card">
            <h3>
              {"Online stores and D2C brands"}
            </h3>
            <p className="muted">
              {"Sellers who need a fast store, Shopping ads and purchase data that Meta and Google can trust."}
            </p>
            <Link className="more" href="/solutions/ecommerce-websites">
              {"Ecommerce websites →"}
            </Link>
          </div>
          <div className="card">
            <h3>
              {"Founders and professionals"}
            </h3>
            <p className="muted">
              {"Consultants, creators and startup teams launching a personal site, an MVP or a first app."}
            </p>
            <Link className="more" href="/solutions">
              {"Solutions by goal →"}
            </Link>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why people choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"One team, start to finish"}
            </h3>
            <p className="muted">
              {"The people who build your site also set up the ads and tracking, so nothing gets lost between agencies."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Numbers you can check"}
            </h3>
            <p className="muted">
              {"Every lead is tagged with its source. You see the same reports we see."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Written scope and price"}
            </h3>
            <p className="muted">
              {"You get the plan, cost and dates in writing before work starts."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"You own everything"}
            </h3>
            <p className="muted">
              {"Code, domain, ad accounts and data stay in your name."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"Free tools"}
          </p>
          <h2>
            {"24 free tools. No sign-up."}
          </h2>
          <p className="lead">
            {"GST and discount calculators, invoice and quote makers, UTM builder, SERP preview and more. They run in your browser, so your data stays with you."}
          </p>
          <Link className="btn p" href="/tools" style={{ width: "fit-content" }}>
            {"Open the tools"}
          </Link>
        </div>
        <div className="row g1" style={{ alignContent: "flex-start" }}>
          <span className="chip l">
            {"GST calculator"}
          </span>
          <span className="chip">
            {"Invoice generator"}
          </span>
          <span className="chip">
            {"Quotation generator"}
          </span>
          <span className="chip">
            {"UTM builder"}
          </span>
          <span className="chip">
            {"SERP preview"}
          </span>
          <span className="chip">
            {"Meta title generator"}
          </span>
          <span className="chip">
            {"QR code generator"}
          </span>
          <span className="chip">
            {"LinkedIn headline"}
          </span>
          <span className="chip">
            {"Resume summary"}
          </span>
          <span className="chip">
            {"Freelance rate"}
          </span>
          <span className="chip">
            {"JSON formatter"}
          </span>
          <span className="chip">
            {"Discount calculator"}
          </span>
          <span className="chip">
            {"Instagram bio"}
          </span>
          <span className="chip">
            {"+ 11 more"}
          </span>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="row g3" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
          <div className="stack g2">
            <p className="mono muted">
              {"From the blog"}
            </p>
            <h2>
              {"Plain guides you can use today."}
            </h2>
          </div>
          <Link className="btn sm" href="/blog">
            {"All guides →"}
          </Link>
        </div>
        {posts}
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"Questions"}
          </p>
          <h2>
            {"Before you ask."}
          </h2>
          <p className="muted">
            {"Still unsure? Message us on WhatsApp and a real person replies."}
          </p>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Have a project in mind?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Share your goal. You'll get honest advice and a budget range, not a sales pitch."}
        </p>
        <div className="row g2" style={{ justifyContent: "center", marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Book a free call"}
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
