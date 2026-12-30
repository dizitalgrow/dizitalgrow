// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Do we own the code?",
    "answer": "Yes, 100%. Code, data model and IP are yours."
  },
  {
    "question": "What is an MVP?",
    "answer": "The smallest version that proves people will use and pay for it."
  },
  {
    "question": "Can you add features after launch?",
    "answer": "Yes. Most SaaS work is improving the product month by month."
  },
  {
    question: "How much does it cost to build a SaaS product?",
    answer: "The number of roles, screens and integrations decides it. We price the first version separately from later phases."
  },
  {
    question: "Can you work with my in-house developer?",
    answer: "Yes. We share the repository, agree on who does what, and review each other's code."
  }
];

export default function SaasDevelopmentBody() {
  return (
    <>
    <section className="wrap split sx-hero">
      <div className="stack g3">
        <nav aria-label="Breadcrumb" className="crumb mono">
          <Link href="/">
            {"Home"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <Link href="/solutions">
            {"Solutions"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"SaaS development"}
          </span>
        </nav>
        <h1>
          {"SaaS products built to launch and "}
          <span className="hl">
            {"scale"}
          </span>
        </h1>
        <p className="lead">
          {"From idea to a subscription product people pay for, with secure logins, billing and a clean dashboard."}
        </p>
        <div className="row g2">
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <a className="btn" href="https://wa.me/919187126193" target="_blank" rel="noopener noreferrer">
            {"Chat on WhatsApp"}
          </a>
        </div>
      </div>
      <HeroStage>
      <div aria-hidden="true">
        <div className="mock">
          <div className="bar3">
            <i></i>
            <i></i>
            <i></i>
            <span>
              {"app.yourproduct.com"}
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
                  {"Workspace overview"}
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
      </HeroStage>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <h2>
          {"Who SaaS products are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Bootstrapped founders"}
            </h3>
            <p className="muted">
              {"An MVP with clean code that can grow."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Operating businesses"}
            </h3>
            <p className="muted">
              {"Turn your internal process into a product for your industry."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Early-stage startups"}
            </h3>
            <p className="muted">
              {"Fast, reliable engineering to prove demand."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"What SaaS products give you"}
          </h2>
          <ul className="list">
            <li>
              {"Launch sooner on modern serverless tech"}
            </li>
            <li>
              {"Customer data protected with strong auth"}
            </li>
            <li>
              {"Dashboards that cut onboarding drop-off"}
            </li>
            <li>
              {"Recurring billing and plans built in"}
            </li>
          </ul>
        </div>
        <div className="stack g3">
          <p className="mono muted">
            {"Recommended pages"}
          </p>
          <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Marketing page"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Features, demo and pricing."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Sign-up and login"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Email checks and password recovery."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Dashboard"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"The core workspace and analytics."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Billing"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Plans, invoices and payment methods."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Team and settings"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Invites, roles and API tokens."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"Included in every SaaS product"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Security"}
            </h3>
            <p className="muted">
              {"Sessions, OAuth and two-factor login."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Data"}
            </h3>
            <p className="muted">
              {"Indexed database with safe migrations."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Billing events"}
            </h3>
            <p className="muted">
              {"Trials, renewals and cancellations handled."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Usage"}
            </h3>
            <p className="muted">
              {"Activation and feature usage tracked."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we build your SaaS product"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Blueprint"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Users, MVP features and data model."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Build"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"React screens on fast API endpoints."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Auth and billing"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Logins and subscription payments."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Launch"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Global hosting with automatic backups."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build your SaaS product with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Lean first version"}
            </h3>
            <p className="muted">
              {"We build the smallest product that proves people will pay."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Billing and roles included"}
            </h3>
            <p className="muted">
              {"Subscriptions, invoices, team invites and permissions from day one."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Code you own"}
            </h3>
            <p className="muted">
              {"Clean TypeScript in your own repository, ready for your future team."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      title="From idea to first paying users"
      items={[
        {
          title: "Decide what the first version leaves out",
          text: "A first version should do one job well for one type of customer. We help you split the feature list into now, later and maybe never, which protects your budget."
        },
        {
          title: "Billing in India and abroad",
          text: "Plans, trials, GST invoices, failed payments and refunds need rules before code. We connect a payment provider that supports your customers and test every one of those cases."
        },
        {
          title: "Plan for the cost of running it",
          text: "Hosting, email, storage and support grow with your users. We choose services with clear pricing and show you what each costs at your expected size.",
          link: {
            label: "See web app development",
            href: "/services/web-applications"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"SaaS development questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Services inside this solution"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/web-applications">
              {"Web applications"}
            </Link>
            <Link className="chip" href="/services/mobile-apps">
              {"Mobile apps"}
            </Link>
            <Link className="chip" href="/services/conversion-tracking">
              {"Conversion tracking"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Have a software idea?"}
      text={"Tell us the problem it solves and who pays. We'll scope the first version."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
