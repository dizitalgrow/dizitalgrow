// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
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
  }
];

export default function WebApplicationsBody() {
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
        <span className="tag mono">
          {"Solution 08 · Business software"}
        </span>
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
    </section>
    <section className="sec sand">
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
          <p className="mono muted">
            {"Why it pays off"}
          </p>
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
              <span className="num">
                {"01"}
              </span>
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
              <span className="num">
                {"02"}
              </span>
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
              <span className="num">
                {"03"}
              </span>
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
              <span className="num">
                {"04"}
              </span>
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
              <span className="num">
                {"05"}
              </span>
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
    <section className="sec ink">
      <div className="wrap stack g5">
        <h2>
          {"Included in every web application"}
        </h2>
        <div className="grid4">
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Tables"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Sorting, filters and pagination for busy teams."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Live updates"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Changes show instantly for everyone."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Access control"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Each person sees only their data."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Backups"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Automatic backups and audit trails."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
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
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why build your web application with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Built around your process"}
            </h3>
            <p className="muted">
              {"We copy how your team works today, then remove the slow steps."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Access for the right people"}
            </h3>
            <p className="muted">
              {"Staff, managers and clients each see only what they need."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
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
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"FAQ"}
          </p>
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
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Tired of running on spreadsheets?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Show us your current process. We'll sketch the app that replaces it."}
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
