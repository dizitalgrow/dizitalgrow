// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Will big images slow my site?",
    "answer": "No. Images are resized and compressed automatically for each screen."
  },
  {
    question: "Do I need a website if I have LinkedIn?",
    answer: "LinkedIn helps people find you there. A website gives you a home of your own that no platform can change."
  },
  {
    "question": "Can I add projects and articles myself?",
    "answer": "Yes, through a simple CMS with image upload."
  },
  {
    "question": "Can it have a dark mode?",
    "answer": "Yes, with contrast checked for your photos in both modes."
  },
  {
    question: "How much does a personal or portfolio website cost?",
    answer: "The number of page layouts decides it, plus any galleries, articles or booking. We quote after seeing what you want to show."
  },
  {
    question: "Can I protect client work with a password?",
    answer: "Yes. We can put selected projects behind a password you share."
  }
];

export default function PortfolioWebsitesBody() {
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
            {"Personal and portfolio websites"}
          </span>
        </nav>
        <h1>
          {"A website for your name and "}
          <span className="hl">
            {"your work"}
          </span>
        </h1>
        <p className="lead">
          {"For consultants, founders, designers and studios who want people to find them, trust them and get in touch."}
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
      <HeroStage>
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
      </HeroStage>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <h2>
          {"Who these websites are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Architects and designers"}
            </h3>
            <p className="muted">
              {"Big, sharp photos that still load quickly."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Consultants, founders and creators"}
            </h3>
            <p className="muted">
              {"One home for your ideas, services, talks and press, found under your own name."}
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
          <h2>
            {"What your website gives you"}
          </h2>
          <ul className="list">
            <li>
              {"People find you when they search your name"}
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
    <section className="sec ink sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"Included in every website"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Images"}
            </h3>
            <p className="muted">
              {"Auto-converted to WebP and AVIF, no layout jumps."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Filters"}
            </h3>
            <p className="muted">
              {"Sort projects by type without reloading."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Viewer"}
            </h3>
            <p className="muted">
              {"Lightbox with keyboard navigation."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Search"}
            </h3>
            <p className="muted">
              {"Person and project markup that links your name to your work."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we build it"}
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
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build it with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Images that load fast"}
            </h3>
            <p className="muted">
              {"Large photos are compressed and lazy-loaded without losing quality."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Projects told as stories"}
            </h3>
            <p className="muted">
              {"Each case shows the brief, your thinking and the result."}
            </p>
          </div>
          <div className="card">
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
    <Detail
      title="Advice before you build"
      items={[
        {
          title: "Personal site or portfolio?",
          text: "If clients buy your advice, lead with who you help and what you know. If they judge your past work, lead with projects. The same site can do both, but one has to come first."
        },
        {
          title: "Show fewer projects, explained better",
          text: "Three to six projects with a short story each work harder than thirty thumbnails. Say what the client needed, what you did and what changed.",
          link: {
            label: "Plan a case study",
            href: "/tools/portfolio-content-planner"
          }
        },
        {
          title: "Help the right client find you",
          text: "Someone looking for an interior designer in Jaipur searches for the service and the city, not your studio name. Give each service its own page and name the places you work in."
        },
        {
          title: "Website or Behance and Instagram?",
          text: "Use both. Platforms help people discover you. Your own site lets you control the order, tell the whole story and receive the enquiry directly."
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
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
    <ClosingCta
      title={"Show your work the way it deserves."}
      text={"Send us three projects you're proudest of. We'll design the site around them."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
