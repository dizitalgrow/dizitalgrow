// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How long does a business website take?",
    "answer": "It depends on the number of pages and features. You get fixed dates in the written plan before we start."
  },
  {
    "question": "Will I be able to edit the content?",
    "answer": "Yes. We can connect a CMS like Sanity so you can change text and images without a developer."
  },
  {
    "question": "Do you write the copy?",
    "answer": "Yes. We write plain, clear copy with you, then design around it."
  },
  {
    "question": "Why Next.js and not WordPress?",
    "answer": "Next.js pages load faster and need fewer plugins, which means fewer security updates."
  },
  {
    question: "How much does a business website cost in India?",
    answer: "It depends on the pages, the copy and the features. You get an itemised price in writing before any work starts, with no charge for the first call."
  },
  {
    question: "Will I own the website?",
    answer: "Yes. The domain, hosting account and code are in your name."
  },
  {
    question: "Can you redesign my existing WordPress site?",
    answer: "Yes. We can improve it where it is, or move the content to a faster Next.js site with redirects in place."
  }
];

export default function WebDevelopmentBody({ guides }: { guides?: React.ReactNode }) {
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
            {"Website development"}
          </span>
        </nav>
        <h1>
          {"Website development that brings "}
          <span className="hl">
            {"enquiries"}
          </span>
        </h1>
        <p className="lead">
          {"A business website that loads fast, explains what you sell, and makes it easy to call, message or buy."}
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
              {"yourbusiness.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 26px/1.1 var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Your offer in one line"}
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
        <div className="stack g2">
          <h2>
            {"Why most small business sites don't bring calls"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Looks out of date"}
            </h3>
            <p className="muted">
              {"Visitors judge you in seconds. An old design loses trust."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Slow on phones"}
            </h3>
            <p className="muted">
              {"Most Indians browse on mobile. Slow pages get closed."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Confusing pages"}
            </h3>
            <p className="muted">
              {"If people can't find the next step, they don't take it."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Invisible to Google"}
            </h3>
            <p className="muted">
              {"No clean structure or schema, so search engines skip you."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"What your new website includes"}
          </h2>
        </div>
        <div className="grid4">
          <Tile>
            <h3>
              {"Pages that open in under a second"}
            </h3>
            <p className="muted">
              {"Built on Next.js and tested on mid-range phones."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Words that answer buyer questions"}
            </h3>
            <p className="muted">
              {"What you do, for whom, and why you, on the first screen."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Google-ready from day one"}
            </h3>
            <p className="muted">
              {"Clean headings, sitemap and schema markup built in."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Leads sent straight to you"}
            </h3>
            <p className="muted">
              {"Form alerts and WhatsApp buttons on every key page."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Who needs a new website"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Growing businesses"}
            </h3>
            <p className="muted">
              {"You need a site that wins bigger clients."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Local service providers"}
            </h3>
            <p className="muted">
              {"Clinics, consultants and firms that want steady local enquiries."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Personal brands"}
            </h3>
            <p className="muted">
              {"Founders and experts who want to be found and trusted."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"From first call to live site"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Map the pages"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"We plan which pages you need and what each must say."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Write and design"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Plain copy first, then the layout around it."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Build and test"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Next.js build, checked on phones, tablets and desktops."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Launch and track"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Go live with forms, WhatsApp and GA4 already counting."}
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
          {"Why choose DizitalGrow for website development"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Built for phones first"}
            </h3>
            <p className="muted">
              {"Most of your visitors use a phone, so we design and test there before desktop."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"SEO set up at launch"}
            </h3>
            <p className="muted">
              {"Titles, page structure, speed and schema are done before go-live, not added later."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Enquiries go where you are"}
            </h3>
            <p className="muted">
              {"Forms reach your inbox and WhatsApp, and each one is tracked to its source."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Easy to edit"}
            </h3>
            <p className="muted">
              {"You can change text and photos yourself without calling a developer."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Planning a new business website"
      items={[
        {
          title: "What decides the cost of a website",
          text: "The number of different page layouts, who writes the copy, and features such as booking, payments or a second language. We list each item in the quote with its price, so you can remove what you don't need yet.",
          link: {
            label: "See how a project runs",
            href: "/process"
          }
        },
        {
          title: "How many pages do you need?",
          text: "Most small companies start well with five to eight: home, one page for each main service, about, work and contact. Add city pages or a blog later, when you have something useful to put on them."
        },
        {
          title: "New website or fix the old one?",
          text: "If the site loads fast, works on phones and only the words are weak, a rewrite may be enough. If it is slow, hard to edit or not built for mobile, a rebuild usually costs less than repeated repairs. We tell you which one applies after we look at it."
        },
        {
          title: "What we need from you",
          text: "Your logo, photos you own, a list of services and one person who can approve things. If you don't have copy, a short call is enough for us to write the first draft."
        },
        {
          title: "Moving without losing your Google traffic",
          text: "We list every old address, redirect each one to its new page, keep titles and content that already bring visitors, and watch Search Console after launch.",
          link: {
            label: "Read about our SEO work",
            href: "/services/seo-visibility"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Questions about website projects"}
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
          {"Pair your website with"}
        </h2>
        <div className="grid3 links">
          <Link className="card" href="/services/seo-visibility">
            <h3>
              {"SEO and visibility"}
            </h3>
            <p className="muted">
              {"Get the new site found."}
            </p>
          </Link>
          <Link className="card" href="/services/conversion-tracking">
            <h3>
              {"Conversion tracking"}
            </h3>
            <p className="muted">
              {"Count every enquiry it brings."}
            </p>
          </Link>
          <Link className="card" href="/solutions/landing-pages">
            <h3>
              {"Landing pages"}
            </h3>
            <p className="muted">
              {"Give each ad its own page."}
            </p>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <ClosingCta
      title={"Ready for a site that works as hard as you?"}
      text={"Tell us what you sell and who buys it. We'll suggest the pages you need."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
