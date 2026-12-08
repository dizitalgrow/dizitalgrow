// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";

export default function WorkBody() {
  return (
    <>
    <section className="wrap stack g3" style={{ paddingTop: "56px", paddingBottom: "56px" }}>
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Work"}
        </span>
      </nav>
      <h1>
        {"How we would "}
        <span className="hl">
          {"build it"}
        </span>
      </h1>
      <p className="lead">
        {"These are concept projects. They show how we plan and build for common business problems. They are not client case studies, and we label them that way."}
      </p>
      <div className="callout" style={{ maxWidth: "760px" }}>
        <p style={{ color: "#0A0A0A" }}>
          <strong>
            {"Our honesty rule:"}
          </strong>
          {" real client work appears here only with the client's permission and real numbers."}
        </p>
      </div>
    </section>
    <section className="wrap stack g5" style={{ paddingBottom: "96px" }}>
      <article style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
        <div className="row g2" style={{ justifyContent: "space-between", padding: "16px 24px", borderBottom: "1px solid #E4E4E7", background: "#F7F7F7" }}>
          <span className="mono">
            {"Concept 1 · Healthcare"}
          </span>
          <span className="chip l">
            {"Concept demonstration"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "32px", padding: "32px" }}>
          <div className="stack g3">
            <h2 style={{ fontSize: "30px" }}>
              {"Patient portal for a diagnostic centre"}
            </h2>
            <div>
              <p className="mono muted">
                {"The problem"}
              </p>
              <p>
                {"Patients walked in because the old site was slow and hard to use on phones."}
              </p>
            </div>
            <div>
              <p className="mono muted">
                {"Our approach"}
              </p>
              <p>
                {"A fast Next.js app with a searchable test catalogue, WhatsApp booking for home sample collection, and local Google search ads."}
              </p>
            </div>
            <div className="row g1">
              <span className="chip">
                {"Next.js"}
              </span>
              <span className="chip">
                {"Tailwind CSS"}
              </span>
              <span className="chip">
                {"Google Ads"}
              </span>
              <span className="chip">
                {"GA4"}
              </span>
            </div>
          </div>
          <div className="stack g3">
            <div aria-hidden="true">
              <div className="mock">
                <div className="bar3">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span>
                    {"portal.example.in"}
                  </span>
                </div>
                <div style={{ padding: "22px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "14px" }}>
                    <div style={{ borderRight: "1px solid #E4E4E7", paddingRight: "10px" }}>
                      <div className="ln ink" style={{ width: "90%" }}></div>
                      <div className="ln" style={{ width: "82%" }}></div>
                      <div className="ln" style={{ width: "74%" }}></div>
                      <div className="ln" style={{ width: "66%" }}></div>
                      <div className="ln" style={{ width: "58%" }}></div>
                      <div className="ln" style={{ width: "50%" }}></div>
                    </div>
                    <div>
                      <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0 0 10px" }}>
                        {"Book a home test"}
                      </p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px", marginBottom: "12px" }}>
                        <div style={{ border: "1px solid #E4E4E7", padding: "8px", background: "#D5FF40" }}>
                          <div className="ln ink" style={{ width: "40%", margin: "0 0 6px" }}></div>
                          <div className="ln" style={{ width: "70%", margin: "0" }}></div>
                        </div>
                        <div style={{ border: "1px solid #E4E4E7", padding: "8px", background: "#fff" }}>
                          <div className="ln ink" style={{ width: "40%", margin: "0 0 6px" }}></div>
                          <div className="ln" style={{ width: "70%", margin: "0" }}></div>
                        </div>
                        <div style={{ border: "1px solid #E4E4E7", padding: "8px", background: "#fff" }}>
                          <div className="ln ink" style={{ width: "40%", margin: "0 0 6px" }}></div>
                          <div className="ln" style={{ width: "70%", margin: "0" }}></div>
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px", borderTop: "1px solid #E4E4E7", padding: "6px 0" }}>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0" }}></div>
                        <div className="ln" style={{ margin: "0", width: "60%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ul className="list">
              <li>
                {"Searchable test catalogue"}
              </li>
              <li>
                {"One-tap WhatsApp booking"}
              </li>
              <li>
                {"Mobile-first pages"}
              </li>
              <li>
                {"Local search ad campaign"}
              </li>
            </ul>
            <p className="mono muted">
              {"Services: Website development, Google Ads, Conversion tracking"}
            </p>
          </div>
        </div>
      </article>
      <article style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
        <div className="row g2" style={{ justifyContent: "space-between", padding: "16px 24px", borderBottom: "1px solid #E4E4E7", background: "#F7F7F7" }}>
          <span className="mono">
            {"Concept 2 · Ecommerce"}
          </span>
          <span className="chip l">
            {"Concept demonstration"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "32px", padding: "32px" }}>
          <div className="stack g3">
            <h2 style={{ fontSize: "30px" }}>
              {"D2C store with server-side tracking"}
            </h2>
            <div>
              <p className="mono muted">
                {"The problem"}
              </p>
              <p>
                {"Browser tracking missed purchases from iPhone users and ad-blocker users, so Meta bid on bad data."}
              </p>
            </div>
            <div>
              <p className="mono muted">
                {"Our approach"}
              </p>
              <p>
                {"Meta Conversions API with deduplication, plus a lighter mobile checkout."}
              </p>
            </div>
            <div className="row g1">
              <span className="chip">
                {"Next.js"}
              </span>
              <span className="chip">
                {"Meta CAPI"}
              </span>
              <span className="chip">
                {"GTM"}
              </span>
            </div>
          </div>
          <div className="stack g3">
            <div aria-hidden="true">
              <div className="mock">
                <div className="bar3">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span>
                    {"store.example.in"}
                  </span>
                </div>
                <div style={{ padding: "22px" }}>
                  <div className="row g2" style={{ justifyContent: "space-between", marginBottom: "12px" }}>
                    <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0" }}>
                      {"New arrivals"}
                    </p>
                    <span className="ln ink" style={{ width: "60px", margin: "0" }}></span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
                    <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                      <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                      <div style={{ padding: "8px" }}>
                        <div className="ln" style={{ margin: "0 0 6px" }}></div>
                        <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                      </div>
                    </div>
                    <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                      <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                      <div style={{ padding: "8px" }}>
                        <div className="ln" style={{ margin: "0 0 6px" }}></div>
                        <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                      </div>
                    </div>
                    <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                      <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                      <div style={{ padding: "8px" }}>
                        <div className="ln" style={{ margin: "0 0 6px" }}></div>
                        <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                      </div>
                    </div>
                    <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                      <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                      <div style={{ padding: "8px" }}>
                        <div className="ln" style={{ margin: "0 0 6px" }}></div>
                        <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                      </div>
                    </div>
                    <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                      <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                      <div style={{ padding: "8px" }}>
                        <div className="ln" style={{ margin: "0 0 6px" }}></div>
                        <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                      </div>
                    </div>
                    <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                      <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                      <div style={{ padding: "8px" }}>
                        <div className="ln" style={{ margin: "0 0 6px" }}></div>
                        <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ul className="list">
              <li>
                {"Browser and server events"}
              </li>
              <li>
                {"Event ID matching, no double counts"}
              </li>
              <li>
                {"Better Event Match Quality"}
              </li>
              <li>
                {"Faster mobile product pages"}
              </li>
            </ul>
            <p className="mono muted">
              {"Services: Meta CAPI, Conversion tracking, Website development"}
            </p>
          </div>
        </div>
      </article>
      <article style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
        <div className="row g2" style={{ justifyContent: "space-between", padding: "16px 24px", borderBottom: "1px solid #E4E4E7", background: "#F7F7F7" }}>
          <span className="mono">
            {"Concept 3 · Manufacturing"}
          </span>
          <span className="chip l">
            {"Concept demonstration"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "32px", padding: "32px" }}>
          <div className="stack g3">
            <h2 style={{ fontSize: "30px" }}>
              {"Corporate site and RFP engine"}
            </h2>
            <div>
              <p className="mono muted">
                {"The problem"}
              </p>
              <p>
                {"Big factory, small-looking website. Buyers picked competitors with better online specs."}
              </p>
            </div>
            <div>
              <p className="mono muted">
                {"Our approach"}
              </p>
              <p>
                {"A corporate site with spec sheets, downloadable data sheets and a multi-step enquiry form with spam protection."}
              </p>
            </div>
            <div className="row g1">
              <span className="chip">
                {"Next.js"}
              </span>
              <span className="chip">
                {"TypeScript"}
              </span>
              <span className="chip">
                {"Sanity CMS"}
              </span>
            </div>
          </div>
          <div className="stack g3">
            <div aria-hidden="true">
              <div className="mock">
                <div className="bar3">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span>
                    {"factory.example.in"}
                  </span>
                </div>
                <div style={{ padding: "22px" }}>
                  <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
                    {"Request a quotation"}
                  </p>
                  <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
                    {"Name"}
                  </p>
                  <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
                  <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
                    {"Phone"}
                  </p>
                  <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
                  <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
                    {"What do you need?"}
                  </p>
                  <div style={{ border: "1px solid #E4E4E7", height: "34px", background: "#fff" }}></div>
                  <div className="ln lime" style={{ height: "40px", marginTop: "16px" }}></div>
                </div>
              </div>
            </div>
            <ul className="list">
              <li>
                {"Machine spec catalogue"}
              </li>
              <li>
                {"Multi-step RFP form"}
              </li>
              <li>
                {"Downloadable data sheets"}
              </li>
              <li>
                {"Search Console setup"}
              </li>
            </ul>
            <p className="mono muted">
              {"Services: Website development, SEO"}
            </p>
          </div>
        </div>
      </article>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"What every build has in common"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Plan before code"}
            </h3>
            <p className="muted">
              {"Each project starts with a written plan of pages, features and goals."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Tested on real phones"}
            </h3>
            <p className="muted">
              {"We check on low-end Android and iPhone, not only a laptop."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Tracking included"}
            </h3>
            <p className="muted">
              {"Every form and button that matters is measured from day one."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <h3>
              {"Clear labels"}
            </h3>
            <p className="muted">
              {"Concepts are marked as concepts. Client work appears only with permission."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Have a similar problem?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Tell us about it. We will show you how we would solve it before you commit."}
        </p>
        <div className="row g2" style={{ justifyContent: "center", marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <a className="btn" href="https://wa.me/919187126193" target="_blank" rel="noopener noreferrer">
            {"Chat on WhatsApp"}
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
