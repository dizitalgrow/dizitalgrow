// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Can clients book online?",
    "answer": "Yes. We add calendar booking or a multi-step form that alerts your desk instantly."
  },
  {
    "question": "Will it follow professional advertising rules?",
    "answer": "We write within your council's norms and add the right disclaimers."
  },
  {
    "question": "Can we list each partner separately?",
    "answer": "Yes. Each professional gets a profile page."
  },
  {
    question: "How much does a website for a clinic or law firm cost?",
    answer: "It depends on the number of services, profiles and booking features. You get an itemised price in writing."
  },
  {
    question: "Can you run ads for my practice?",
    answer: "It depends on your profession's rules. Clinics can usually advertise within platform policies. Advocates in India may not, so we focus on useful information there."
  }
];

export default function ProfessionalWebsitesBody() {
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
            {"Professional websites"}
          </span>
        </nav>
        <h1>
          {"Websites for clinics, lawyers and "}
          <span className="hl">
            {"CAs"}
          </span>
        </h1>
        <p className="lead">
          {"Calm, trustworthy sites for doctors, law firms, chartered accountants and advisors that turn visitors into consultations."}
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
              {"clinic.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Book a consultation"}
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
      </HeroStage>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <h2>
          {"Who professional websites are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Clinics and specialists"}
            </h3>
            <p className="muted">
              {"Patient info and appointment requests."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Advocates and law firms"}
            </h3>
            <p className="muted">
              {"Practice areas, credentials and private intake."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"CAs and tax advisors"}
            </h3>
            <p className="muted">
              {"Clear service breakdowns and compliance info."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"What professional websites give you"}
          </h2>
          <ul className="list">
            <li>
              {"Visitors trust you before they call"}
            </li>
            <li>
              {"Practice areas explained in plain words"}
            </li>
            <li>
              {"Booking requests arrive with the right details"}
            </li>
            <li>
              {"You show up in local searches"}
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
                  {"Practice overview"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Focus areas, team and how to consult."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Practice areas"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Each service with its own FAQ."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Team profiles"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Bios, qualifications and registrations."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Knowledge hub"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Articles on processes, tax tips or health."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Appointments"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Address, map, hours and booking."}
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
          {"Included in every professional website"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Readable"}
            </h3>
            <p className="muted">
              {"Large type and generous spacing."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Compliant"}
            </h3>
            <p className="muted">
              {"Disclaimers that follow council rules."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Private"}
            </h3>
            <p className="muted">
              {"Encrypted forms, no needless trackers."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Local"}
            </h3>
            <p className="muted">
              {"LocalBusiness and LegalService or MedicalBusiness schema."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we build your professional website"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Discovery"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Your areas, client worries and legal limits."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Content"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Clear service copy and formatted credentials."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Build"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Fast Next.js site with protected intake."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Local SEO"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Business Profile link and local schema."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build your professional website with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Calm, trustworthy design"}
            </h3>
            <p className="muted">
              {"Clear layouts, credentials and policies that reassure first-time visitors."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Local search ready"}
            </h3>
            <p className="muted">
              {"Google Business Profile, local pages and schema set up for your area."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Rules respected"}
            </h3>
            <p className="muted">
              {"Copy written with medical, legal and CA advertising rules in mind."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      title="Websites for regulated professions"
      items={[
        {
          title: "Write for a worried reader",
          text: "People often look for a doctor, lawyer or accountant when something has gone wrong. Say what you handle, what happens at the first meeting and what to bring. Plain words calm people down."
        },
        {
          title: "Rules on advertising",
          text: "Advocates, chartered accountants and doctors have limits on how they may promote themselves. We keep pages informational, avoid claims and comparisons, and ask you to approve every line before it goes live."
        },
        {
          title: "Being found near you",
          text: "Most searches include a city or \"near me\". A complete Google Business Profile, correct address details and one page per service do most of the work.",
          link: {
            label: "See local SEO",
            href: "/services/seo-visibility"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Professional websites questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Services inside this solution"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/web-development">
              {"Website development"}
            </Link>
            <Link className="chip" href="/services/seo-visibility">
              {"SEO"}
            </Link>
            <Link className="chip" href="/services/seo-visibility">
              {"Local SEO"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Make your practice easy to trust."}
      text={"Tell us your practice areas and city. We'll suggest the pages patients or clients need."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
