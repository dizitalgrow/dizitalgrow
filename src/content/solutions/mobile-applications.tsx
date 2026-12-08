// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How long does app store review take?",
    "answer": "Usually 1 to 4 business days after submission."
  },
  {
    "question": "One app or two?",
    "answer": "One codebase that ships to both stores."
  },
  {
    "question": "Can it work offline?",
    "answer": "Yes, key screens can cache data."
  }
];

export default function MobileApplicationsBody() {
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
          <Link href="/solutions">
            {"Solutions"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"Mobile applications"}
          </span>
        </nav>
        <span className="tag mono">
          {"Solution 09 · iOS and Android"}
        </span>
        <h1>
          {"Mobile apps people keep on their "}
          <span className="hl">
            {"home screen"}
          </span>
        </h1>
        <p className="lead">
          {"Android and iPhone apps with push alerts, offline access and a reliable backend, built from one codebase."}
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
      <div aria-hidden="true" style={{ padding: "12px 0" }}>
        <div style={{ width: "240px", margin: "0 auto", border: "1px solid #E4E4E7", borderRadius: "28px", background: "#fff", padding: "14px 12px 20px" }}>
          <div style={{ width: "60px", height: "6px", background: "#0A0A0A", borderRadius: "3px", margin: "0 auto 14px" }}></div>
          <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0 0 10px" }}>
            {"Your order is on its way"}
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
          {"Who mobile applications are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"D2C and retail brands"}
            </h3>
            <p className="muted">
              {"More repeat orders through an app."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Booking and on-demand services"}
            </h3>
            <p className="muted">
              {"Appointments, orders and live status."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"SaaS and communities"}
            </h3>
            <p className="muted">
              {"Companion apps for your subscribers."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"Why it pays off"}
          </p>
          <h2>
            {"What mobile applications give you"}
          </h2>
          <ul className="list">
            <li>
              {"Reach customers with push notifications"}
            </li>
            <li>
              {"Smoother than a mobile website"}
            </li>
            <li>
              {"Key info works without internet"}
            </li>
            <li>
              {"Your brand stays one tap away"}
            </li>
          </ul>
        </div>
        <div className="stack g3">
          <p className="mono muted">
            {"Recommended pages"}
          </p>
          <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"01"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Onboarding"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Phone OTP, social login, Face ID."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"02"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Home feed"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Recommendations and quick actions."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"03"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Core feature"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Booking, shopping or tasks."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"04"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Notifications"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Order alerts and offers."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <span className="num">
                {"05"}
              </span>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Profile"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Account, addresses and support."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g5">
        <h2>
          {"Included in every mobile application"}
        </h2>
        <div className="grid4">
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Native feel"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Follows Apple and Android design rules."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Push"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"APNs and Firebase Cloud Messaging."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Secure"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Tokens stored with device encryption."}
            </p>
          </div>
          <div className="stack g2">
            <p className="mono" style={{ color: "#D5FF40" }}>
              {"Store-ready"}
            </p>
            <p style={{ color: "#D4D4D8" }}>
              {"Meets App Store and Play Store guidelines."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"How we build your mobile application"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Wireframe"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"User journeys and a clickable prototype."}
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
              {"Cross-platform app with solid APIs."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Push setup"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Alerts and background sync."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Publish"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"App Store and Play Store submission."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why build your mobile application with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Push alerts that bring people back"}
            </h3>
            <p className="muted">
              {"Order updates, reminders and offers sent at the right time."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"Works on weak networks"}
            </h3>
            <p className="muted">
              {"Key screens load offline and sync when the signal returns."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Published for you"}
            </h3>
            <p className="muted">
              {"We handle Play Store and App Store listings and reviews."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"FAQ"}
          </p>
          <h2>
            {"Mobile applications questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Services inside this solution"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/mobile-apps">
              {"Mobile apps"}
            </Link>
            <Link className="chip" href="/services/web-applications">
              {"Web applications"}
            </Link>
            <Link className="chip" href="/services/meta-ads">
              {"Meta Ads"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Ready to be on your customers' phones?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Tell us what users need to do in the app. We'll map the screens."}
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
