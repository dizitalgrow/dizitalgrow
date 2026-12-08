// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function CareerStudentsBody() {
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
          {"Career and students"}
        </span>
      </nav>
      <h1>
        {"Free LinkedIn, resume and portfolio "}
        <span className="hl">
          {"tools"}
        </span>
      </h1>
      <p className="lead">
        {"Write a sharper LinkedIn profile and resume, and plan portfolio case studies that show your impact."}
      </p>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/tools/linkedin-headline-generator">
          <span className="num">
            {"01"}
          </span>
          <h3>
            {"LinkedIn headline generator"}
          </h3>
          <p className="muted">
            {"Your headline is the first thing recruiters and clients see."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/linkedin-about-builder">
          <span className="num">
            {"02"}
          </span>
          <h3>
            {"LinkedIn about builder"}
          </h3>
          <p className="muted">
            {"Turn your story, wins and next step into an About section people actually read.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/resume-summary-builder">
          <span className="num">
            {"03"}
          </span>
          <h3>
            {"Resume summary builder"}
          </h3>
          <p className="muted">
            {"Write a 3 to 4 sentence summary that catches a recruiter's eye and passes ATS keyword checks.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/portfolio-content-planner">
          <span className="num">
            {"04"}
          </span>
          <h3>
            {"Portfolio content planner"}
          </h3>
          <p className="muted">
            {"Plan each project as a story: the problem, your approach and the result.."}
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
            {"More free tools beyond career and students"}
          </h2>
          <div className="row g1">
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
