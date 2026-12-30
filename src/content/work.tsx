// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";

export default function WorkBody() {
  return (
    <>
    <section className="wrap stack g3 sx-top">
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
    <section className="wrap cases">
      <article className="case">
        <div className="case-top">
          <span className="mono">
            {"Healthcare"}
          </span>
          <span className="chip l">
            {"Concept demonstration"}
          </span>
        </div>
        <div className="case-in">
          <div className="stack g3">
            <h2>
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
            <div className="case-pic" aria-hidden="true">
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
      <article className="case">
        <div className="case-top">
          <span className="mono">
            {"Ecommerce"}
          </span>
          <span className="chip l">
            {"Concept demonstration"}
          </span>
        </div>
        <div className="case-in">
          <div className="stack g3">
            <h2>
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
            <div className="case-pic" aria-hidden="true">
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
      <article className="case">
        <div className="case-top">
          <span className="mono">
            {"Manufacturing"}
          </span>
          <span className="chip l">
            {"Concept demonstration"}
          </span>
        </div>
        <div className="case-in">
          <div className="stack g3">
            <h2>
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
            <div className="case-pic" aria-hidden="true">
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
    <section className="sec sand sx-why">
      <div className="wrap stack g5">
        <h2>
          {"What every build has in common"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Plan before code"}
            </h3>
            <p className="muted">
              {"Each project starts with a written plan of pages, features and goals."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Tested on real phones"}
            </h3>
            <p className="muted">
              {"We check on low-end Android and iPhone, not only a laptop."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Tracking included"}
            </h3>
            <p className="muted">
              {"Every form and button that matters is measured from day one."}
            </p>
          </div>
          <div className="card">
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
    <Detail
      title="How to judge an agency's work"
      items={[
        {
          title: "Open the live site on your phone",
          text: "Screenshots hide slow pages. Ask for links, then load them on mobile data and try to send an enquiry."
        },
        {
          title: "Ask what happened after launch",
          text: "A good answer names the goal, what was measured and what didn't work. Be careful with large percentages that come without a starting number."
        },
        {
          title: "Ask us the same questions",
          text: "We label concepts as concepts, and we are happy to talk through how we would handle your project before you commit.",
          link: {
            label: "See our services",
            href: "/services"
          }
        }
      ]}
    />
    <ClosingCta
      title={"Have a similar problem?"}
      text={"Tell us about it. We will show you how we would solve it before you commit."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
