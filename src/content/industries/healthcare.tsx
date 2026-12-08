// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Can patients book home sample collection online?",
    "answer": "Yes. We can add a booking form or a WhatsApp flow with test, address and time slot."
  },
  {
    "question": "How do you help a clinic rank on Google Maps?",
    "answer": "We set up and improve your Business Profile, build local pages, and add clinic schema with correct details."
  },
  {
    "question": "Is patient data safe?",
    "answer": "Forms use HTTPS and we avoid sending health details to ad platforms."
  },
  {
    "question": "Can you run ads for a clinic?",
    "answer": "Yes, within Google and Meta health ad policies, which we follow closely."
  }
];

export default function HealthcareBody() {
  return (
    <>
    <section className="wrap split" style={{ paddingTop: "56px", paddingBottom: "88px" }}>
      <div className="stack g3">
        <nav aria-label="Breadcrumb" className="crumb mono">
          <Link href="/">
            {"Home"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <Link href="/industries">
            {"Industries"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"Healthcare"}
          </span>
        </nav>
        <span className="tag mono">
          {"Industry · Healthcare"}
        </span>
        <h1>
          {"Websites and ads for clinics, labs and "}
          <span className="hl">
            {"doctors"}
          </span>
        </h1>
        <p className="lead">
          {"Health decisions start with a worried search. We help patients find you, understand you and book without calling three times."}
        </p>
        <div className="row g2">
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <Link className="btn" href="/work">
            {"See the clinic concept"}
          </Link>
        </div>
      </div>
      <div aria-hidden="true" style={{ padding: "12px 0" }}>
        <div style={{ width: "240px", margin: "0 auto", border: "1px solid #E4E4E7", borderRadius: "28px", background: "#fff", padding: "14px 12px 20px" }}>
          <div style={{ width: "60px", height: "6px", background: "#0A0A0A", borderRadius: "3px", margin: "0 auto 14px" }}></div>
          <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0 0 10px" }}>
            {"Book a test"}
          </p>
          <div className="ln" style={{ width: "70%" }}></div>
          <div className="ln" style={{ width: "50%" }}></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", margin: "14px 0" }}>
            <div style={{ border: "1px solid #E4E4E7", height: "54px", background: "#F7F7F7" }}></div>
            <div style={{ border: "1px solid #E4E4E7", height: "54px", background: "#F7F7F7" }}></div>
            <div style={{ border: "1px solid #E4E4E7", height: "54px", background: "#F7F7F7" }}></div>
            <div style={{ border: "1px solid #E4E4E7", height: "54px", background: "#F7F7F7" }}></div>
          </div>
          <div className="ln lime" style={{ height: "36px" }}></div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"What stops patients from booking online"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <p>
              {"Patients get lost in medical terms and messy menus."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <p>
              {"Nearby competitors show up first on Google Maps."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <p>
              {"Reception spends the day answering the same phone questions."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
            <p>
              {"Health data rules limit what you can track for ads."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Features clinics need most"}
        </h2>
        <div className="grid2">
          <div className="card">
            <h3>
              {"Doctor profiles"}
            </h3>
            <p className="muted">
              {"Qualifications, timings and languages, so patients pick with confidence."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Test and treatment catalogue"}
            </h3>
            <p className="muted">
              {"Searchable list with prices, preparation steps and home collection."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Easy appointments"}
            </h3>
            <p className="muted">
              {"Book online or in one WhatsApp tap, routed to the right desk."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Local search and clinic schema"}
            </h3>
            <p className="muted">
              {"Show up in Maps and \"near me\" searches with correct details."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g5">
        <h2>
          {"How we help healthcare teams"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Patient journey audit"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Where patients drop off today."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Accessible build"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Readable, calm pages that load fast."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Local search"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Business Profile, reviews and local pages."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Reception routing"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Enquiries land in the right inbox or chat."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <h2>
          {"Why clinics and labs choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Patient-first design"}
            </h3>
            <p className="muted">
              {"Big buttons, clear timings and one-tap calls for patients on mobile."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Local search focus"}
            </h3>
            <p className="muted">
              {"Maps, reviews and area pages so nearby patients find you."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Careful with ads"}
            </h3>
            <p className="muted">
              {"Ad copy follows Google and Meta healthcare policies."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"FAQ"}
          </p>
          <h2>
            {"Healthcare website questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/solutions/professional-websites">
              {"Professional websites"}
            </Link>
            <Link className="chip" href="/services/seo-visibility">
              {"SEO and visibility"}
            </Link>
            <Link className="chip" href="/services/google-ads">
              {"Google Ads"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Run a clinic or lab?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Tell us your services and city. We'll show where patients are slipping away."}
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
