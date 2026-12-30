// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Why not send ads to the homepage?",
    "answer": "A homepage offers many choices. A landing page offers one, so more people take it."
  },
  {
    "question": "How many landing pages do I need?",
    "answer": "Usually one per offer or main keyword group."
  },
  {
    "question": "Can you A/B test versions?",
    "answer": "Yes. We can split traffic between two headlines or layouts."
  },
  {
    question: "How much does a landing page cost?",
    answer: "It depends on the copy, design and any forms or booking tools. A single page costs much less than a website, and we quote it as a fixed price."
  },
  {
    question: "Can you build a landing page on my existing site?",
    answer: "Yes. It can sit on your current domain or on a subdomain, with its own design."
  },
  {
    question: "Should a landing page be indexed on Google?",
    answer: "Pages made only for one ad are often kept out of search. A page for a lasting service can do both jobs."
  }
];

export default function LandingPagesBody() {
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
            {"Landing pages"}
          </span>
        </nav>
        <h1>
          {"Landing pages built for your "}
          <span className="hl">
            {"ads"}
          </span>
        </h1>
        <p className="lead">
          {"One page, one message, one action. Made to match your Google or Meta ad so more clicks turn into leads."}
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
              {"offer.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Get your free quote"}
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
          {"Who landing pages are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Google and Meta advertisers"}
            </h3>
            <p className="muted">
              {"A page that matches each keyword or ad."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Launches and offers"}
            </h3>
            <p className="muted">
              {"New products, webinars or seasonal promotions."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Lead generation"}
            </h3>
            <p className="muted">
              {"Pre-qualified enquiries from motivated people."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"What landing pages give you"}
          </h2>
          <ul className="list">
            <li>
              {"Higher Quality Score, lower cost per click"}
            </li>
            <li>
              {"Headline matches the ad, so people stay"}
            </li>
            <li>
              {"No menu to wander off through"}
            </li>
            <li>
              {"Loads in under a second on mobile data"}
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
                  {"The landing page"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Hook, problem, solution, proof, FAQ and a sticky form."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Thank-you page"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"What happens next, and the conversion trigger."}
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
          {"Included in every landing page"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Light"}
            </h3>
            <p className="muted">
              {"No extra scripts slowing it down."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Tracked"}
            </h3>
            <p className="muted">
              {"Enhanced Conversions and Meta CAPI events."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"UTMs kept"}
            </h3>
            <p className="muted">
              {"Campaign and keyword saved with each lead."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Instant leads"}
            </h3>
            <p className="muted">
              {"Sent to WhatsApp or your CRM right away."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we build your landing page"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Match the ad"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Headline and offer aligned to your best ad."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Write and design"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Persuasive copy, zero distractions."}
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
              {"Next.js page with bot-proof form."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Test tracking"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Pixels, redirects and lead alerts checked."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build your landing page with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Matches the ad"}
            </h3>
            <p className="muted">
              {"Headline and offer mirror the ad, so visitors know they are in the right place."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Loads in under two seconds"}
            </h3>
            <p className="muted">
              {"No heavy themes or sliders, just what the visitor needs."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Leads go straight to you"}
            </h3>
            <p className="muted">
              {"Each form reaches WhatsApp or your CRM, tagged with its campaign."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      title="What makes a landing page convert"
      items={[
        {
          title: "One page, one promise",
          text: "The headline repeats what the ad promised. The rest of the page answers the doubts that stop people: price range, what is included, how long it takes and who they will deal with."
        },
        {
          title: "Form or WhatsApp button?",
          text: "Ask only for what you need to call back, usually a name and a phone number. Many people in India prefer to chat, so we often offer both and measure which brings better customers.",
          link: {
            label: "Create a WhatsApp link",
            href: "/tools/whatsapp-link-generator"
          }
        },
        {
          title: "How to tell if it works",
          text: "Divide leads by visitors to get the conversion rate, then check how many of those leads were serious. We change one thing at a time so you know what made the difference.",
          link: {
            label: "Get tracking set up",
            href: "/services/conversion-tracking"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Landing pages questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Services inside this solution"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/google-ads">
              {"Google Ads"}
            </Link>
            <Link className="chip" href="/services/meta-ads">
              {"Meta Ads"}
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
      title={"Stop paying for clicks that bounce."}
      text={"Share your ad and your offer. We'll design the page that matches it."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
