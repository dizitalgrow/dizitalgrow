// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "Can you move our store from Shopify or WooCommerce?",
    "answer": "Yes. We move products, customers and SEO redirects so rankings don't drop."
  },
  {
    "question": "Which payment options can you add?",
    "answer": "Razorpay, Stripe, UPI and cash on delivery are common choices."
  },
  {
    "question": "Will Meta see all my sales?",
    "answer": "With the Conversions API, Meta sees far more of them, counted once."
  },
  {
    question: "How much does an ecommerce website cost in India?",
    answer: "It depends on the platform, the number of product types, payments and shipping connections. The quote lists each part."
  },
  {
    question: "Can you connect delivery partners?",
    answer: "Yes, if the courier or shipping service has an API or a plugin for your platform."
  },
  {
    question: "Can I manage products and orders myself?",
    answer: "Yes. You get an admin panel for stock, prices, orders and offers, and a walkthrough at handover."
  }
];

export default function EcommerceWebsitesBody() {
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
            {"Ecommerce websites"}
          </span>
        </nav>
        <h1>
          {"Online stores that load fast and "}
          <span className="hl">
            {"sell"}
          </span>
        </h1>
        <p className="lead">
          {"Clean catalogues, quick mobile checkout and server-side purchase tracking, so your ads learn from real orders."}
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
              {"store.example.in"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <div className="row g2" style={{ justifyContent: "space-between", marginBottom: "12px" }}>
              <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A", margin: "0" }}>
                {"New arrivals"}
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
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <h2>
          {"Who ecommerce websites are for"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"D2C brands"}
            </h3>
            <p className="muted">
              {"Fashion, wellness and lifestyle brands growing online sales."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Boutique retailers"}
            </h3>
            <p className="muted">
              {"Shops moving from walk-ins to shipping across India."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Product makers"}
            </h3>
            <p className="muted">
              {"Manufacturers selling direct to customers."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"What ecommerce websites give you"}
          </h2>
          <ul className="list">
            <li>
              {"Fewer abandoned carts on phones"}
            </li>
            <li>
              {"Prices, shipping and returns shown up front"}
            </li>
            <li>
              {"Every purchase reported to Meta and Google"}
            </li>
            <li>
              {"Payments by UPI, cards and cash on delivery"}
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
                  {"Store home"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Collections, bestsellers and offers."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Collection pages"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Filters, sorting and quick previews."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Product pages"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Gallery, price, stock, specs and reviews."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Cart and checkout"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Fast payment and delivery estimate."}
                </p>
              </div>
            </div>
            <div className="row g3" style={{ padding: "18px 24px", borderBottom: "1px solid #E4E4E7", flexWrap: "nowrap" }}>
              <div>
                <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>
                  {"Account"}
                </p>
                <p className="muted" style={{ fontSize: "15px" }}>
                  {"Order tracking, receipts and reorders."}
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
          {"Included in every ecommerce website"}
        </h2>
        <div className="grid4">
          <Tile>
            <h3>
              {"Tracking"}
            </h3>
            <p className="muted">
              {"Meta CAPI purchase events with deduplication."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Shopping"}
            </h3>
            <p className="muted">
              {"Google Merchant Center feed and product schema."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Payments"}
            </h3>
            <p className="muted">
              {"Razorpay, Stripe, UPI and COD."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Alerts"}
            </h3>
            <p className="muted">
              {"Order emails and SMS sent automatically."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sx-steps">
      <div className="wrap stack g5">
        <h2>
          {"How we build your ecommerce website"}
        </h2>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Catalogue"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Categories, variants and filters."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Storefront"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Next.js shop with instant cart updates."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Payments and shipping"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Gateways and courier APIs connected."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Tracking"}
            </h3>
            <p className="muted" style={{ fontSize: "15px" }}>
              {"Server-side purchase tracking tested."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-why">
      <div className="wrap stack g5">
        <h2>
          {"Why build your ecommerce website with DizitalGrow"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Checkout built for India"}
            </h3>
            <p className="muted">
              {"UPI, cards, wallets and COD, with a short mobile checkout."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Purchase data you can trust"}
            </h3>
            <p className="muted">
              {"Meta CAPI and Google Enhanced Conversions set up at launch."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Feeds ready for Shopping ads"}
            </h3>
            <p className="muted">
              {"Product feeds for Google Merchant Center and Meta catalogues."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      title="Choosing and running an online store"
      items={[
        {
          title: "Shopify, WooCommerce or a custom store?",
          text: "Shopify is quick to start and simple to run. WooCommerce suits sites already on WordPress. A custom store makes sense when speed, an unusual catalogue or special checkout rules matter. We recommend the one that fits, even if it is the smaller job."
        },
        {
          title: "What stops people at checkout",
          text: "Surprise delivery charges, forced sign-up, slow pages and unclear returns. Show the full price early, let people buy as a guest, and offer UPI, cards and cash on delivery if you can handle it."
        },
        {
          title: "Product pages do the selling",
          text: "Show real photos, size or fit help, delivery time, return rules and honest reviews. If a customer has to ask on Instagram, the page is missing something."
        },
        {
          title: "Repeat customers pay for the ads",
          text: "The first order often makes little profit once ads and shipping are paid. Reorder reminders and bundles bring people back without another click to pay for."
        },
        {
          title: "Know your margin before you advertise",
          text: "Work out what is left after product cost, shipping, returns and fees. That number tells you how much you can spend to win an order.",
          link: {
            label: "Find your break-even ROAS",
            href: "/tools/roas-calculator"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Ecommerce websites questions"}
          </h2>
          <p className="mono" style={{ marginTop: "16px" }}>
            {"Services inside this solution"}
          </p>
          <div className="row g1">
            <Link className="chip" href="/services/web-development">
              {"Website development"}
            </Link>
            <Link className="chip" href="/meta-capi">
              {"Meta CAPI"}
            </Link>
            <Link className="chip" href="/services/meta-ads">
              {"Meta Ads"}
            </Link>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Ready to sell online properly?"}
      text={"Tell us how many products you have and how you ship. We'll plan the store."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
