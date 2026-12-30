// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Can I hire you for just one service?",
    "answer": "Yes. Many clients start with one, like tracking or a website, and add more later."
  },
  {
    "question": "What is the difference between services and solutions?",
    "answer": "Services are what we do, like Google Ads. Solutions are what you launch, like an ecommerce website, which uses several services together."
  },
  {
    "question": "Do you work with businesses outside one city?",
    "answer": "Yes. Most of our work happens over video calls, WhatsApp and shared documents, so your location does not limit the project."
  },
  {
    "question": "How do you report results?",
    "answer": "A short weekly update in plain words, with the numbers that matter for your goal."
  },
  {
    question: "How much do your services cost?",
    answer: "Every project gets an itemised price in writing after a free first call. Ad spend is always separate from our fee."
  }
];

export default function IndexBody() {
  return (
    <>
    <section className="wrap stack g3 sx-top">
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Services"}
        </span>
      </nav>
      <h1 style={{ maxWidth: "900px" }}>
        {"Our services: build, reach and "}
        <span className="hl">
          {"measure"}
        </span>
      </h1>
      <p className="lead">
        {"We build websites and apps, bring visitors through ads and search, and track what each visitor does. One team handles all of it, so nothing is lost between suppliers."}
      </p>
      <div className="row g2">
        <Link className="btn p" href="/contact">
          {"Discuss your project"}
        </Link>
        <a className="btn" href="#choose">
          {"Help me choose"}
        </a>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap grid3">
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"Without the build"}
          </p>
          <p style={{ font: "700 22px var(--font-head)", color: "#fff" }}>
            {"Ads send people to a slow, unclear page."}
          </p>
        </div>
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"Without the reach"}
          </p>
          <p style={{ font: "700 22px var(--font-head)", color: "#fff" }}>
            {"A great site that nobody visits."}
          </p>
        </div>
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"Without the measuring"}
          </p>
          <p style={{ font: "700 22px var(--font-head)", color: "#fff" }}>
            {"Money spent, no idea what worked."}
          </p>
        </div>
      </div>
    </section>
    <section className="sec sx-next">
      <div className="wrap stack groups">
        <div className="stack g4">
          <div className="row g3" style={{ alignItems: "baseline" }}>
            <h2>
              {"Things people use"}
            </h2>
          </div>
          <p className="muted" style={{ maxWidth: "640px" }}>
            {"Websites and apps that load fast and lead to a call, message or sale."}
          </p>
          <div className="grid3 links">
            <Link className="card" href="/services/web-development">
              <h3>
                {"Website development"}
              </h3>
              <p className="muted">
                {"Business sites on Next.js, ready for Google."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
            <Link className="card" href="/services/web-applications">
              <h3>
                {"Web applications"}
              </h3>
              <p className="muted">
                {"Portals, dashboards, MVPs and internal tools."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
            <Link className="card" href="/services/mobile-apps">
              <h3>
                {"Mobile apps"}
              </h3>
              <p className="muted">
                {"Android and iPhone from one codebase."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
          </div>
        </div>
        <div className="stack g4">
          <div className="row g3" style={{ alignItems: "baseline" }}>
            <h2>
              {"Getting the right people there"}
            </h2>
          </div>
          <p className="muted" style={{ maxWidth: "640px" }}>
            {"Paid and free ways to put you in front of buyers."}
          </p>
          <div className="grid3 links">
            <Link className="card" href="/services/meta-ads">
              <h3>
                {"Meta Ads"}
              </h3>
              <p className="muted">
                {"Facebook and Instagram campaigns built for leads."}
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
                {"Search, Display and Shopping for people ready to buy."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
            <Link className="card" href="/services/seo-visibility">
              <h3>
                {"SEO and visibility"}
              </h3>
              <p className="muted">
                {"Rank in Google and AI answers without paying per click."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
          </div>
        </div>
        <div className="stack g4">
          <div className="row g3" style={{ alignItems: "baseline" }}>
            <h2>
              {"Knowing what paid off"}
            </h2>
          </div>
          <p className="muted" style={{ maxWidth: "640px" }}>
            {"Tracking you can trust, so budget goes where it works."}
          </p>
          <div className="grid3 links">
            <Link className="card" href="/services/conversion-tracking">
              <h3>
                {"Conversion tracking"}
              </h3>
              <p className="muted">
                {"GA4 and GTM counting calls, forms and WhatsApp."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
            <Link className="card" href="/meta-capi">
              <h3>
                {"Meta Conversions API"}
              </h3>
              <p className="muted">
                {"Server-side events that ad blockers can't stop."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
            <Link className="card" href="/contact">
              <h3>
                {"Tracking audit"}
              </h3>
              <p className="muted">
                {"Find out what your setup misses today."}
              </p>
              <span className="more">
                {"Learn more →"}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand" id="choose">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Which service do you need first?"}
          </h2>
        </div>
        <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
          <Link href="/services/web-development" className="row g3" style={{ justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #E4E4E7", textDecoration: "none", flexWrap: "wrap" }}>
            <span style={{ fontSize: "17px" }}>
              {"You have no website, or it's old and slow"}
            </span>
            <span className="chip l">
              {"Website development →"}
            </span>
          </Link>
          <Link href="/services/google-ads" className="row g3" style={{ justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #E4E4E7", textDecoration: "none", flexWrap: "wrap" }}>
            <span style={{ fontSize: "17px" }}>
              {"People already search for what you sell"}
            </span>
            <span className="chip l">
              {"Google Ads →"}
            </span>
          </Link>
          <Link href="/services/meta-ads" className="row g3" style={{ justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #E4E4E7", textDecoration: "none", flexWrap: "wrap" }}>
            <span style={{ fontSize: "17px" }}>
              {"Your buyers scroll Instagram more than they search"}
            </span>
            <span className="chip l">
              {"Meta Ads →"}
            </span>
          </Link>
          <Link href="/services/seo-visibility" className="row g3" style={{ justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #E4E4E7", textDecoration: "none", flexWrap: "wrap" }}>
            <span style={{ fontSize: "17px" }}>
              {"You want leads that don't stop when ads stop"}
            </span>
            <span className="chip l">
              {"SEO →"}
            </span>
          </Link>
          <Link href="/services/conversion-tracking" className="row g3" style={{ justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #E4E4E7", textDecoration: "none", flexWrap: "wrap" }}>
            <span style={{ fontSize: "17px" }}>
              {"You run ads but can't see what they return"}
            </span>
            <span className="chip l">
              {"Conversion tracking →"}
            </span>
          </Link>
          <Link href="/meta-capi" className="row g3" style={{ justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #E4E4E7", textDecoration: "none", flexWrap: "wrap" }}>
            <span style={{ fontSize: "17px" }}>
              {"Meta shows fewer sales than you actually made"}
            </span>
            <span className="chip l">
              {"Meta CAPI →"}
            </span>
          </Link>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"What you get when one team does it all"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"One plan"}
            </h3>
            <p className="muted">
              {"Your website, ads and tracking follow one written plan with shared goals."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"No blame game"}
            </h3>
            <p className="muted">
              {"When leads drop, we check the site, the ads and the tracking together."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Fewer meetings"}
            </h3>
            <p className="muted">
              {"One contact person and one weekly update instead of three agencies."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Start small"}
            </h3>
            <p className="muted">
              {"Begin with one service and add others only when they make sense."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Which service should you start with?"
      items={[
        {
          title: "You have no website, or an old one",
          text: "Start with the website. Ads and SEO send people to it, so it needs to explain your offer and make contact easy first.",
          link: {
            label: "Website development",
            href: "/services/web-development"
          }
        },
        {
          title: "Your site is fine but nobody visits",
          text: "If people search for what you sell, use Google Ads for quick results and SEO for the long run. If they don't know it exists, start with Meta Ads.",
          link: {
            label: "Compare ad options",
            href: "/services/google-ads"
          }
        },
        {
          title: "You get leads but can't tell from where",
          text: "Fix tracking before you spend more. Knowing which ad or page brings customers often saves more than a new campaign earns.",
          link: {
            label: "Conversion tracking",
            href: "/services/conversion-tracking"
          }
        },
        {
          title: "Your team is buried in manual work",
          text: "A web app that replaces spreadsheets and repeated messages can free up hours each week.",
          link: {
            label: "Web applications",
            href: "/services/web-applications"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Questions about our services"}
          </h2>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Not sure where to begin?"}
      text={"Tell us your goal. We'll point you to the one service that moves it most."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
