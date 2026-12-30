// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Can we track enquiries for each course?",
    "answer": "Yes. Each department or course gets its own conversion event."
  },
  {
    "question": "Can students download a prospectus?",
    "answer": "Yes, with an optional short form before the download."
  },
  {
    "question": "Can you run ads during admission season only?",
    "answer": "Yes. We plan campaigns around your intake dates."
  },
  {
    question: "How do coaching institutes get more students online?",
    answer: "Clear course pages, real results with permission, local search, and ads timed to exam and admission dates."
  },
  {
    question: "Can you show placement results on the site?",
    answer: "Yes, if you can support them. We ask for the source and the year, and never round numbers up."
  }
];

export default function EducationBody() {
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
            {"Education"}
          </span>
        </nav>
        <h1>
          {"Websites that fill "}
          <span className="hl">
            {"admissions"}
          </span>
        </h1>
        <p className="lead">
          {"For schools, colleges, academies and training platforms. Clear course pages for students and parents, and enquiries when it counts."}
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
              {"academy.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Apply for the next batch"}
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
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <h2>
          {"What holds education businesses back"}
        </h2>
        <div className="grid4">
          <div className="card">
            <p>
              {"Fees and syllabus buried on old sites"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Admission windows are short and busy"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Parents can't see real outcomes"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Enquiries from every course land in one pile"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"What a education website needs"}
        </h2>
        <div className="grid2">
          <Tile>
            <h3>
              {"Course pages"}
            </h3>
            <p className="muted">
              {"Modules, eligibility, faculty and career paths, easy to scan."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Admission funnels"}
            </h3>
            <p className="muted">
              {"Multi-step forms to request counselling or a prospectus."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Student outcomes"}
            </h3>
            <p className="muted">
              {"Placements and alumni stories, verified."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Course schema and local SEO"}
            </h3>
            <p className="muted">
              {"Rich results on Google for your courses."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we help education teams"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Curriculum structure"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Courses turned into clear pages."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Fast build"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Next.js site that works on student phones."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Admission campaigns"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Google and Meta ads in intake season."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Admission tracking"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Counselling requests and applications counted."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why education teams choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Built for admission season"}
            </h3>
            <p className="muted">
              {"Pages and ads are ready before your intake opens."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Course pages that answer parents"}
            </h3>
            <p className="muted">
              {"Fees, schedule, faculty and outcomes in plain language."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Every enquiry followed up"}
            </h3>
            <p className="muted">
              {"Leads land in a simple tracker your counsellors can use."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Admissions marketing that respects parents' time"
      items={[
        {
          title: "Start before the season",
          text: "Parents and students compare options weeks before they apply. Course pages, fees and dates should be live early, so search has time to pick them up before ads begin."
        },
        {
          title: "Speak to parents and students separately",
          text: "Parents ask about safety, fees, faculty and results. Students ask about the course, campus and what comes after. Give each their own section and don't make them hunt."
        },
        {
          title: "Follow up like a counsellor",
          text: "Record the course, the class and the city with each enquiry, then call in that order. A shared tracker stops two people calling the same family.",
          link: {
            label: "Track every enquiry",
            href: "/services/conversion-tracking"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Education questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/google-ads">
              {"Google Ads"}
            </Link>
            <Link className="chip" href="/services/web-development">
              {"Website development"}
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
      title={"Admissions coming up?"}
      text={"Tell us your courses and intake dates. We'll plan the pages and campaign timing."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
