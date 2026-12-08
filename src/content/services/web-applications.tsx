// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "What is the difference between a web app and a website?",
    "answer": "A website mostly shares information. A web app lets people log in and do tasks, like booking, tracking or managing data."
  },
  {
    "question": "Can you build an MVP for my startup?",
    "answer": "Yes. We start with the smallest version that proves people want it, then grow it."
  },
  {
    "question": "Who owns the code?",
    "answer": "You do. The repository and accounts are in your name."
  },
  {
    "question": "Can it connect to tools we already use?",
    "answer": "Usually yes, through their APIs. We check each one during planning."
  }
];

export default function WebApplicationsBody({ guides }: { guides?: React.ReactNode }) {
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
          <Link href="/services">
            {"Services"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"Web application development"}
          </span>
        </nav>
        <span className="tag mono">
          {"Build · Web application development"}
        </span>
        <h1>
          {"Web apps built around how you "}
          <span className="hl">
            {"work"}
          </span>
        </h1>
        <p className="lead">
          {"Custom portals, dashboards and MVPs that replace spreadsheets, email chains and software that never quite fit."}
        </p>
        <div className="row g2" style={{ marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <a className="btn" href="https://wa.me/919187126193" target="_blank" rel="noopener noreferrer">
            {"Chat on WhatsApp"}
          </a>
        </div>
      </div>
      <div aria-hidden="true">
        <div className="mock">
          <div className="bar3">
            <i></i>
            <i></i>
            <i></i>
            <span>
              {"app.yourbusiness.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "14px" }}>
              <div style={{ borderRight: "1px solid #E4E4E7", paddingRight: "10px" }}>
                <div className="ln ink" style={{ width: "90%" }}></div>
                <div className="ln" style={{ width: "82%" }}></div>
                <div className="ln" style={{ width: "74%" }}></div>
                <div className="ln" style={{ width: "66%" }}></div>
                <div className="ln" style={{ width: "58%" }}></div>
                <div className="ln" style={{ width: "50%" }}></div>
              </div>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0 0 10px" }}>
                  {"Jobs this week"}
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px", marginBottom: "12px" }}>
                  <div style={{ border: "1px solid #E4E4E7", padding: "8px", background: "#D5FF40" }}>
                    <div className="ln ink" style={{ width: "40%", margin: "0 0 6px" }}></div>
                    <div className="ln" style={{ width: "70%", margin: "0" }}></div>
                  </div>
                  <div style={{ border: "1px solid #E4E4E7", padding: "8px", background: "#fff" }}>
                    <div className="ln ink" style={{ width: "40%", margin: "0 0 6px" }}></div>
                    <div className="ln" style={{ width: "70%", margin: "0" }}></div>
                  </div>
                  <div style={{ border: "1px solid #E4E4E7", padding: "8px", background: "#fff" }}>
                    <div className="ln ink" style={{ width: "40%", margin: "0 0 6px" }}></div>
                    <div className="ln" style={{ width: "70%", margin: "0" }}></div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0" }}></div>
                  <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"What goes wrong"}
          </p>
          <h2>
            {"Signs your team has outgrown spreadsheets"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Work lives in spreadsheets"}
            </h3>
            <p className="muted">
              {"Copies go out of date and mistakes slip in."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Off-the-shelf tools don't fit"}
            </h3>
            <p className="muted">
              {"You bend your process to suit the software."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Clients chase you for updates"}
            </h3>
            <p className="muted">
              {"No self-service place to see status or files."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"An idea with no product yet"}
            </h3>
            <p className="muted">
              {"You need an MVP to test the market fast."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"What you get"}
          </p>
          <h2>
            {"What we build into your web app"}
          </h2>
        </div>
        <div className="grid4">
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"01"}
            </span>
            <h3>
              {"Secure logins with roles"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Staff, clients and admins each see only what they should."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"02"}
            </span>
            <h3>
              {"Automatic alerts"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Status updates go out without anyone typing them."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"03"}
            </span>
            <h3>
              {"Live dashboards"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Your key numbers on one screen, always current."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"04"}
            </span>
            <h3>
              {"Room to grow"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Built to handle more users without a rebuild."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"Who it's for"}
          </p>
          <h2>
            {"Teams that get the most from a custom app"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 01"}
            </p>
            <h3>
              {"Startups"}
            </h3>
            <p className="muted">
              {"Founders who need an MVP with clean code."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 02"}
            </p>
            <h3>
              {"B2B service firms"}
            </h3>
            <p className="muted">
              {"Agencies and consultancies that want a client portal."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 03"}
            </p>
            <h3>
              {"Operating businesses"}
            </h3>
            <p className="muted">
              {"Teams that want to automate back-office work."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"How we do it"}
          </p>
          <h2>
            {"How a web app project runs"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Map the workflow"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Users, roles, data and every screen, on paper first."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Design the screens"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Clickable mockups you approve before code."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Build in sprints"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Working features every few weeks, not one big reveal."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Launch and support"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Deploy, train your team, then fix and improve."}
            </p>
          </div>
        </div>
        <Link className="btn" href="/process" style={{ width: "fit-content" }}>
          {"See the full process →"}
        </Link>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why choose DizitalGrow for web application development"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"We map your workflow first"}
            </h3>
            <p className="muted">
              {"We sit with the people who will use the app before designing a single screen."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Secure from day one"}
            </h3>
            <p className="muted">
              {"Role-based logins, backups and audit logs come as standard."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Small first release"}
            </h3>
            <p className="muted">
              {"We launch the core feature quickly, then add the rest based on real use."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"You own the code"}
            </h3>
            <p className="muted">
              {"The repository and hosting stay in your name."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"FAQ"}
          </p>
          <h2>
            {"Questions about custom web apps"}
          </h2>
          <p className="muted">
            {"Short answers. Ask us on WhatsApp for the long ones."}
          </p>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec sm sand">
      <div className="wrap stack g4">
        <h2>
          {"Other ways to extend your app"}
        </h2>
        <div className="grid3">
          <Link className="card" href="/services/mobile-apps">
            <h3>
              {"Mobile apps"}
            </h3>
            <p className="muted">
              {"Take it to phones too."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/saas-development">
            <h3>
              {"SaaS development"}
            </h3>
            <p className="muted">
              {"Turn it into a product you sell."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/services/conversion-tracking">
            <h3>
              {"Conversion tracking"}
            </h3>
            <p className="muted">
              {"Measure sign-ups and usage."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Got a process that needs its own software?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Walk us through how your team works today. We'll sketch the app that fits it."}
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
