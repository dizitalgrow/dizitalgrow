// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How do you keep enquiries confidential?",
    "answer": "HTTPS, protected storage and no ad trackers on intake pages."
  },
  {
    "question": "Can partner bios rank on Google?",
    "answer": "Yes. Each partner page targets their specialist searches."
  },
  {
    "question": "Do you follow Bar Council and ICAI rules?",
    "answer": "Yes. We keep content informational and add the required disclaimers."
  },
  {
    "question": "Can partners publish updates themselves?",
    "answer": "Yes, through a simple CMS."
  },
  {
    question: "Can law firms and CA firms have a website in India?",
    answer: "Yes, within the rules of their councils, which allow basic information. We write to those limits and ask you to confirm the final text."
  },
  {
    question: "What should a CA firm publish?",
    answer: "Short, dated explainers on filing deadlines, notices and common mistakes. Update them when the rules change."
  }
];

export default function ProfessionalServicesBody() {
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
            {"Professional services"}
          </span>
        </nav>
        <h1>
          {"Websites for consultancies, CAs and law "}
          <span className="hl">
            {"firms"}
          </span>
        </h1>
        <p className="lead">
          {"Explain complex advice in plain words, show who your partners are, and turn research into consultations."}
        </p>
        <div className="row g2">
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <Link className="btn" href="/work">
            {"See our concept builds"}
          </Link>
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
              {"firm.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 26px/1.1 var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Advice you can rely on"}
            </p>
            <div className="ln" style={{ width: "80%" }}></div>
            <div className="ln" style={{ width: "60%" }}></div>
            <div className="row g2" style={{ margin: "16px 0" }}>
              <span className="ln lime" style={{ width: "140px", height: "36px", margin: "0" }}></span>
              <span className="ln" style={{ width: "110px", height: "36px", margin: "0", border: "1px solid #E4E4E7", background: "#fff" }}></span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
              <div style={{ border: "1px solid #E4E4E7", height: "70px", background: "#F7F7F7" }}></div>
              <div style={{ border: "1px solid #E4E4E7", height: "70px", background: "#F7F7F7" }}></div>
              <div style={{ border: "1px solid #E4E4E7", height: "70px", background: "#F7F7F7" }}></div>
            </div>
          </div>
        </div>
      </div>
      </HeroStage>
    </section>
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <h2>
          {"What holds professional services businesses back"}
        </h2>
        <div className="grid4">
          <div className="card">
            <p>
              {"Hard-to-explain services lose prospects"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Partner profiles are scattered or out of date"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Enquiries need privacy and conflict checks"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Specialist searches go to bigger firms"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"What a professional services website needs"}
        </h2>
        <div className="grid2">
          <Tile>
            <h3>
              {"Practice area pages"}
            </h3>
            <p className="muted">
              {"One clear page per discipline, like M&A, tax or compliance."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Partner profiles"}
            </h3>
            <p className="muted">
              {"Qualifications, admissions and focus areas."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Private consultation forms"}
            </h3>
            <p className="muted">
              {"Encrypted forms with conflict-check questions."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Insights hub"}
            </h3>
            <p className="muted">
              {"Client alerts and regulatory updates, easy to publish."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we help professional services teams"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Positioning"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Your disciplines and the clients you want."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Platform"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"A fast, dignified site with clear type."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Practice content"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Pages that explain the work plainly."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Search and intake"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Ethical SEO and secure enquiry routing."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why professional services teams choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Clear practice areas"}
            </h3>
            <p className="muted">
              {"One page per service, written for clients, not other lawyers."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Confidential enquiries"}
            </h3>
            <p className="muted">
              {"Secure forms with clear privacy notes."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Profiles that build trust"}
            </h3>
            <p className="muted">
              {"Partner bios, credentials and published insights."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Winning clients without hard selling"
      items={[
        {
          title: "Answer the questions clients ask first",
          text: "Which documents do I need, how long will it take, and what does it cost? A short, correct answer on your site shows more skill than a list of awards."
        },
        {
          title: "Referrals still check your website",
          text: "When someone recommends you, the next step is a search for your name. Make sure they find current partners, clear services and a phone number that someone answers."
        },
        {
          title: "Stay within your council's rules",
          text: "The Bar Council of India and ICAI restrict advertising. We keep to information, avoid client names and claims, and you approve the text before it is published.",
          link: {
            label: "See professional websites",
            href: "/solutions/professional-websites"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Professional services questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/solutions/professional-websites">
              {"Professional websites"}
            </Link>
            <Link className="chip" href="/services/seo-visibility">
              {"SEO"}
            </Link>
            <Link className="chip" href="/services/web-development">
              {"Website development"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Make your expertise easy to find."}
      text={"Tell us your practice areas. We'll map the pages and profiles you need."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
