import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Detail } from "@/components/sections/Detail";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroStage } from "@/components/sections/HeroStage";
import type { FaqItem } from "@/components/ui/Faq";
import { TOOL_CATEGORIES, TOOL_COUNT } from "@/constants/tools-data";
import { TOOL_CATEGORY_PAGES } from "./categories";
import { TOOL_PAGES } from "./pages";

export const faqs: FaqItem[] = [
  {
    question: "Are these tools really free?",
    answer: "Yes. There is no sign-up, no trial and no paid version.",
  },
  {
    question: "What happens to the details I type?",
    answer: "They stay in your browser. The tools don't send what you type to our servers, so save or copy your result before you close the page.",
  },
  {
    question: "Do they work on a phone?",
    answer: "Yes. Every tool works on phones, tablets and computers in a current browser.",
  },
  {
    question: "Can I ask for a new tool?",
    answer: "Yes. Send us the idea on WhatsApp or through the contact form. If it would help other businesses too, we may add it.",
  },
];

export default function IndexBody() {
  return (
    <>
      <section className="wrap split sx-hero">
        <div className="stack g3">
          <nav aria-label="Breadcrumb" className="crumb mono">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Free tools</span>
          </nav>
          <h1>
            {TOOL_COUNT} free tools. No <span className="hl">sign-up.</span>
          </h1>
          <p className="lead">
            Calculators, generators and previews for business owners, freelancers, marketers, creators and students. They run in your browser, so what you type stays with you.
          </p>
          <nav aria-label="Tool categories" className="row g1">
            {Object.entries(TOOL_CATEGORY_PAGES).map(([slug, category]) => (
              <a className="chip" href={`#${slug}`} key={slug}>
                {category.name}
              </a>
            ))}
          </nav>
        </div>
        <HeroStage>
          <div className="panel stack g2">
            <h2 className="stage-t">Good places to start</h2>
            {["gst-calculator", "invoice-generator", "whatsapp-link-generator", "emi-calculator"].map((slug) => (
              <Link className="stage-l" href={`/tools/${slug}`} key={slug}>
                {TOOL_PAGES[slug].name}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </HeroStage>
      </section>
      {Object.entries(TOOL_CATEGORY_PAGES).map(([slug, category], index) => (
        <section className={index % 2 === 0 ? "sec sand sx-tools" : "sec sx-tools"} id={slug} key={slug}>
          <div className="wrap">
            <div className="stack g2">
              <h2>{category.name}</h2>
              <p className="muted">{category.short}</p>
              <Link className="btn sm" href={`/tools/${slug}`}>
                See all {TOOL_CATEGORIES[slug].toolSlugs.length}
              </Link>
            </div>
            <div className="grid3">
              {TOOL_CATEGORIES[slug].toolSlugs.map((tool) => (
                <Link className="card" href={`/tools/${tool}`} key={tool}>
                  <h3>{TOOL_PAGES[tool].name}</h3>
                  <span className="more">Open tool</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <Detail
        sand
        title="Where to start"
        items={[
          {
            title: "Running a shop or service business",
            text: "Set your price with the profit margin calculator, work out the tax with the GST calculator and send a clean invoice. Add a WhatsApp link to your website and bio so people can reach you in one tap.",
            link: { label: "Profit margin calculator", href: "/tools/profit-margin-calculator" },
          },
          {
            title: "Planning ads",
            text: "Use the ad budget calculator to see what your target would cost, and the ROAS calculator to find your break-even point. Tag each link with the UTM builder so you know which ad worked.",
            link: { label: "Ad budget calculator", href: "/tools/ad-budget-calculator" },
          },
          {
            title: "Publishing a page or post",
            text: "Write the title, preview it as a Google result, tidy the URL and check how the link looks when it is shared. For social posts, check the length and keep your line breaks.",
            link: { label: "SERP preview", href: "/tools/serp-preview" },
          },
        ]}
      />
      <FaqSection title="About the tools" items={faqs} />
      <ClosingCta
        title="Need a calculator built for your business?"
        text="We build custom calculators, quote engines and client portals that fit your workflow."
        links={[
          { label: "Talk about a custom tool", href: "/contact" },
          { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" },
        ]}
      />
    </>
  );
}
