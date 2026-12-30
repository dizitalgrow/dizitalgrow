// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { FaqSection } from "@/components/sections/FaqSection";
import type { FaqItem } from "@/components/ui/Faq";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const faqs: FaqItem[] = [
  {
    question: "My industry isn't listed. Can you still help?",
    answer: "Yes. The method is the same: learn how your customers decide, then build the pages, ads and tracking around that."
  },
  {
    question: "Do I need an agency that knows my industry?",
    answer: "It helps with rules and customer questions. You know your customers best, so we ask a lot of questions before we write anything."
  },
  {
    question: "Which cities do you work in?",
    answer: "All over India. Most projects run on video calls, WhatsApp and shared documents."
  }
];

export default function IndexBody() {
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
          {"Industries"}
        </span>
      </nav>
      <h1 style={{ maxWidth: "900px" }}>
        {"Built for how your industry "}
        <span className="hl">
          {"buys"}
        </span>
      </h1>
      <p className="lead">
        {"A patient, a parent and a procurement manager decide differently. We shape the site, ads and tracking around how your customers choose."}
      </p>
    </section>
    <section className="sec sand sx-next">
      <div className="wrap stack g4">
        <h2>Choose your industry</h2>
        <div className="grid3 links">
        <Link className="card" href="/industries/healthcare">
          <span className="mono muted">
            {"Clinics, labs and doctors"}
          </span>
          <h3>
            {"Healthcare"}
          </h3>
          <p className="muted">
            {"Patients search with worry. We make booking simple and local search strong."}
          </p>
          <div className="stack g1" style={{ marginTop: "4px" }}>
            <p className="mono">
              {"Problems we solve"}
            </p>
            <ul className="list" style={{ fontSize: "15px" }}>
              <li>
                {"Confusing medical jargon"}
              </li>
              <li>
                {"Losing nearby patients on Maps"}
              </li>
            </ul>
          </div>
          <span className="more">
            {"See healthcare →"}
          </span>
        </Link>
        <Link className="card" href="/industries/real-estate">
          <span className="mono muted">
            {"Builders, brokers and agents"}
          </span>
          <h3>
            {"Real estate"}
          </h3>
          <p className="muted">
            {"Better leads, not more junk leads, and project pages that load fast with big renders."}
          </p>
          <div className="stack g1" style={{ marginTop: "4px" }}>
            <p className="mono">
              {"Problems we solve"}
            </p>
            <ul className="list" style={{ fontSize: "15px" }}>
              <li>
                {"Low-quality ad leads"}
              </li>
              <li>
                {"Heavy images slowing pages"}
              </li>
            </ul>
          </div>
          <span className="more">
            {"See real estate →"}
          </span>
        </Link>
        <Link className="card" href="/industries/education">
          <span className="mono muted">
            {"Schools, colleges and academies"}
          </span>
          <h3>
            {"Education"}
          </h3>
          <p className="muted">
            {"Course pages parents can find and enquiry funnels ready for admission season."}
          </p>
          <div className="stack g1" style={{ marginTop: "4px" }}>
            <p className="mono">
              {"Problems we solve"}
            </p>
            <ul className="list" style={{ fontSize: "15px" }}>
              <li>
                {"Fees and syllabus hard to find"}
              </li>
              <li>
                {"Short, busy admission windows"}
              </li>
            </ul>
          </div>
          <span className="more">
            {"See education →"}
          </span>
        </Link>
        <Link className="card" href="/industries/ecommerce-retail">
          <span className="mono muted">
            {"D2C brands and online stores"}
          </span>
          <h3>
            {"Ecommerce and retail"}
          </h3>
          <p className="muted">
            {"Fast stores, server-side purchase tracking and ads that scale profitably."}
          </p>
          <div className="stack g1" style={{ marginTop: "4px" }}>
            <p className="mono">
              {"Problems we solve"}
            </p>
            <ul className="list" style={{ fontSize: "15px" }}>
              <li>
                {"Mobile carts abandoned"}
              </li>
              <li>
                {"Sales hidden from ad platforms"}
              </li>
            </ul>
          </div>
          <span className="more">
            {"See ecommerce and retail →"}
          </span>
        </Link>
        <Link className="card" href="/industries/manufacturing">
          <span className="mono muted">
            {"Industrial and B2B firms"}
          </span>
          <h3>
            {"Manufacturing"}
          </h3>
          <p className="muted">
            {"Sites that show capability with clear specs and bring real RFPs."}
          </p>
          <div className="stack g1" style={{ marginTop: "4px" }}>
            <p className="mono">
              {"Problems we solve"}
            </p>
            <ul className="list" style={{ fontSize: "15px" }}>
              <li>
                {"Big factory, small website"}
              </li>
              <li>
                {"Buyers want spec sheets online"}
              </li>
            </ul>
          </div>
          <span className="more">
            {"See manufacturing →"}
          </span>
        </Link>
        <Link className="card" href="/industries/professional-services">
          <span className="mono muted">
            {"Consultants, lawyers and advisors"}
          </span>
          <h3>
            {"Professional services"}
          </h3>
          <p className="muted">
            {"Explain complex expertise simply and win consultations."}
          </p>
          <div className="stack g1" style={{ marginTop: "4px" }}>
            <p className="mono">
              {"Problems we solve"}
            </p>
            <ul className="list" style={{ fontSize: "15px" }}>
              <li>
                {"Services hard to explain"}
              </li>
              <li>
                {"Partner profiles scattered online"}
              </li>
            </ul>
          </div>
          <span className="more">
            {"See professional services →"}
          </span>
        </Link>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"What changes from one industry to the next"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"The buying journey"}
            </h3>
            <p className="muted">
              {"A patient books in minutes. A factory buyer compares quotes for weeks. Pages follow that pace."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"The rules"}
            </h3>
            <p className="muted">
              {"Healthcare, finance and legal ads have strict policies. We write within them."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"The numbers that matter"}
            </h3>
            <p className="muted">
              {"Bookings, site visits, admissions or RFQs. We track the one that pays your bills."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap split">
        <div className="stack g3">
          <h2>
            {"Your industry isn't listed?"}
          </h2>
          <p className="lead">
            {"Our approach works for most service businesses and long B2B sales cycles. Tell us how your customers buy."}
          </p>
        </div>
        <div>
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Why the industry changes the plan"
      items={[
        {
          title: "People buy differently",
          text: "A parent choosing a school, a buyer sourcing machine parts and someone with a toothache need different pages, different proof and a different speed of reply."
        },
        {
          title: "Rules differ too",
          text: "Health, property, law and accountancy each have limits on what you may claim. We plan the words around those limits from the start."
        },
        {
          title: "The parts that stay the same",
          text: "A fast site, clear words, honest numbers and tracking that counts every enquiry. Those apply to every business we work with.",
          link: {
            label: "See all services",
            href: "/services"
          }
        }
      ]}
    />
    <FaqSection title="Common questions" items={faqs} />
    <ClosingCta
      title={"Tell us how your customers buy"}
      text={"We will suggest the pages, ads and tracking that fit your industry."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
