// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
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
  }
];

export default function WebDevelopmentBody({ guides }: { guides?: React.ReactNode }) {
  return (
    <>
    <section className="wrap split" style={{ paddingTop: "56px", paddingBottom: "88px" }}>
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
        <span className="tag mono">
          {"Build · Website development"}
        </span>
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
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"What goes wrong"}
          </p>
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
    <section className="sec">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"What you get"}
          </p>
          <h2>
            {"What your new website includes"}
          </h2>
        </div>
        <div className="grid4">
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"01"}
            </span>
            <h3>
              {"Pages that open in under a second"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Built on Next.js and tested on mid-range phones."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"02"}
            </span>
            <h3>
              {"Words that answer buyer questions"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"What you do, for whom, and why you, on the first screen."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"03"}
            </span>
            <h3>
              {"Google-ready from day one"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Clean headings, sitemap and schema markup built in."}
            </p>
          </div>
          <div className="stack g2" style={{ borderTop: "1px solid #E4E4E7", paddingTop: "20px" }}>
            <span className="mono" style={{ background: "#D5FF40", border: "1px solid #E4E4E7", width: "fit-content", padding: "2px 8px" }}>
              {"04"}
            </span>
            <h3>
              {"Leads sent straight to you"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Form alerts and WhatsApp buttons on every key page."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono muted">
            {"Who it's for"}
          </p>
          <h2>
            {"Who needs a new website"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 01"}
            </p>
            <h3>
              {"Growing businesses"}
            </h3>
            <p className="muted">
              {"You need a site that wins bigger clients."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 02"}
            </p>
            <h3>
              {"Local service providers"}
            </h3>
            <p className="muted">
              {"Clinics, consultants and firms that want steady local enquiries."}
            </p>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <p className="mono muted">
              {"Profile 03"}
            </p>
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
    <section className="sec ink">
      <div className="wrap stack g5">
        <div className="stack g2">
          <p className="mono" style={{ color: "#D5FF40" }}>
            {"How we do it"}
          </p>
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
    <section className="sec">
      <div className="wrap stack g5">
        <h2>
          {"Why choose DizitalGrow for website development"}
        </h2>
        <div className="grid4">
          <div className="card">
            <span className="num">
              {"01"}
            </span>
            <h3>
              {"Built for phones first"}
            </h3>
            <p className="muted">
              {"Most of your visitors use a phone, so we design and test there before desktop."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"02"}
            </span>
            <h3>
              {"SEO set up at launch"}
            </h3>
            <p className="muted">
              {"Titles, page structure, speed and schema are done before go-live, not added later."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"03"}
            </span>
            <h3>
              {"Enquiries go where you are"}
            </h3>
            <p className="muted">
              {"Forms reach your inbox and WhatsApp, and each one is tracked to its source."}
            </p>
          </div>
          <div className="card">
            <span className="num">
              {"04"}
            </span>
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
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <p className="mono muted">
            {"FAQ"}
          </p>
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
    <section className="sec sm sand">
      <div className="wrap stack g4">
        <h2>
          {"Pair your website with"}
        </h2>
        <div className="grid3">
          <Link className="card" href="/services/seo-visibility">
            <h3>
              {"SEO and visibility"}
            </h3>
            <p className="muted">
              {"Get the new site found."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/services/conversion-tracking">
            <h3>
              {"Conversion tracking"}
            </h3>
            <p className="muted">
              {"Count every enquiry it brings."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
          <Link className="card" href="/solutions/business-websites">
            <h3>
              {"Business websites"}
            </h3>
            <p className="muted">
              {"See the full launch package."}
            </p>
            <span className="more">
              {"Go →"}
            </span>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <section className="sec ink">
      <div className="wrap stack g3" style={{ alignItems: "center", textAlign: "center" }}>
        <h2>
          {"Ready for a site that works as hard as you?"}
        </h2>
        <p className="lead" style={{ color: "#B0B0B0" }}>
          {"Tell us what you sell and who buys it. We'll suggest the pages you need."}
        </p>
        <div className="row g2" style={{ justifyContent: "center", marginTop: "8px" }}>
          <Link className="btn p" href="/contact">
            {"Discuss your project"}
          </Link>
          <a className="btn" href="https://wa.me/919187126193" target="_blank" rel="noopener noreferrer">
            {"Chat on WhatsApp"}
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
