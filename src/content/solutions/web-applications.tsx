// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Will my team find it easy?",
    "answer": "Yes. We use your team's own words and steps, so it feels familiar."
  },
  {
    "question": "Can it connect to our accounting or CRM?",
    "answer": "Usually yes, through their APIs."
  },
  {
    "question": "Does it work on tablets and phones?",
    "answer": "Yes. Layouts adapt for supervisors and field staff."
  },
  {
    question: "How long does a web app take to build?",
    answer: "The number of screens and connected systems decides it. You see working parts every few weeks, with dates agreed in the plan."
  },
  {
    question: "Can we start with one team or branch?",
    answer: "Yes, and we recommend it. A small first group finds problems early, before everyone depends on the app."
  }
];

export default function WebApplicationsBody() {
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
            {"Web applications"}
          </span>
        </nav>
        <h1>
          {"Business software that fits how your team "}
          <span className="hl">
            {"works"}
          </span>
        </h1>
        <p className="lead">
          {"Client portals, internal dashboards and automated workflows that replace scattered spreadsheets."}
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
              {"ops.yourbusiness.in"}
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
                  {"Open jobs"}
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
      </HeroStage>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <h2>
          {"Who web applications are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Service firms"}
            </h3>
            <p className="muted">
              {"One system instead of many spreadsheets."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Client-facing practices"}
            </h3>
            <p className="muted">
              {"Secure portals for files, milestones and updates."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Field and logistics teams"}
            </h3>
            <p className="muted">
              {"Scheduling and job dispatch in real time."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"What web applications give you"}
          </h2>
          <ul className="list">
            <li>
              {"Hours of manual entry gone"}
            </li>
            <li>
              {"Clients see progress any time"}
            </li>
            <li>
              {"Your tools connected in one place"}
            </li>
            <li>
              {"Grows with your team and volume"}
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
                  {"Login"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Role-based access with secure sessions."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Dashboard"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Key numbers, active jobs and pending actions."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Records"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Tables, filters, uploads and audit logs."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Reports"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Exportable charts and summaries."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Settings"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Permissions and integrations."}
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
          {"Included in every web application"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Tables"}
            </h3>
            <p className="muted">
              {"Sorting, filters and pagination for busy teams."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Live updates"}
            </h3>
            <p className="muted">
              {"Changes show instantly for everyone."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Access control"}
            </h3>
            <p className="muted">
              {"Each person sees only their data."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Backups"}
            </h3>
            <p className="muted">
              {"Automatic backups and audit trails."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we build your web application"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Map the workflow"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Steps, approvals and bottlenecks."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Design data and APIs"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Clean database and endpoints."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Build the screens"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Fast React interfaces."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Test security"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Permission checks before launch."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build your web application with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Built around your process"}
            </h3>
            <p className="muted">
              {"We copy how your team works today, then remove the slow steps."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Access for the right people"}
            </h3>
            <p className="muted">
              {"Staff, managers and clients each see only what they need."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Reports without spreadsheets"}
            </h3>
            <p className="muted">
              {"Live dashboards replace the weekly copy-paste."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      title="Common web apps businesses ask for"
      items={[
        {
          title: "Client portals",
          text: "Customers log in to see progress, files, invoices and messages. Your team answers fewer \"any update?\" calls and everything is in one place."
        },
        {
          title: "Internal dashboards and job tracking",
          text: "Orders, visits or cases move through clear stages, each with an owner and a date. Managers see what is late without asking around."
        },
        {
          title: "Quote and price calculators",
          text: "A calculator on your site gives a price range, collects the enquiry and saves your team the first round of questions.",
          link: {
            label: "Try our free calculators",
            href: "/tools"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Web applications questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Services inside this solution"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/web-applications">
              {"Web applications"}
            </Link>
            <Link className="chip" href="/services/mobile-apps">
              {"Mobile apps"}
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
      title={"Tired of running on spreadsheets?"}
      text={"Show us your current process. We'll sketch the app that replaces it."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
