// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Can I publish articles myself?",
    "answer": "Yes. We set up a CMS like Sanity so you can write and publish from any browser."
  },
  {
    "question": "How long does a personal website take?",
    "answer": "Usually 2 to 3 weeks once your bio and photos are ready."
  },
  {
    "question": "Do I need professional photos?",
    "answer": "They help a lot. We can work with what you have and mark where better photos would go."
  },
  {
    question: "How much does a personal website cost?",
    answer: "It depends on the number of pages and if you want a blog or booking. A one-page site costs less than a full site with articles. You get a written price first."
  },
  {
    question: "Do I need a website if I have LinkedIn?",
    answer: "LinkedIn helps people find you there. A website gives you a home that ranks for your name and that no platform can change."
  }
];

export default function PersonalWebsitesBody() {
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
            {"Personal websites"}
          </span>
        </nav>
        <h1>
          {"Personal websites that win you "}
          <span className="hl">
            {"clients"}
          </span>
        </h1>
        <p className="lead">
          {"A site with your name on it that shows your expertise and brings in consulting work, speaking invites and job offers."}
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
              {"yourname.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 26px/1.1 var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Advice that moves your career"}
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
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <h2>
          {"Who personal websites are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Consultants and advisors"}
            </h3>
            <p className="muted">
              {"Prove your credentials and book discovery calls."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Founders and executives"}
            </h3>
            <p className="muted">
              {"One home for your ideas, press and investor links."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Specialists and creators"}
            </h3>
            <p className="muted">
              {"Own your audience instead of renting it from social apps."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"What personal websites give you"}
          </h2>
          <ul className="list">
            <li>
              {"People find you when they search your name"}
            </li>
            <li>
              {"Your credentials are clear and checkable"}
            </li>
            <li>
              {"Enquiries come to you, not to a social inbox"}
            </li>
            <li>
              {"You publish articles without a developer"}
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
                  {"Home"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Who you are, what you're known for, one clear next step."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"About"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Your story, credentials and press mentions."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Services"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Your advisory packages and how to engage."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Writing"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Articles and essays that rank on Google."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Contact"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"A booking calendar or short enquiry form."}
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
          {"Included in every personal website"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Clean type"}
            </h3>
            <p className="muted">
              {"Strong, readable type that signals authority."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Fast"}
            </h3>
            <p className="muted">
              {"Static pages that load in under a second."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Findable"}
            </h3>
            <p className="muted">
              {"Person schema linking your real profiles."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Easy to update"}
            </h3>
            <p className="muted">
              {"A simple CMS for posts and pages."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we build your personal website"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Positioning"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Your core message, audience and enquiry path."}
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
              {"A light, mobile-first Next.js site in your style."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Publishing"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"A CMS set up so you can write anytime."}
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
              {"Go live, verify in Search Console, test bookings."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build your personal website with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Your voice, not a template"}
            </h3>
            <p className="muted">
              {"We write the pages with you, so they sound like you talk."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Ready for search"}
            </h3>
            <p className="muted">
              {"Your name, topics and articles are set up to rank on Google."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Simple to update"}
            </h3>
            <p className="muted">
              {"Add articles, talks and press mentions yourself."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      title="Personal website questions, answered"
      items={[
        {
          title: "What a personal website should do",
          text: "When someone hears your name, they search for it. Your site should be what they find first, say what you do in one line and make it easy to contact you. LinkedIn is useful, but you don't control what it shows."
        },
        {
          title: "What to put on the first page",
          text: "A clear photo, one sentence about who you help, two or three pieces of proof you can back up, and one action. Save the full story for the About page."
        },
        {
          title: "Domain and email",
          text: "Your own name as a domain looks professional and stays with you when you change jobs. We help you register it in your name and set up a matching email address.",
          link: {
            label: "See portfolio websites",
            href: "/solutions/portfolio-websites"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Personal websites questions"}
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
            <Link className="chip" href="/services/conversion-tracking">
              {"Conversion tracking"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Ready to own your name online?"}
      text={"Tell us what you want to be known for. We'll plan the pages around it."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
