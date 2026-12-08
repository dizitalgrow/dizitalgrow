// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How is a solution different from a service?",
    "answer": "A service is one skill, like Google Ads. A solution combines the skills you need to launch one thing, like an online store."
  },
  {
    "question": "Can my solution grow later?",
    "answer": "Yes. A landing page can grow into a full site, and an MVP into a full product."
  },
  {
    "question": "How long does a launch take?",
    "answer": "It depends on the solution and its features. You get fixed dates in the written plan."
  },
  {
    "question": "Do solutions include tracking?",
    "answer": "Yes. Every launch includes GA4 and conversion tracking set up and tested."
  }
];

export default function IndexBody() {
  return (
    <>
    <section className="wrap stack g3" style={{ paddingTop: "56px", paddingBottom: "72px" }}>
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Solutions"}
        </span>
      </nav>
      <h1 style={{ maxWidth: "900px" }}>
        {"Pick what you want to "}
        <span className="hl">
          {"launch"}
        </span>
      </h1>
      <p className="lead">
        {"Services are what we do. Solutions are what you get: a finished website, store, landing page or app, built for your stage."}
      </p>
    </section>
    <section className="sec sm sand">
      <div className="wrap stack g4">
        <div className="row g3" style={{ alignItems: "baseline" }}>
          <span className="chip l">
            {"Track 01"}
          </span>
          <h2 style={{ fontSize: "32px" }}>
            {"For people and practices"}
          </h2>
        </div>
        <div className="grid3">
          <Link className="card" href="/solutions/personal-websites">
            <span className="mono muted">
              {"01"}
            </span>
            <h3>
              {"Personal websites"}
            </h3>
            <p className="muted">
              {"A home for your name, ideas and offers, for consultants and founders."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"Advisors"}
              </span>
              <span className="chip">
                {"Founders"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/portfolio-websites">
            <span className="mono muted">
              {"02"}
            </span>
            <h3>
              {"Portfolio websites"}
            </h3>
            <p className="muted">
              {"Let your projects speak, with fast image-heavy pages for creatives."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"Architects"}
              </span>
              <span className="chip">
                {"Designers"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/professional-websites">
            <span className="mono muted">
              {"03"}
            </span>
            <h3>
              {"Professional websites"}
            </h3>
            <p className="muted">
              {"Calm, trustworthy sites for clinics, lawyers and accountants."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"Clinics"}
              </span>
              <span className="chip">
                {"Law firms"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
        </div>
      </div>
    </section>
    <section className="sec sm">
      <div className="wrap stack g4">
        <div className="row g3" style={{ alignItems: "baseline" }}>
          <span className="chip l">
            {"Track 02"}
          </span>
          <h2 style={{ fontSize: "32px" }}>
            {"For selling and lead generation"}
          </h2>
        </div>
        <div className="grid3">
          <Link className="card" href="/solutions/business-websites">
            <span className="mono muted">
              {"04"}
            </span>
            <h3>
              {"Business websites"}
            </h3>
            <p className="muted">
              {"Explain your value, earn trust and make contact easy."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"B2B firms"}
              </span>
              <span className="chip">
                {"Multi-city"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/ecommerce-websites">
            <span className="mono muted">
              {"05"}
            </span>
            <h3>
              {"Ecommerce websites"}
            </h3>
            <p className="muted">
              {"Fast catalogues, smooth mobile checkout and server-side purchase tracking."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"D2C brands"}
              </span>
              <span className="chip">
                {"Boutiques"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/landing-pages">
            <span className="mono muted">
              {"06"}
            </span>
            <h3>
              {"Landing pages"}
            </h3>
            <p className="muted">
              {"One page, one message, one action, made for ad traffic."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"Ad campaigns"}
              </span>
              <span className="chip">
                {"Launches"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
        </div>
      </div>
    </section>
    <section className="sec sm sand">
      <div className="wrap stack g4">
        <div className="row g3" style={{ alignItems: "baseline" }}>
          <span className="chip l">
            {"Track 03"}
          </span>
          <h2 style={{ fontSize: "32px" }}>
            {"For software and apps"}
          </h2>
        </div>
        <div className="grid3">
          <Link className="card" href="/solutions/saas-development">
            <span className="mono muted">
              {"07"}
            </span>
            <h3>
              {"SaaS development"}
            </h3>
            <p className="muted">
              {"Turn a software idea into a product people pay for monthly."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"Founders"}
              </span>
              <span className="chip">
                {"MVPs"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/web-applications">
            <span className="mono muted">
              {"08"}
            </span>
            <h3>
              {"Web applications"}
            </h3>
            <p className="muted">
              {"Browser-based tools that match how your team already works."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"Service firms"}
              </span>
              <span className="chip">
                {"Portals"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/mobile-applications">
            <span className="mono muted">
              {"09"}
            </span>
            <h3>
              {"Mobile applications"}
            </h3>
            <p className="muted">
              {"A place on your customer's home screen, with offline support."}
            </p>
            <div className="row g1">
              <span className="chip">
                {"Retail"}
              </span>
              <span className="chip">
                {"Bookings"}
              </span>
            </div>
            <span className="more">
              {"See the blueprint →"}
            </span>
          </Link>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"Decision guide"}
          </p>
          <h2>
            {"Stuck between two? Read this."}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Personal site or portfolio?"}
            </h3>
            <p className="muted">
              {"If clients buy your advice, go personal. If they judge your past work, go portfolio."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Business site or landing page?"}
            </h3>
            <p className="muted">
              {"Business site for long-term trust and Google. Landing pages for each ad campaign. Most need both."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Web app or SaaS MVP?"}
            </h3>
            <p className="muted">
              {"A web app saves your team time. A SaaS MVP is a product you sell to others."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why launch with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Matched to your stage"}
            </h3>
            <p className="muted">
              {"We recommend the smallest solution that fits your goal and budget."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Every launch is measured"}
            </h3>
            <p className="muted">
              {"Tracking is part of every solution, not an extra."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Room to grow"}
            </h3>
            <p className="muted">
              {"A landing page can become a full site, and an MVP a full product."}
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
            {"Questions about solutions"}
          </h2>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Not sure which one fits?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Tell us your stage and your goal. We'll recommend one solution and say why."}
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
