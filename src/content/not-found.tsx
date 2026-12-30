// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function NotFoundBody() {
  return (
    <>
    <section className="wrap sx-top" style={{ paddingTop: "96px", paddingBottom: "120px" }}>
      <div className="split">
        <div className="stack g3">
          <h1>
            {"This page took a "}
            <span className="hl">
              {"wrong turn."}
            </span>
          </h1>
          <p className="lead">
            {"The link may be old or mistyped. Try one of these instead."}
          </p>
          <div className="row g2">
            <Link className="btn p" href="/">
              {"Go to the homepage"}
            </Link>
            <Link className="btn" href="/blog">
              {"Read the blog"}
            </Link>
          </div>
        </div>
        <div className="links">
          <Link className="card" href="/services">
            <h3>
              {"Services"}
            </h3>
          </Link>
          <Link className="card" href="/tools">
            <h3>
              {"Free tools"}
            </h3>
          </Link>
          <Link className="card" href="/contact">
            <h3>
              {"Contact us"}
            </h3>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}
