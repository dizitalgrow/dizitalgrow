// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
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
  },
  {
    question: "What should a clinic website include?",
    answer: "Doctor profiles, services in plain words, timings, address with a map, fees where you can share them, and an easy way to book."
  },
  {
    question: "How can a new clinic get more patients online?",
    answer: "Start with a complete Google Business Profile and a clear website. Add search ads for the treatments you offer in your area once booking works smoothly."
  }
];

export default function HealthcareBody() {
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
      <HeroStage>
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
      </HeroStage>
    </section>
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <h2>
          {"What stops patients from booking online"}
        </h2>
        <div className="grid4">
          <div className="card">
            <p>
              {"Patients get lost in medical terms and messy menus."}
            </p>
          </div>
          <div className="card">
            <p>
              {"Nearby competitors show up first on Google Maps."}
            </p>
          </div>
          <div className="card">
            <p>
              {"Reception spends the day answering the same phone questions."}
            </p>
          </div>
          <div className="card">
            <p>
              {"Health data rules limit what you can track for ads."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"Features clinics need most"}
        </h2>
        <div className="grid2">
          <Tile>
            <h3>
              {"Doctor profiles"}
            </h3>
            <p className="muted">
              {"Qualifications, timings and languages, so patients pick with confidence."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Test and treatment catalogue"}
            </h3>
            <p className="muted">
              {"Searchable list with prices, preparation steps and home collection."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Easy appointments"}
            </h3>
            <p className="muted">
              {"Book online or in one WhatsApp tap, routed to the right desk."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Local search and clinic schema"}
            </h3>
            <p className="muted">
              {"Show up in Maps and \"near me\" searches with correct details."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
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
    <section className="sec sand sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why clinics and labs choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Patient-first design"}
            </h3>
            <p className="muted">
              {"Big buttons, clear timings and one-tap calls for patients on mobile."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Local search focus"}
            </h3>
            <p className="muted">
              {"Maps, reviews and area pages so nearby patients find you."}
            </p>
          </div>
          <div className="card">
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
    <Detail
      sand
      title="Healthcare marketing that respects patients"
      items={[
        {
          title: "What patients check before they book",
          text: "Is the doctor qualified for my problem, where is the clinic, when is it open, and roughly what will it cost? Put those answers on the first screen of each service page."
        },
        {
          title: "Local search brings nearby patients",
          text: "Keep your Google Business Profile up to date with timings, services and photos. Ask patients for honest reviews, and never share their details when you reply.",
          link: {
            label: "See local SEO",
            href: "/services/seo-visibility"
          }
        },
        {
          title: "Ads and medical claims",
          text: "Google and Meta limit health advertising, and doctors have their own professional rules. We avoid cure claims and before-and-after pictures, and keep health conditions out of ad tracking."
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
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
    <ClosingCta
      title={"Run a clinic or lab?"}
      text={"Tell us your services and city. We'll show where patients are slipping away."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
