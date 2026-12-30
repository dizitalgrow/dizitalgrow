// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HeroStage } from "@/components/sections/HeroStage";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How long does SEO take?",
    "answer": "Usually months, not weeks. Technical fixes help quickly; rankings for competitive terms take longer."
  },
  {
    "question": "Do you guarantee first position?",
    "answer": "No. Nobody controls Google. We guarantee honest work and clear reporting."
  },
  {
    "question": "What is local SEO?",
    "answer": "Showing up in Google Maps and city searches, mostly through your Business Profile, reviews and local pages."
  },
  {
    "question": "Will you write the content?",
    "answer": "Yes. We plan and write it, and you check it for accuracy."
  },
  {
    question: "How much does SEO cost in India?",
    answer: "It depends on the size of the site, the competition and how much content is needed. We quote for a defined list of work, not a vague monthly package."
  },
  {
    question: "Is SEO better than Google Ads?",
    answer: "They do different jobs. Ads bring visitors straight away while you pay. SEO takes longer and keeps working after the work is done. Many businesses use both."
  },
  {
    question: "Do you do SEO for a site you didn't build?",
    answer: "Yes, on most platforms, including WordPress and Shopify."
  }
];

export default function SeoVisibilityBody({ guides }: { guides?: React.ReactNode }) {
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
            {"SEO and visibility"}
          </span>
        </nav>
        <h1>
          {"Get found on Google without paying per "}
          <span className="hl">
            {"click"}
          </span>
        </h1>
        <p className="lead">
          {"Technical fixes, clear page structure and useful content, so search engines and AI answers understand and recommend you."}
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
              {"google.com/search"}
            </span>
          </div>
          <div style={{ padding: "22px" }}>
            <p style={{ font: "700 26px/1.1 var(--font-head)", color: "#0A0A0A", margin: "0 0 12px" }}>
              {"Your page as a Google result"}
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
            {"Why your site doesn't show up on Google"}
          </h2>
        </div>
        <div className="grid4">
          <div className="card">
            <h3>
              {"You don't show up"}
            </h3>
            <p className="muted">
              {"Searches for your service show only competitors."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"All leads come from ads"}
            </h3>
            <p className="muted">
              {"When the budget stops, so does the phone."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Pages Google can't read"}
            </h3>
            <p className="muted">
              {"Messy structure and missing tags block indexing."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Missing from AI answers"}
            </h3>
            <p className="muted">
              {"Google AI Overviews skip sites with unclear content."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec sx-bento">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"What our SEO work covers"}
          </h2>
        </div>
        <div className="grid4">
          <Tile>
            <h3>
              {"Visits that don't cost per click"}
            </h3>
            <p className="muted">
              {"Organic traffic that builds month after month."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"A clean technical base"}
            </h3>
            <p className="muted">
              {"Fast pages, tidy sitemap and valid schema."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"A stronger Google Business Profile"}
            </h3>
            <p className="muted">
              {"For businesses that serve a city or region."}
            </p>
          </Tile>
          <Tile>
            <h3>
              {"Content that answers questions"}
            </h3>
            <p className="muted">
              {"Written so people and AI search both understand it."}
            </p>
          </Tile>
        </div>
      </div>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Who benefits most from SEO"}
          </h2>
        </div>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Local and regional businesses"}
            </h3>
            <p className="muted">
              {"Firms that want to win their city's searches."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Consultants and authors"}
            </h3>
            <p className="muted">
              {"Experts who want steady sign-ups from search."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Niche B2B providers"}
            </h3>
            <p className="muted">
              {"Companies with high-value, specific searches."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink sx-steps">
      <div className="wrap stack g5">
        <div className="stack g2">
          <h2>
            {"Our SEO method, month by month"}
          </h2>
        </div>
        <div className="grid4">
          <div className="step">
            <span className="n">
              {"1"}
            </span>
            <h3>
              {"Audit the site"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Crawl, speed, indexing and the searches you should own."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"2"}
            </span>
            <h3>
              {"Fix the foundation"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Titles, headings, links, schema and sitemap."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"3"}
            </span>
            <h3>
              {"Plan content"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Pages and guides for real buyer questions."}
            </p>
          </div>
          <div className="step">
            <span className="n">
              {"4"}
            </span>
            <h3>
              {"Earn trust"}
            </h3>
            <p style={{ fontSize: "15px", color: "#B0B0B0" }}>
              {"Reviews, mentions and links from relevant sites."}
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
          {"Why choose DizitalGrow for SEO and visibility"}
        </h2>
        <div className="grid4">
          <div className="card">
            <h3>
              {"Technical fixes first"}
            </h3>
            <p className="muted">
              {"Speed, indexing and structure come before content, so new pages can rank."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Content your customers ask for"}
            </h3>
            <p className="muted">
              {"We write pages that answer real questions from your buyers."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Local SEO included"}
            </h3>
            <p className="muted">
              {"Google Business Profile and local pages are part of the plan."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Honest timelines"}
            </h3>
            <p className="muted">
              {"SEO takes months. We tell you what to expect and report progress monthly."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      sand
      title="What to expect from SEO"
      items={[
        {
          title: "What we do in the first month",
          text: "We check what Google can crawl and index, fix errors, review titles and headings, and list the searches worth going after. You get that list with reasons, not only a score."
        },
        {
          title: "Local SEO for city businesses",
          text: "Your Google Business Profile, matching contact details, honest reviews and a useful page for each service and area matter most. We don't create fake addresses or buy reviews."
        },
        {
          title: "Showing up in AI answers",
          text: "ChatGPT, Gemini and Google's AI Overviews draw on pages that answer a question clearly and can be read by crawlers. Clear headings, direct answers, named sources and correct schema help. Nobody can guarantee a mention.",
          link: {
            label: "Read the AI search guides",
            href: "/blog/category/seo-and-ai-search"
          }
        },
        {
          title: "How we report progress",
          text: "Search Console shows the searches, clicks and positions. GA4 shows which visits became enquiries. We report both, because traffic that never contacts you isn't the goal.",
          link: {
            label: "See conversion tracking",
            href: "/services/conversion-tracking"
          }
        }
      ]}
    />
    <section className="sec">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Questions about SEO"}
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
          {"SEO works best alongside"}
        </h2>
        <div className="grid3 links">
          <Link className="card" href="/services/web-development">
            <h3>
              {"Website development"}
            </h3>
            <p className="muted">
              {"Start with an SEO-ready build."}
            </p>
          </Link>
          <Link className="card" href="/services/google-ads">
            <h3>
              {"Google Ads"}
            </h3>
            <p className="muted">
              {"Cover the gap while rankings grow."}
            </p>
          </Link>
          <Link className="card" href="/blog">
            <h3>
              {"Blog"}
            </h3>
            <p className="muted">
              {"See how we write useful guides."}
            </p>
          </Link>
        </div>
        {guides}
      </div>
    </section>
    <ClosingCta
      title={"Want customers to find you first?"}
      text={"Send us your website. We'll tell you the three fixes that matter most."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
