// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function DeveloperUtilitiesBody() {
  return (
    <>
    <section className="wrap stack g3" style={{ paddingTop: "56px", paddingBottom: "64px" }}>
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <Link href="/tools">
          {"Free tools"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Developer utilities"}
        </span>
      </nav>
      <h1>
        {"Free JSON, CSS and QR code "}
        <span className="hl">
          {"tools"}
        </span>
      </h1>
      <p className="lead">
        {"Format JSON, design gradients and shadows, and make QR codes, all inside your browser."}
      </p>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/tools/json-formatter">
          <span className="num">
            {"01"}
          </span>
          <h3>
            {"JSON formatter"}
          </h3>
          <p className="muted">
            {"Format messy JSON, minify it, and spot the exact line of any syntax error.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/css-gradient-generator">
          <span className="num">
            {"02"}
          </span>
          <h3>
            {"CSS gradient generator"}
          </h3>
          <p className="muted">
            {"Design linear and radial gradients visually and copy clean CSS.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/box-shadow-generator">
          <span className="num">
            {"03"}
          </span>
          <h3>
            {"Box shadow generator"}
          </h3>
          <p className="muted">
            {"Set offset, blur, spread and opacity visually, then copy the CSS.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/qr-code-generator">
          <span className="num">
            {"04"}
          </span>
          <h3>
            {"QR code generator"}
          </h3>
          <p className="muted">
            {"Make high-contrast QR codes for links, WhatsApp, menus or Wi-Fi."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"More free tools beyond developer utilities"}
          </h2>
          <div className="row g1">
            <Link className="chip" href="/tools/career-students">
              {"Career and students"}
            </Link>
            <Link className="chip" href="/tools/business-freelancers">
              {"Business and freelancers"}
            </Link>
            <Link className="chip" href="/tools/marketing-seo">
              {"Marketing and SEO"}
            </Link>
            <Link className="chip" href="/tools/creators-social-media">
              {"Creators and social media"}
            </Link>
            <Link className="chip" href="/tools/everyday-calculators">
              {"Everyday calculators"}
            </Link>
          </div>
        </div>
        <Link className="card" href="/solutions/web-applications">
          <p className="mono muted">
            {"Custom tools"}
          </p>
          <h3>
            {"Want a tool like this for your business?"}
          </h3>
          <p className="muted">
            {"We build calculators, quote engines and portals that fit your workflow."}
          </p>
          <span className="more">
            {"See web applications →"}
          </span>
        </Link>
      </div>
    </section>
    </>
  );
}
