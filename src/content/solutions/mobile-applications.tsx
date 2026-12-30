// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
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
  },
  {
    question: "How much does it cost to make an app for a business?",
    answer: "The screens, backend and integrations decide it. We price the first version in writing after planning it with you."
  },
  {
    question: "Can we launch on Android first?",
    answer: "Yes. The code covers both platforms, so you can release on one, learn, and then release on the other."
  }
];

export default function MobileApplicationsBody() {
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
            {"Mobile applications"}
          </span>
        </nav>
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
      <HeroStage>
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
      </HeroStage>
    </section>
    <section className="sec sand sx-who">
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
    <section className="sec ink sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"Included in every mobile application"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Native feel"}
            </h3>
            <p className="muted">
              {"Follows Apple and Android design rules."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Push"}
            </h3>
            <p className="muted">
              {"APNs and Firebase Cloud Messaging."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Secure"}
            </h3>
            <p className="muted">
              {"Tokens stored with device encryption."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Store-ready"}
            </h3>
            <p className="muted">
              {"Meets App Store and Play Store guidelines."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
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
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build your mobile application with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Push alerts that bring people back"}
            </h3>
            <p className="muted">
              {"Order updates, reminders and offers sent at the right time."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Works on weak networks"}
            </h3>
            <p className="muted">
              {"Key screens load offline and sync when the signal returns."}
            </p>
          </div>
          <div className="card">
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
    <Detail
      title="Making an app people keep"
      items={[
        {
          title: "Give people a reason to open it again",
          text: "Reordering in two taps, live order status, saved details or members-only prices. If the app only repeats your website, people will delete it."
        },
        {
          title: "Use notifications with care",
          text: "An order update is welcome. A daily sale message gets the app muted. We help you plan which messages to send and let people choose."
        },
        {
          title: "What happens after the store launch",
          text: "Reviews, crash reports and new phone versions need attention. We watch the first weeks closely and agree how updates will be handled.",
          link: {
            label: "See mobile app development",
            href: "/services/mobile-apps"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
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
    <ClosingCta
      title={"Ready to be on your customers' phones?"}
      text={"Tell us what users need to do in the app. We'll map the screens."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
