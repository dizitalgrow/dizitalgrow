// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How do you filter out fake leads?",
    "answer": "Multi-step forms with qualifying questions, plus WhatsApp verification before the lead reaches sales."
  },
  {
    "question": "Can each project have its own page?",
    "answer": "Yes. Each launch gets a focused landing page and its own tracking."
  },
  {
    "question": "Do you follow RERA display rules?",
    "answer": "We show RERA numbers and disclaimers where your project needs them."
  },
  {
    question: "Which ads work best for real estate?",
    answer: "Meta Ads help people discover a project. Google Search reaches people already looking in that location. Many launches use both."
  },
  {
    question: "What does a real estate landing page need?",
    answer: "Price range, plans, location, photos marked as real or artist's impression, the RERA number and a short enquiry form."
  }
];

export default function RealEstateBody() {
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
          <Link href="/industries">
            {"Industries"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"Real estate"}
          </span>
        </nav>
        <h1>
          {"Websites and ads that book real "}
          <span className="hl">
            {"site visits"}
          </span>
        </h1>
        <p className="lead">
          {"For developers, brokers and architecture studios. Fewer junk leads, more buyers who actually turn up."}
        </p>
        <div className="row g2">
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <Link className="btn" href="/work">
            {"See our concept builds"}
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
              {"project.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 26px/1.1 var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"3 BHK homes near the metro"}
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
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <h2>
          {"What holds real estate businesses back"}
        </h2>
        <div className="grid4">
          <div className="card">
            <p>
              {"Ad leads who never pick up the phone"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Heavy renders slowing pages on mobile"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Buyers can't compare units easily"}
            </p>
          </div>
          <div className="card">
            <p>
              {"No link between ad spend and site visits"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"What a real estate website needs"}
        </h2>
        <div className="grid2">
          <Tile>
            <h3>
              {"Project landing pages"}
            </h3>
            <p className="muted">
              {"One page per launch, built to book site visits."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Floor plans and layouts"}
            </h3>
            <p className="muted">
              {"Zoomable plans for 2 BHK, 3 BHK and villas, with pricing."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Targeted lead campaigns"}
            </h3>
            <p className="muted">
              {"Meta and Google ads aimed at serious buyers."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Site visit tracking"}
            </h3>
            <p className="muted">
              {"Server-side events that tell ads which leads visited."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we help real estate teams"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Positioning"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"USPs, price bands and location strengths."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Pre-launch pages"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Fast pages for mobile ad clicks."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Campaigns"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Search and Meta ads with hook testing."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Lead quality"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"CAPI feeds qualified visits back to the ads."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why real estate teams choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"A page for every project"}
            </h3>
            <p className="muted">
              {"Each project gets its own landing page, floor plans and lead form."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Leads checked fast"}
            </h3>
            <p className="muted">
              {"Leads reach your sales team on WhatsApp within seconds."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Site visits tracked"}
            </h3>
            <p className="muted">
              {"We track which ads bring site visits, not only form fills."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Real estate marketing that brings serious buyers"
      items={[
        {
          title: "Fewer leads, better leads",
          text: "A form that asks for budget, preferred location and time to buy will bring in fewer names. Your sales team will reach more of them, and the cost per site visit usually tells a clearer story than cost per lead."
        },
        {
          title: "Reply within minutes",
          text: "People enquire about several projects at once. Leads should reach your team on WhatsApp straight away, with the project name and the ad they came from.",
          link: {
            label: "See Meta Ads",
            href: "/services/meta-ads"
          }
        },
        {
          title: "Show the facts buyers ask for",
          text: "Price range, carpet area, floor plans, possession date, distance to real landmarks and the RERA number. Hiding these only creates calls that go nowhere."
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Real estate questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/solutions/landing-pages">
              {"Landing pages"}
            </Link>
            <Link className="chip" href="/services/meta-ads">
              {"Meta Ads"}
            </Link>
            <Link className="chip" href="/meta-capi">
              {"Meta CAPI"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Launching a project?"}
      text={"Share the location, units and price band. We'll plan the pre-launch page and campaign."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
