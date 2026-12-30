// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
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
  },
  {
    question: "How much does a small business website cost in India?",
    answer: "The pages, copy and features decide it. We send an itemised price, so you can start small and add more later."
  },
  {
    question: "What do you need to start?",
    answer: "Your logo, a list of services, contact details and any photos you own. We can write the words after a call."
  }
];

export default function BusinessWebsitesBody() {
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
      <HeroStage>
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
      </HeroStage>
    </section>
    <section className="sec sand sx-who">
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
          <h2>
            {"The pages a business site needs"}
          </h2>
          <p className="muted">
            {"Each page has one job. Together they answer every question a buyer asks before calling."}
          </p>
        </div>
        <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
          <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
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
    <section className="sec ink sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"Features in every business website"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Speed"}
            </h3>
            <p className="muted">
              {"Pages built to pass Core Web Vitals on phones."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Search"}
            </h3>
            <p className="muted">
              {"Titles, headings, schema and sitemap from day one."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Security"}
            </h3>
            <p className="muted">
              {"HTTPS, spam-protected forms, minimal plugins."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Tracking"}
            </h3>
            <p className="muted">
              {"Every form and WhatsApp click counted in GA4."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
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
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why companies pick DizitalGrow for their site"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Written for buyers"}
            </h3>
            <p className="muted">
              {"We write each page around the questions your buyers ask before they call."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Ready for ads and SEO"}
            </h3>
            <p className="muted">
              {"Landing pages, tracking and schema are ready when you start marketing."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Fast on any phone"}
            </h3>
            <p className="muted">
              {"Pages are tested on low-cost Android phones and slow networks."}
            </p>
          </div>
          <div className="card">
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
    <Detail
      title="Getting a business website right"
      items={[
        {
          title: "How many pages do you need?",
          text: "Most small companies start well with five to eight: home, one page for each main service, about, work, and contact. Add city pages or a blog later, when you have something useful to put on them."
        },
        {
          title: "What makes visitors call",
          text: "They need to know within seconds what you do, where you work and why they should believe you. Real photos, named services and a visible phone or WhatsApp button do more than animation."
        },
        {
          title: "Costs after launch",
          text: "Plan for the domain, hosting, email and small updates each year. We list these in the quote, so there is no surprise in month two.",
          link: {
            label: "See website development",
            href: "/services/web-development"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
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
    <ClosingCta
      title={"Want a site that brings in work?"}
      text={"Tell us about your business and buyers. We'll map the pages you need."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
