// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function MarketingSeoBody() {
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
          {"Marketing and SEO"}
        </span>
      </nav>
      <h1>
        {"Free SEO and campaign link "}
        <span className="hl">
          {"tools"}
        </span>
      </h1>
      <p className="lead">
        {"Preview how pages look on Google and social apps, and build links that track every campaign."}
      </p>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/tools/meta-title-generator">
          <span className="num">
            {"01"}
          </span>
          <h3>
            {"Meta title generator"}
          </h3>
          <p className="muted">
            {"Write page titles that fit Google's limit, with a live pixel counter so nothing gets cut off.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/serp-preview">
          <span className="num">
            {"02"}
          </span>
          <h3>
            {"SERP preview"}
          </h3>
          <p className="muted">
            {"See how your page looks on Google desktop and mobile before you publish.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/utm-builder">
          <span className="num">
            {"03"}
          </span>
          <h3>
            {"UTM builder"}
          </h3>
          <p className="muted">
            {"Build tracking links that show up correctly in GA4, with clean encoding and naming.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/slug-generator">
          <span className="num">
            {"04"}
          </span>
          <h3>
            {"Slug generator"}
          </h3>
          <p className="muted">
            {"Turn a title into a short, clean, lowercase URL slug.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/open-graph-preview">
          <span className="num">
            {"05"}
          </span>
          <h3>
            {"Open Graph preview"}
          </h3>
          <p className="muted">
            {"See how your link will look when shared on Facebook, LinkedIn, X and WhatsApp.."}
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
            {"More free tools beyond marketing and seo"}
          </h2>
          <div className="row g1">
            <Link className="chip" href="/tools/career-students">
              {"Career and students"}
            </Link>
            <Link className="chip" href="/tools/business-freelancers">
              {"Business and freelancers"}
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
