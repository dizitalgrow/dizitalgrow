// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "What budget do I need for Meta Ads?",
    "answer": "You choose the budget. We suggest a starting amount based on your goal and cost per lead in your category."
  },
  {
    "question": "Is the ad budget part of your fee?",
    "answer": "No. You pay Meta directly. Our management fee is separate and written down."
  },
  {
    "question": "Do you make the ad creatives?",
    "answer": "Yes, we write the copy and design static and simple video creatives. You can also supply your own."
  },
  {
    "question": "How soon will I see leads?",
    "answer": "Usually within the first weeks, but the first month is for learning what works."
  },
  {
    question: "Do Facebook ads still work for small businesses?",
    answer: "Yes, when the offer is clear and someone follows up fast. They suit products and services people don't search for by name."
  },
  {
    question: "Who owns the ad account?",
    answer: "You do. We work inside your Business Portfolio as a partner, so your data and history stay with you."
  },
  {
    question: "Can you run ads that send people to WhatsApp?",
    answer: "Yes. We set up click-to-WhatsApp ads and help you record which chats became customers."
  }
];

export default function MetaAdsBody({ guides }: { guides?: React.ReactNode }) {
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
            {"Meta Ads"}
          </span>
        </nav>
        <h1>
          {"Facebook and Instagram ads that bring "}
          <span className="hl">
            {"leads"}
          </span>
        </h1>
        <p className="lead">
          {"We plan, run and improve Meta campaigns around one goal: real enquiries and sales, not likes."}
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
      <div aria-hidden="true">
        <div className="mock">
          <div className="bar3">
            <i></i>
            <i></i>
            <i></i>
            <span>
              {"instagram.com"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p className="mono muted" style={{ fontSize: "12px", margin: "0 0 8px" }}>
              {"Sponsored"}
            </p>
            <p style={{ font: "700 20px var(--font-head)", color: "#0A0A0A", margin: "0 0 8px" }}>
              {"Book your free trial class"}
            </p>
            <div className="ln" style={{ width: "90%" }}></div>
            <div className="ln" style={{ width: "70%" }}></div>
            <div style={{ border: "1px solid #E4E4E7", height: "120px", background: "#F7F7F7", margin: "12px 0" }}></div>
            <div className="row g2" style={{ justifyContent: "space-between" }}>
              <span className="ln" style={{ width: "40%", margin: "0" }}></span>
              <span className="ln lime" style={{ width: "110px", height: "32px", margin: "0" }}></span>
            </div>
          </div>
        </div>
      </div>
      </HeroStage>
    </section>
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Where Facebook and Instagram budgets leak"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Boosting posts"}
            </h3>
            <p className="muted">
              {"Likes go up. Enquiries don't."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Ad fatigue"}
            </h3>
            <p className="muted">
              {"The same creative runs too long and cost per lead climbs."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Leads that don't exist"}
            </h3>
            <p className="muted">
              {"Meta reports sales your records never show."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Ads that blend in"}
            </h3>
            <p className="muted">
              {"Generic copy gets scrolled past."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"What our Meta Ads management covers"}
          </h2>
        </div>
        <div className="grid4">
          <Tile>
            <h3>
              {"Leads sent to WhatsApp or your CRM"}
            </h3>
            <p className="muted">
              {"No copying from Ads Manager by hand."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Creative testing"}
            </h3>
            <p className="muted">
              {"New hooks and visuals tried each cycle, losers paused."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Conversions API included"}
            </h3>
            <p className="muted">
              {"Server-side tracking so blocked sales still count."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Weekly budget checks"}
            </h3>
            <p className="muted">
              {"Money moves to what works, away from what doesn't."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Who Meta Ads suit best"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Ecommerce stores"}
            </h3>
            <p className="muted">
              {"Brands that need profitable sales and catalogue retargeting."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Local and professional services"}
            </h3>
            <p className="muted">
              {"Businesses that want daily consultation requests."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Startups"}
            </h3>
            <p className="muted">
              {"Teams testing demand with focused audiences."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"How we plan and run your campaigns"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Know the buyer"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Who buys, why, and what stops them."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Build the campaign"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Audiences, offers and three creative angles."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Track it properly"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Pixel plus Conversions API, tested before launch."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Improve weekly"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Pause losers, scale winners, report in plain words."}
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
          {"Why choose DizitalGrow for Meta Ads"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Tracking before spending"}
            </h3>
            <p className="muted">
              {"We fix the Pixel and Conversions API first, so Meta learns from real buyers."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"New creatives every month"}
            </h3>
            <p className="muted">
              {"Fresh ad ideas are tested regularly to avoid fatigue."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Budget checked weekly"}
            </h3>
            <p className="muted">
              {"We move money from weak ad sets to strong ones every week."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Plain reports"}
            </h3>
            <p className="muted">
              {"Cost per lead and sales in a short report, without vanity numbers."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Before you start Meta Ads"
      items={[
        {
          title: "What should happen before the first ad",
          text: "A clear offer, a page or WhatsApp chat ready to receive people, someone who replies quickly, and tracking that has been tested. Ads make whatever you have busier, including the gaps."
        },
        {
          title: "Instant forms, WhatsApp or a landing page?",
          text: "Instant forms bring more leads but many are casual. WhatsApp suits questions and quick sales. A landing page brings fewer, more serious enquiries. We often test two of them with the same offer.",
          link: {
            label: "See landing pages",
            href: "/solutions/landing-pages"
          }
        },
        {
          title: "How we judge a campaign",
          text: "We compare cost per qualified lead and cost per sale with what a customer is worth to you. Reach and likes help us read the creative, but they don't decide the budget.",
          link: {
            label: "Plan your ad budget",
            href: "/tools/ad-budget-calculator"
          }
        },
        {
          title: "Why tracking comes first",
          text: "Browsers and ad blockers hide some results from the Meta Pixel. The Conversions API sends the same events from your server, so Meta has better data to find similar buyers.",
          link: {
            label: "How the Conversions API works",
            href: "/meta-capi"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Questions about Facebook and Instagram ads"}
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
          {"Make Meta Ads work harder with"}
        </h2>
        <div className="grid3 links">
          <Link className="card" href="/meta-capi">
            <h3>
              {"Meta Conversions API"}
            </h3>
            <p className="muted">
              {"Why our tracking is different."}
            </p>
          </Link>
          <Link className="card" href="/services/google-ads">
            <h3>
              {"Google Ads"}
            </h3>
            <p className="muted">
              {"Catch people already searching."}
            </p>
          </Link>
          <Link className="card" href="/solutions/landing-pages">
            <h3>
              {"Landing pages"}
            </h3>
            <p className="muted">
              {"Send ad clicks to a focused page."}
            </p>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <ClosingCta
      title={"Want ads that pay for themselves?"}
      text={"Share your offer and your budget. We'll show you how we'd run the first month."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
