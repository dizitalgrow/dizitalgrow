// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function NotFoundBody() {
  return (
    <>
    <section className="wrap" style={{ paddingTop: "96px", paddingBottom: "120px" }}>
      <div className="split">
        <div className="stack g3">
          <span className="tag mono">
            {"Error 404"}
          </span>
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
        <div className="stack g2">
          <Link className="card" href="/services" style={{ padding: "20px" }}>
            <h3>
              {"Services"}
            </h3>
          </Link>
          <Link className="card" href="/tools" style={{ padding: "20px" }}>
            <h3>
              {"Free tools"}
            </h3>
          </Link>
          <Link className="card" href="/contact" style={{ padding: "20px" }}>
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
