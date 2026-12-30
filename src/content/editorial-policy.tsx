// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function EditorialPolicyBody() {
  return (
    <>
    <section className="wrap stack g3 sx-top" style={{ paddingTop: "56px", paddingBottom: "56px" }}>
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <Link href="/blog">
          {"Blog"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Editorial policy"}
        </span>
      </nav>
      <h1>
        {"How we write and check our "}
        <span className="hl">
          {"guides"}
        </span>
      </h1>
      <p className="lead">
        {"We want every guide to be accurate and useful. These five rules say how."}
      </p>
    </section>
    <section className="wrap stack g4" style={{ paddingBottom: "96px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: "24px", border: "1px solid #E4E4E7", background: "#fff", padding: "32px" }}>
        <span style={{ font: "700 56px/1 var(--font-head)", color: "#0A0A0A" }}>
          {"1"}
        </span>
        <div className="stack g2">
          <h2 style={{ fontSize: "26px" }}>
            {"We start from the source"}
          </h2>
          <p className="muted">
            {"Each guide begins with official docs: Meta for Developers, Google Search Central, Next.js and W3C. No made-up numbers or copied filler."}
          </p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: "24px", border: "1px solid #E4E4E7", background: "#fff", padding: "32px" }}>
        <span style={{ font: "700 56px/1 var(--font-head)", color: "#0A0A0A" }}>
          {"2"}
        </span>
        <div className="stack g2">
          <h2 style={{ fontSize: "26px" }}>
            {"A practitioner checks it"}
          </h2>
          <p className="muted">
            {"Someone who writes code or runs ad budgets reviews the facts. Code is tested before it's published."}
          </p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: "24px", border: "1px solid #E4E4E7", background: "#fff", padding: "32px" }}>
        <span style={{ font: "700 56px/1 var(--font-head)", color: "#0A0A0A" }}>
          {"3"}
        </span>
        <div className="stack g2">
          <h2 style={{ fontSize: "26px" }}>
            {"AI helps, people decide"}
          </h2>
          <p className="muted">
            {"We use AI tools for drafts and research. A person checks every claim and signs off before it goes live."}
          </p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: "24px", border: "1px solid #E4E4E7", background: "#fff", padding: "32px" }}>
        <span style={{ font: "700 56px/1 var(--font-head)", color: "#0A0A0A" }}>
          {"4"}
        </span>
        <div className="stack g2">
          <h2 style={{ fontSize: "26px" }}>
            {"We update on a schedule"}
          </h2>
          <p className="muted">
            {"Platforms change often. We review guides regularly and show the date of the last update."}
          </p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: "24px", border: "1px solid #E4E4E7", background: "#fff", padding: "32px" }}>
        <span style={{ font: "700 56px/1 var(--font-head)", color: "#0A0A0A" }}>
          {"5"}
        </span>
        <div className="stack g2">
          <h2 style={{ fontSize: "26px" }}>
            {"We fix mistakes openly"}
          </h2>
          <p className="muted">
            {"If something is wrong, we correct it and note what changed."}
          </p>
        </div>
      </div>
      <div className="callout">
        <p style={{ color: "#0A0A0A" }}>
          <strong>
            {"Spotted an error?"}
          </strong>
          {" Email contact@dizitalgrow.in with the page link and we'll check it."}
        </p>
      </div>
    </section>
    </>
  );
}
