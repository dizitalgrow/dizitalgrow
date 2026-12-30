// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function PrivacyPolicyBody() {
  return (
    <>
    <section className="wrap stack g3 sx-top" style={{ paddingTop: "56px", paddingBottom: "48px" }}>
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Privacy policy"}
        </span>
      </nav>
      <h1>
        {"Privacy "}
        <span className="hl">
          {"policy"}
        </span>
      </h1>
      <p className="mono muted">
        {"Last updated: October 2026"}
      </p>
    </section>
    <section className="wrap" style={{ paddingBottom: "96px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
      <aside className="toc" style={{ flex: "1 1 240px" }}>
        <p className="mono" style={{ marginBottom: "12px" }}>
          {"On this page"}
        </p>
        <a href="#l0">
          {"1. Information we collect"}
        </a>
        <a href="#l1">
          {"2. How we use it"}
        </a>
        <a href="#l2">
          {"3. Cookies and analytics"}
        </a>
        <a href="#l3">
          {"4. Third-party services"}
        </a>
        <a href="#l4">
          {"5. Keeping data and your rights"}
        </a>
        <a href="#l5">
          {"6. Contact"}
        </a>
        <Link href="/terms" style={{ marginTop: "12px", borderTop: "1px solid #E4E4E7", paddingTop: "12px" }}>
          {"Terms of service →"}
        </Link>
      </aside>
      <div className="prose" style={{ flex: "999 1 560px", minWidth: "0" }}>
        <div className="callout">
          <p className="mono" style={{ marginBottom: "6px" }}>
            {"In short"}
          </p>
          <p style={{ margin: "0", color: "#0A0A0A" }}>
            {"We only collect what you send us or what basic analytics records. We use it to reply and do your project. We never sell it, and you can ask us to delete it."}
          </p>
        </div>
        <h2 id="l0">
          {"1. Information we collect"}
        </h2>
        <p>
          {"Your name, email, phone or WhatsApp, business name, needs and budget when you contact us. Basic usage data through analytics."}
        </p>
        <h2 id="l1">
          {"2. How we use it"}
        </h2>
        <p>
          {"To review your needs, send proposals, deliver contracted work and keep in touch about your project."}
        </p>
        <h2 id="l2">
          {"3. Cookies and analytics"}
        </h2>
        <p>
          {"We use a small set of performance cookies and tags such as Google Analytics 4. You can block or delete cookies in your browser at any time."}
        </p>
        <h2 id="l3">
          {"4. Third-party services"}
        </h2>
        <p>
          {"Trusted providers help us run the site: Vercel for hosting, Sanity for blog content, and email routing services."}
        </p>
        <h2 id="l4">
          {"5. Keeping data and your rights"}
        </h2>
        <p>
          {"We keep enquiries only as long as needed. You can ask to see, correct or delete your data by emailing us."}
        </p>
        <h2 id="l5">
          {"6. Contact"}
        </h2>
        <p>
          {"Privacy questions or deletion requests: contact@dizitalgrow.in"}
        </p>
        <p className="mono muted" style={{ marginTop: "32px" }}>
          {"Plain-language summaries shown. Full legal wording stays as on the live page."}
        </p>
      </div>
    </section>
    </>
  );
}
