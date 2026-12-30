// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Should I build an app or a website first?",
    "answer": "Most small businesses should start with a website. Build an app when customers come back often."
  },
  {
    "question": "Which framework do you use?",
    "answer": "A cross-platform framework, chosen per project, so one codebase serves both platforms."
  },
  {
    "question": "Do you handle Play Store and App Store?",
    "answer": "Yes. We prepare the listings and submissions, and fix anything reviewers flag."
  },
  {
    "question": "Can the app work offline?",
    "answer": "Key screens can cache data so they open without internet."
  },
  {
    question: "How much does it cost to build a mobile app in India?",
    answer: "It depends on the screens, features and backend. We give an itemised price after planning the first version with you."
  },
  {
    question: "How long does it take to build an app?",
    answer: "The feature list decides it. You get fixed dates in the written plan, including time for testing and store review."
  },
  {
    question: "Can an app use my existing website's data?",
    answer: "Usually yes, if the website has an API or we can add one."
  }
];

export default function MobileAppsBody({ guides }: { guides?: React.ReactNode }) {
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
          <Link href="/services">
            {"Services"}
          </Link>
          <span aria-hidden="true">
            {"/"}
          </span>
          <span aria-current="page" style={{ color: "#0A0A0A" }}>
            {"Mobile app development"}
          </span>
        </nav>
        <h1>
          {"One app for Android and "}
          <span className="hl">
            {"iPhone"}
          </span>
        </h1>
        <p className="lead">
          {"We build mobile apps from a single codebase, so you launch on both stores without paying twice."}
        </p>
        <div className="row g2" style={{ marginTop: "8px" }}>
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
            {"Book a slot"}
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
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"What stops a business from having its own app"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Customers forget you"}
            </h3>
            <p className="muted">
              {"Without an app, you can't reach their home screen."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Two apps cost double"}
            </h3>
            <p className="muted">
              {"Separate Android and iOS builds double the bills."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Mobile site feels slow"}
            </h3>
            <p className="muted">
              {"Daily users want something quicker."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"App store rules confuse"}
            </h3>
            <p className="muted">
              {"Rejections delay your launch by weeks."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Inside every app we ship"}
          </h2>
        </div>
        <div className="grid4">
          <Tile>
            <h3>
              {"One codebase, two stores"}
            </h3>
            <p className="muted">
              {"The same app runs well on Android and iPhone."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Push notifications"}
            </h3>
            <p className="muted">
              {"Send offers and updates straight to customers."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Works on weak networks"}
            </h3>
            <p className="muted">
              {"Key screens load even with patchy internet."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Store launch handled"}
            </h3>
            <p className="muted">
              {"We prepare listings and handle review feedback."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Businesses that benefit from an app"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"D2C brands and retailers"}
            </h3>
            <p className="muted">
              {"Stores that want repeat buyers."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Booking and on-demand services"}
            </h3>
            <p className="muted">
              {"Businesses that need scheduling and live status."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"SaaS products"}
            </h3>
            <p className="muted">
              {"Software that subscribers want on the go."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Steps from idea to app store"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Wireframe the screens"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Touch-friendly layouts that follow Apple and Android guidelines."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Build cross-platform"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"One codebase, tested on real devices."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Beta test"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"A small group uses it before the public does."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Publish to stores"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Play Store and App Store submissions, then updates."}
            </p>
          </div>
        </div>
        <Link className="btn" href="/process" style={{ width: "fit-content" }}>
          {"See the full process →"}
        </Link>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why choose DizitalGrow for mobile app development"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"One codebase, two stores"}
            </h3>
            <p className="muted">
              {"Android and iPhone share the same code, so updates ship together."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Store submission handled"}
            </h3>
            <p className="muted">
              {"We prepare listings, privacy forms and builds for Google Play and the App Store."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Analytics built in"}
            </h3>
            <p className="muted">
              {"You see installs, sign-ups and purchases from the first day."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Support after launch"}
            </h3>
            <p className="muted">
              {"We fix bugs and update for new OS versions under a clear support plan."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Planning a mobile app"
      items={[
        {
          title: "Does your business need an app?",
          text: "An app makes sense when people come back often: repeat orders, bookings, memberships or daily work in the field. If most customers visit once, a fast mobile website will reach more people for less money.",
          link: {
            label: "Compare with a website",
            href: "/services/web-development"
          }
        },
        {
          title: "Give people a reason to open it again",
          text: "Reordering in two taps, live order status or saved details. Send order updates, not a daily sale message. If the app only repeats your website, people will delete it."
        },
        {
          title: "What decides the cost",
          text: "The number of screens, logins, payments, offline use and the backend that stores the data. Many quotes leave out the backend and admin panel, so check that they are listed."
        },
        {
          title: "Store accounts stay yours",
          text: "The Google Play and App Store accounts are opened in your business name. Google and Apple charge their own account fees, which you pay to them directly."
        },
        {
          title: "Plan for updates",
          text: "Phones and store rules change every year, so an app needs regular updates. We agree a support plan before launch so it doesn't stop working after a system update."
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Questions about mobile apps"}
          </h2>
          <p className="muted">
            {"Short answers. Ask us on WhatsApp for the long ones."}
          </p>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <section className="sec sand sx-next">
      <div className="wrap stack g4">
        <h2>
          {"Connect your app with"}
        </h2>
        <div className="grid3 links">
          <Link className="card" href="/services/web-applications">
            <h3>
              {"Web applications"}
            </h3>
            <p className="muted">
              {"Add an admin panel in the browser."}
            </p>
          </Link>
          <Link className="card" href="/services/meta-ads">
            <h3>
              {"Meta Ads"}
            </h3>
            <p className="muted">
              {"Get your first installs."}
            </p>
          </Link>
          <Link className="card" href="/services/conversion-tracking">
            <h3>
              {"Conversion tracking"}
            </h3>
            <p className="muted">
              {"See what users actually do."}
            </p>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <ClosingCta
      title={"Thinking about an app?"}
      text={"Tell us who will use it and what they need to do. We'll tell you if an app is the right call."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
