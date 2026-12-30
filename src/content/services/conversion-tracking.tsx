// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "What is GA4?",
    "answer": "Google Analytics 4, the free tool that shows what visitors do on your site."
  },
  {
    "question": "What is Google Tag Manager?",
    "answer": "A tool that holds all your tracking codes in one place, so changes don't need a developer."
  },
  {
    "question": "Can you track WhatsApp clicks?",
    "answer": "Yes, as a conversion event in GA4, Google Ads and Meta."
  },
  {
    "question": "Do you work with Shopify or WordPress sites?",
    "answer": "Yes. Tracking works on most platforms, not only sites we build."
  },
  {
    question: "How much does GA4 setup cost?",
    answer: "It depends on how many actions, platforms and sites need tracking. We audit what you have, then give a fixed price."
  },
  {
    question: "How do I know my tracking is broken?",
    answer: "Compare last month's leads in GA4 or your ad account with your own list. If they are far apart, something is wrong."
  },
  {
    question: "Will tracking slow down my website?",
    answer: "A few tags loaded properly make little difference. Old and duplicate tags do slow pages, so we remove them."
  }
];

export default function ConversionTrackingBody({ guides }: { guides?: React.ReactNode }) {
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
            {"Conversion tracking and analytics"}
          </span>
        </nav>
        <h1>
          {"Know which ad brought each "}
          <span className="hl">
            {"customer"}
          </span>
        </h1>
        <p className="lead">
          {"GA4, Google Tag Manager and ad platform tracking set up so every call, form, WhatsApp click and sale is counted once."}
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
              {"analytics.google.com"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0 0 14px" }}>
              {"Leads by source"}
            </p>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Google Ads"}
            </p>
            <div className="bar">
              <i style={{ width: "78%" }}></i>
            </div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Meta Ads"}
            </p>
            <div className="bar">
              <i style={{ width: "61%" }}></i>
            </div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"Organic search"}
            </p>
            <div className="bar">
              <i style={{ width: "44%" }}></i>
            </div>
            <p className="mono" style={{ fontSize: "12px", margin: "10px 0 4px", color: "#555555" }}>
              {"WhatsApp"}
            </p>
            <div className="bar">
              <i style={{ width: "36%" }}></i>
            </div>
            <p className="mono muted" style={{ fontSize: "12px", marginTop: "12px" }}>
              {"Sample layout · not client data"}
            </p>
          </div>
        </div>
      </div>
      </HeroStage>
    </section>
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Signs your tracking is broken"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Leads that never arrive"}
            </h3>
            <p className="muted">
              {"Ad platforms claim results your records don't show."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Broken tags"}
            </h3>
            <p className="muted">
              {"A site update quietly stops conversions recording."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Double counting"}
            </h3>
            <p className="muted">
              {"The same sale counted twice makes ROI look better than it is."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"No idea what works"}
            </h3>
            <p className="muted">
              {"You can't see which channel or keyword found your best customers."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"What a tracking setup includes"}
          </h2>
        </div>
        <div className="grid4">
          <Tile>
            <h3>
              {"Ad spend tied to real revenue"}
            </h3>
            <p className="muted">
              {"See cost per lead and cost per sale you can trust."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"One clean naming system"}
            </h3>
            <p className="muted">
              {"The same event names across GA4, Google and Meta."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"WhatsApp and calls counted"}
            </h3>
            <p className="muted">
              {"Not just forms. Every way people reach you."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Better ad optimisation"}
            </h3>
            <p className="muted">
              {"Clean data teaches Google and Meta who your buyers are."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Who needs proper tracking"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Anyone running paid ads"}
            </h3>
            <p className="muted">
              {"If you spend on ads, you need to know your return."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Ecommerce stores"}
            </h3>
            <p className="muted">
              {"Purchases and order values tracked across channels."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Lead generation businesses"}
            </h3>
            <p className="muted">
              {"Forms, calls, bookings and WhatsApp in one view."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"How we set up and test tracking"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Audit what exists"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"We test every tag and event you have now."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Write a tracking plan"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Which actions matter and what each is called."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Install and connect"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"GTM, GA4, Google Ads, Meta Pixel and CAPI."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Verify and hand over"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Test events, check dashboards, train your team."}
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
          {"Why choose DizitalGrow for conversion tracking and analytics"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Every source counted"}
            </h3>
            <p className="muted">
              {"Calls, forms, WhatsApp clicks and sales all report to GA4 and your ad accounts."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Counted once"}
            </h3>
            <p className="muted">
              {"Deduplication stops one sale from showing up twice."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Tested before handover"}
            </h3>
            <p className="muted">
              {"We trigger every event and check it arrives before we sign off."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Documented for you"}
            </h3>
            <p className="muted">
              {"You get a simple list of every event and where it fires."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="What a proper setup covers"
      items={[
        {
          title: "Which actions we count",
          text: "Form submissions, calls, WhatsApp clicks, bookings, purchases and their value. We separate real conversions from small actions such as page scrolls, so your reports show what matters."
        },
        {
          title: "Consent and privacy",
          text: "India's data protection rules and the ad platforms both expect you to be clear about data. We help you collect only what you need, explain it in your privacy policy and avoid sending sensitive details."
        },
        {
          title: "Why Google Ads and GA4 disagree",
          text: "They count at different times and give credit differently. A small gap is normal. A large gap usually means a missing tag, a double count or a broken thank-you page. We find out which."
        },
        {
          title: "When server-side tracking is worth it",
          text: "If you spend steadily on Meta or Google, or sell online, sending events from the server recovers results that browsers block. For a small site with no ads, a clean GA4 setup is enough.",
          link: {
            label: "See the Conversions API",
            href: "/meta-capi"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Questions about conversion tracking"}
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
          {"Use your tracking data with"}
        </h2>
        <div className="grid3 links">
          <Link className="card" href="/meta-capi">
            <h3>
              {"Meta Conversions API"}
            </h3>
            <p className="muted">
              {"Add server-side tracking for Meta."}
            </p>
          </Link>
          <Link className="card" href="/services/google-ads">
            <h3>
              {"Google Ads"}
            </h3>
            <p className="muted">
              {"Feed clean data into your campaigns."}
            </p>
          </Link>
          <Link className="card" href="/services/meta-ads">
            <h3>
              {"Meta Ads"}
            </h3>
            <p className="muted">
              {"Run ads on top of solid tracking."}
            </p>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <ClosingCta
      title={"Not sure your numbers are right?"}
      text={"Ask for a tracking audit. We'll show what is counted, what is missed and what is doubled."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
