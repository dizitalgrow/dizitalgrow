// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function BusinessFreelancersBody() {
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
          {"Business and freelancers"}
        </span>
      </nav>
      <h1>
        {"Free pricing, invoice and quotation "}
        <span className="hl">
          {"tools"}
        </span>
      </h1>
      <p className="lead">
        {"Work out what to charge, then send clean invoices and quotes your clients can trust."}
      </p>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/tools/freelance-rate-calculator">
          <span className="num">
            {"01"}
          </span>
          <h3>
            {"Freelance rate calculator"}
          </h3>
          <p className="muted">
            {"Most freelancers undercharge."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/service-pricing-calculator">
          <span className="num">
            {"02"}
          </span>
          <h3>
            {"Service pricing calculator"}
          </h3>
          <p className="muted">
            {"Price a fixed project with confidence: hours, costs, overhead, margin and a buffer for scope creep.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/invoice-generator">
          <span className="num">
            {"03"}
          </span>
          <h3>
            {"Invoice generator"}
          </h3>
          <p className="muted">
            {"Make a clean, print-ready invoice with GST, discounts and payment details, right in your browser.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/quotation-generator">
          <span className="num">
            {"04"}
          </span>
          <h3>
            {"Quotation generator"}
          </h3>
          <p className="muted">
            {"Send a professional quote with phases, deliverables, validity and payment milestones.."}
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
            {"More free tools beyond business and freelancers"}
          </h2>
          <div className="row g1">
            <Link className="chip" href="/tools/career-students">
              {"Career and students"}
            </Link>
            <Link className="chip" href="/tools/marketing-seo">
              {"Marketing and SEO"}
            </Link>
            <Link className="chip" href="/tools/creators-social-media">
              {"Creators and social media"}
            </Link>
            <Link className="chip" href="/tools/developer-utilities">
              {"Developer utilities"}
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
