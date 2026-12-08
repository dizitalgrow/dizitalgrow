// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function CreatorsSocialMediaBody() {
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
          {"Creators and social media"}
        </span>
      </nav>
      <h1>
        {"Free tools for Instagram and YouTube "}
        <span className="hl">
          {"creators"}
        </span>
      </h1>
      <p className="lead">
        {"Format captions and bios properly, write better descriptions and plan a week of posts."}
      </p>
    </section>
    <section className="sec sm sand">
      <div className="wrap grid3">
        <Link className="card" href="/tools/instagram-bio-generator">
          <span className="num">
            {"01"}
          </span>
          <h3>
            {"Instagram bio generator"}
          </h3>
          <p className="muted">
            {"You get 150 characters."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/caption-formatter">
          <span className="num">
            {"02"}
          </span>
          <h3>
            {"Caption formatter"}
          </h3>
          <p className="muted">
            {"Keep paragraph spacing in your captions so they don't turn into one wall of text.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/youtube-description-builder">
          <span className="num">
            {"03"}
          </span>
          <h3>
            {"YouTube description builder"}
          </h3>
          <p className="muted">
            {"Write a full description with summary, chapters and links that helps search and sends viewers to your site.."}
          </p>
          <span className="more">
            {"Open tool →"}
          </span>
        </Link>
        <Link className="card" href="/tools/social-media-content-calendar">
          <span className="num">
            {"04"}
          </span>
          <h3>
            {"Content calendar"}
          </h3>
          <p className="muted">
            {"Get a balanced 7-day plan: teaching posts, proof, behind-the-scenes and offers.."}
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
            {"More free tools beyond creators and social media"}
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
