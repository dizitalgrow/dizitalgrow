// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { ContactForm } from "@/features/contact/components/ContactForm";

export default function ContactBody() {
  return (
    <>
    <section className="wrap stack g3" style={{ paddingTop: "56px", paddingBottom: "56px" }}>
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Contact"}
        </span>
      </nav>
      <h1>
        {"Tell us what you want to "}
        <span className="hl">
          {"grow"}
        </span>
      </h1>
      <p className="lead">
        {"Starting out or already selling, tell us what you need. You get honest advice, a clear scope and no pushy follow-ups."}
      </p>
    </section>
    <section className="wrap" style={{ paddingBottom: "96px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "48px", alignItems: "start" }}>
        <div style={{ border: "1px solid #E4E4E7", background: "#fff", padding: "40px" }}>
          <ContactForm />
        </div>
        <div className="stack g4">
          <div className="stack g2">
            <h2 style={{ fontSize: "28px" }}>
              {"Rather talk directly?"}
            </h2>
          </div>
          <a className="card" href="https://wa.me/919187126193" target="_blank" rel="noopener noreferrer" style={{ background: "#D5FF40" }}>
            <p className="mono">
              {"Fastest"}
            </p>
            <h3>
              {"WhatsApp +91 91871 26193"}
            </h3>
            <p style={{ fontSize: "15px" }}>
              {"Chat only. Quick questions and first scoping."}
            </p>
          </a>
          <a className="card" href="mailto:contact@dizitalgrow.in">
            <p className="mono muted">
              {"Email"}
            </p>
            <h3>
              {"contact@dizitalgrow.in"}
            </h3>
            <p className="muted">
              {"Detailed briefs and formal RFPs."}
            </p>
          </a>
          <a className="card" href="https://www.instagram.com/dizitalgrow/" target="_blank" rel="noopener noreferrer">
            <p className="mono muted">
              {"Instagram"}
            </p>
            <h3>
              {"@dizitalgrow"}
            </h3>
            <p className="muted">
              {"Breakdowns, updates and tips."}
            </p>
          </a>
          <div className="card" style={{ background: "#F7F7F7" }}>
            <p className="mono muted">
              {"How we meet"}
            </p>
            <h3>
              {"Video call, phone or WhatsApp"}
            </h3>
            <p className="muted">
              {"Most projects run fully online, so you never need to visit an office."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"What happens after you send it"}
        </h2>
        <div className="grid3">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"We read it"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"We look at your site or idea to understand the need."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"We reply with advice"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Within one business day: honest feedback and next steps."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"You decide"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"No chasing. Take your time and choose what fits."}
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
