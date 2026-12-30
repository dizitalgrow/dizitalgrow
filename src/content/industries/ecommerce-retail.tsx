// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How does Meta CAPI help an online store?",
    "answer": "It reports purchases from your server, so blocked browsers no longer hide sales from Meta."
  },
  {
    "question": "Can you work on our existing Shopify store?",
    "answer": "Yes. We can fix tracking and speed without a rebuild."
  },
  {
    "question": "Do you set up Google Shopping?",
    "answer": "Yes, including the Merchant Center feed and product schema."
  },
  {
    question: "Should a D2C brand start with Meta or Google ads?",
    answer: "Meta is good at showing a new product to people who have never heard of it. Google Shopping works when people already search for that type of product."
  },
  {
    question: "How do I reduce cash on delivery returns?",
    answer: "Confirm orders on WhatsApp, show the delivery date clearly and offer a small benefit for paying online."
  }
];

export default function EcommerceRetailBody() {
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
            {"Ecommerce and retail"}
          </span>
        </nav>
        <h1>
          {"Online stores that sell more and track "}
          <span className="hl">
            {"every order"}
          </span>
        </h1>
        <p className="lead">
          {"For D2C brands and retail stores. Fast shopping on phones, and purchase data your ads can trust."}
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
              {"brand.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <div className="row g2" style={{ justifyContent: "space-between", marginBottom: "12px" }}>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0" }}>
                {"Bestsellers"}
              </p>
              <span className="ln ink" style={{ width: "60px", margin: "0" }}></span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
              <div style={{ border: "1px solid #E4E4E7", background: "#fff" }}>
                <div style={{ height: "70px", background: "#F7F7F7", borderBottom: "1px solid #E4E4E7" }}></div>
                <div style={{ padding: "8px" }}>
                  <div className="ln" style={{ margin: "0 0 6px" }}></div>
                  <div className="ln ink" style={{ width: "40%", margin: "0" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </HeroStage>
    </section>
    <section className="sec sand sx-problems">
      <div className="wrap stack g5">
        <h2>
          {"What holds ecommerce and retail businesses back"}
        </h2>
        <div className="grid4">
          <div className="card">
            <p>
              {"Mobile carts abandoned at checkout"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Sales hidden from ads by blockers and iPhone privacy"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Product feeds missing or broken"}
            </p>
          </div>
          <div className="card">
            <p>
              {"Ad spend not tied to real orders"}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <h2>
          {"What a ecommerce and retail website needs"}
        </h2>
        <div className="grid2">
          <Tile>
            <h3>
              {"Fast storefront"}
            </h3>
            <p className="muted">
              {"Instant product pages and smooth image swaps."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Server-side tracking"}
            </h3>
            <p className="muted">
              {"Meta CAPI and GA4 purchases, counted once."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Shopping feeds"}
            </h3>
            <p className="muted">
              {"Google Merchant Center and Meta Catalog for retargeting."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Easy mobile checkout"}
            </h3>
            <p className="muted">
              {"UPI, cards, net banking and COD with address autofill."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we help ecommerce and retail teams"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Store audit"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Where shoppers drop off today."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Storefront build"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Fast Next.js store with optimised images."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Tracking"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"CAPI and Enhanced Conversions, deduplicated."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Scale ads"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Shopping, Search and Meta Advantage+."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sand sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why ecommerce and retail teams choose DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Speed that sells"}
            </h3>
            <p className="muted">
              {"Fast product pages and a short checkout on mobile."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Server-side purchase data"}
            </h3>
            <p className="muted">
              {"CAPI and Enhanced Conversions keep ad data accurate."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Catalogue ads ready"}
            </h3>
            <p className="muted">
              {"Feeds for Google Shopping and Meta Advantage+ catalogue ads."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="Growing an online store without guessing"
      items={[
        {
          title: "Repeat customers pay for the ads",
          text: "The first order often makes little profit once ads and shipping are paid. Reorder reminders, bundles and good packaging bring people back without another click to pay for."
        },
        {
          title: "Product pages do the selling",
          text: "Show real photos, size or fit help, delivery time, return rules and honest reviews. If a customer has to ask on Instagram, the page is missing something.",
          link: {
            label: "See ecommerce websites",
            href: "/solutions/ecommerce-websites"
          }
        },
        {
          title: "Know which products to advertise",
          text: "Push items with enough margin and stock. A bestseller with a thin margin can lose money on every ad order.",
          link: {
            label: "Check your margin",
            href: "/tools/profit-margin-calculator"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Ecommerce and retail questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Related"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/solutions/ecommerce-websites">
              {"Ecommerce websites"}
            </Link>
            <Link className="chip" href="/meta-capi">
              {"Meta CAPI"}
            </Link>
            <Link className="chip" href="/services/google-ads">
              {"Google Ads"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Selling online?"}
      text={"Send your store link. We'll show where orders and data are slipping."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
