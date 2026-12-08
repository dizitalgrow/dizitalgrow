// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function EverydayCalculatorsBody() {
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
          {"Everyday calculators"}
        </span>
      </nav>
      <span className="tag mono">
        {"Category template"}
      </span>
      <h1>
        {"Free GST, discount and percentage "}
        <span className="hl">
          {"calculators"}
        </span>
      </h1>
      <p className="lead">
        {"Quick sums for Indian businesses and shoppers, with every step shown so you can check the working."}
      </p>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/tools/percentage-calculator">
          <h3>
            {"Percentage calculator"}
          </h3>
          <p className="muted">
            {"Find X% of a number, a change between two numbers, and more."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/gst-calculator" style={{ background: "#D5FF40" }}>
          <h3>
            {"GST calculator"}
          </h3>
          <p style={{ fontSize: "15px" }}>
            {"Add or remove GST with a CGST and SGST split."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/discount-calculator">
          <h3>
            {"Discount calculator"}
          </h3>
          <p className="muted">
            {"Sale price, savings and the real discount on stacked offers."}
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
            {"More free tools beyond calculators"}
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
            <Link className="chip" href="/tools/developer-utilities">
              {"Developer utilities"}
            </Link>
          </div>
        </div>
        <Link className="card" href="/solutions/business-websites">
          <p className="mono muted">
            {"From the people who made these"}
          </p>
          <h3>
            {"Want a calculator on your own website?"}
          </h3>
          <p className="muted">
            {"Quote calculators and price estimators turn visitors into leads."}
          </p>
          <span className="more">
            {"See custom web apps →"}
          </span>
        </Link>
      </div>
    </section>
    </>
  );
}
