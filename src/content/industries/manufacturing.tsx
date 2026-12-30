// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Can buyers upload drawings with an RFQ?",
    "answer": "Yes. We add secure file upload for CAD and PDF files."
  },
  {
    "question": "Can data sheets be gated?",
    "answer": "Yes, optionally behind a short form so you know who downloaded."
  },
  {
    "question": "Do you support export markets?",
    "answer": "We can add language versions and country targeting."
  },
  {
    question: "How can a manufacturer get B2B leads online?",
    answer: "Publish clear product and process pages, make the RFQ form easy, and run search ads on specific product terms."
  },
  {
    question: "Our work is confidential. What can we show?",
    answer: "Machines, processes, materials and quality checks. You can describe a part's difficulty without naming the client."
  }
];

export default function ManufacturingBody() {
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
            {"Manufacturing"}
          </span>
        </nav>
        <h1>
          {"Websites that show your factory's real "}
          <span className="hl">
            {"scale"}
          </span>
        </h1>
        <p className="lead">
          {"For industrial manufacturers and B2B suppliers. Clear specs for procurement teams and enquiries worth quoting on."}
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
              {"factory.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Request a quotation"}
            </p>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Name"}
            </p>
            <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Phone"}
            </p>
            <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"What do you need?"}
            </p>
            <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
            <div className="ln lime" style={{ height: "40px", marginTop: "16px" }}></div>
          </div>
        </div>
      </div>
      </HeroStage>
    </section>
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <h2>
          {"What holds manufacturing businesses back"}
        </h2>
        <div className="grid4">
          <div className="card">
            <p>
              {"A big plant with a small-looking website"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Buyers want spec sheets you don't publish"}
            </p>
          </div>
          <div className="card">
            <p>
              {"RFQs arrive with half the details missing"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Export buyers can't find you on Google"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"What a manufacturing website needs"}
        </h2>
        <div className="grid2">
          <Tile>
            <h3>
              {"Spec catalogues"}
            </h3>
            <p className="muted">
              {"Capacities, tolerances, certifications and materials, organised."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"RFQ forms"}
            </h3>
            <p className="muted">
              {"Multi-step forms for volume, material and delivery needs."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Plant showcase"}
            </h3>
            <p className="muted">
              {"Photos and video walkthroughs of your floor."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Download vault"}
            </h3>
            <p className="muted">
              {"Data sheets, certificates and CAD files."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we help manufacturing teams"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Scoping"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Machines, certifications and target buyers."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Corporate site"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"A Next.js site that matches your real capability."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Catalogue"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Products with downloadable data sheets."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"RFQ routing"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Spam-proof forms sent to sales engineers."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why manufacturing teams choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Specs buyers can find"}
            </h3>
            <p className="muted">
              {"Searchable product pages with downloadable data sheets."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"RFQs reach the right engineer"}
            </h3>
            <p className="muted">
              {"Multi-step forms route each enquiry by product line."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Trust for export buyers"}
            </h3>
            <p className="muted">
              {"Certifications, capacity and plant details shown clearly."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="How industrial buyers choose a supplier"
      items={[
        {
          title: "They look before they call",
          text: "A purchase manager often shortlists suppliers from their websites. Machine list, capacity, tolerances, certifications and industries served decide who gets the enquiry."
        },
        {
          title: "One page per product or process",
          text: "Buyers search for the exact thing, such as CNC turned brass parts or powder coating in Coimbatore. A page for each one is easier to find than a single product list.",
          link: {
            label: "See SEO",
            href: "/services/seo-visibility"
          }
        },
        {
          title: "Move beyond trade directories",
          text: "Directories send the same enquiry to many sellers. Your own site and search ads bring buyers who are looking at you alone, and the enquiry goes straight to your team.",
          link: {
            label: "See Google Ads",
            href: "/services/google-ads"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Manufacturing questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/solutions/business-websites">
              {"Business websites"}
            </Link>
            <Link className="chip" href="/services/seo-visibility">
              {"SEO"}
            </Link>
            <Link className="chip" href="/services/google-ads">
              {"Google Ads"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Ready to look as big online as you are?"}
      text={"Tell us your products and buyers. We'll plan the catalogue and RFQ flow."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
