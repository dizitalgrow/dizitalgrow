// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { FaqSection } from "@/components/sections/FaqSection";
import type { FaqItem } from "@/components/ui/Faq";
import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const faqs: FaqItem[] = [
  {
    question: "How long does a project take?",
    answer: "It depends on the scope. The written plan has fixed review dates and a launch date, so you know before you agree."
  },
  {
    question: "What do I need to have ready?",
    answer: "Your goal, your list of products or services, your logo and access to any existing site or ad accounts. We send a checklist."
  },
  {
    question: "Do you offer support after launch?",
    answer: "Yes. We can handle updates, fixes, ads and tracking checks, or train your team to do it."
  },
  {
    question: "Can I stop a project?",
    answer: "Either side can end the agreement on the terms in your contract. Work you have already paid for is yours to keep."
  }
];

export default function ProcessBody() {
  return (
    <>
    <section className="wrap stack g3 sx-top">
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">
          {"Home"}
        </Link>
        <span aria-hidden="true">
          {"/"}
        </span>
        <span aria-current="page" style={{ color: "#0A0A0A" }}>
          {"Process"}
        </span>
      </nav>
      <h1 style={{ maxWidth: "920px" }}>
        {"Five steps from first call to "}
        <span className="hl">
          {"launch"}
        </span>
      </h1>
      <p className="lead">
        {"Every website, app and ad setup follows the same order. You always know what we're doing, what stage we're in, and when it ships."}
      </p>
    </section>
    <section className="wrap pstages">
      <ScrollStack className="steps-stack" useWindowScroll smoothScroll={false} itemDistance={150} itemStackDistance={16} stackPosition="104px" itemScale={0.02} baseScale={0.92} dimAmount={0} holdDistance={40}>
      <ScrollStackItem itemClassName="ps wide sand">
        <div className="stack g2">
          <span className="ps-n">
            {"1"}
          </span>
          <h2>
            {"Discovery and audit"}
          </h2>
          <p className="ps-lead">
            {"We learn your goal before we touch any code."}
          </p>
          <p className="muted">
            {"We review your business, audience, current site speed and ad accounts. We note what works and where people drop off."}
          </p>
        </div>
        <div className="stack g2">
          <p className="mono">
            {"You receive"}
          </p>
          <ul className="list">
            <li>
              {"Website and speed audit"}
            </li>
            <li>
              {"Ad account and tracking review"}
            </li>
            <li>
              {"Search and audience check"}
            </li>
            <li>
              {"List of drop-off points"}
            </li>
          </ul>
        </div>
      </ScrollStackItem>
      <ScrollStackItem itemClassName="ps wide lime">
        <div className="stack g2">
          <span className="ps-n">
            {"2"}
          </span>
          <h2>
            {"Strategy and scope"}
          </h2>
          <p className="ps-lead">
            {"A written plan with a fixed price and dates."}
          </p>
          <p className="muted">
            {"We agree the pages, features, ad channels and milestones in writing. Nothing hidden, nothing assumed."}
          </p>
        </div>
        <div className="stack g2">
          <p className="mono">
            {"You receive"}
          </p>
          <ul className="list">
            <li>
              {"Itemised deliverables"}
            </li>
            <li>
              {"Fixed timeline with review dates"}
            </li>
            <li>
              {"Our fee kept separate from ad spend"}
            </li>
            <li>
              {"Checklist of content we need from you"}
            </li>
          </ul>
        </div>
      </ScrollStackItem>
      <ScrollStackItem itemClassName="ps wide ink">
        <div className="stack g2">
          <span className="ps-n">
            {"3"}
          </span>
          <h2>
            {"Design and build"}
          </h2>
          <p className="ps-lead">
            {"We build it and test it on real phones."}
          </p>
          <p className="muted">
            {"We code the site or app on Next.js, set up Google and Meta campaigns, or build your CAPI pipeline."}
          </p>
        </div>
        <div className="stack g2">
          <p className="mono">
            {"You receive"}
          </p>
          <ul className="list">
            <li>
              {"Clean, modular Next.js code"}
            </li>
            <li>
              {"Ad copy, creatives and targeting"}
            </li>
            <li>
              {"Phone, tablet and desktop checks"}
            </li>
            <li>
              {"Direct chat with your developer"}
            </li>
          </ul>
        </div>
      </ScrollStackItem>
      <ScrollStackItem itemClassName="ps wide sand">
        <div className="stack g2">
          <span className="ps-n">
            {"4"}
          </span>
          <h2>
            {"Testing"}
          </h2>
          <p className="ps-lead">
            {"Everything is checked before it goes live."}
          </p>
          <p className="muted">
            {"We test every form, checkout and server event on a staging copy, and confirm Meta counts each event once."}
          </p>
        </div>
        <div className="stack g2">
          <p className="mono">
            {"You receive"}
          </p>
          <ul className="list">
            <li>
              {"Form and email alert tests"}
            </li>
            <li>
              {"Cross-browser checks"}
            </li>
            <li>
              {"Meta deduplication check"}
            </li>
            <li>
              {"GA4 event confirmation"}
            </li>
          </ul>
        </div>
      </ScrollStackItem>
      <ScrollStackItem itemClassName="ps wide lime">
        <div className="stack g2">
          <span className="ps-n">
            {"5"}
          </span>
          <h2>
            {"Launch and support"}
          </h2>
          <p className="ps-lead">
            {"Go live, then keep improving."}
          </p>
          <p className="muted">
            {"We deploy with no downtime, watch the first enquiries, adjust ad bids and keep the site maintained."}
          </p>
        </div>
        <div className="stack g2">
          <p className="mono">
            {"You receive"}
          </p>
          <ul className="list">
            <li>
              {"Zero-downtime launch"}
            </li>
            <li>
              {"Campaigns switched on and watched"}
            </li>
            <li>
              {"Post-launch tracking check"}
            </li>
            <li>
              {"Ongoing updates and fixes"}
            </li>
          </ul>
        </div>
      </ScrollStackItem>
      </ScrollStack>
    </section>
    <section className="sec sand sx-who">
      <div className="wrap stack g5">
        <h2>
          {"What you can count on"}
        </h2>
        <div className="grid3">
          <div className="card">
            <h3>
              {"Clear pricing"}
            </h3>
            <p className="muted">
              {"Written quotes, agreed dates, and ad spend kept apart from our fee."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Clean engineering"}
            </h3>
            <p className="muted">
              {"Fast code, works on every screen, tracking that holds up."}
            </p>
          </div>
          <div className="card">
            <h3>
              {"Straight talk"}
            </h3>
            <p className="muted">
              {"You speak to the people doing the work, without jargon."}
            </p>
          </div>
        </div>
      </div>
    </section>
    <Detail
      title="Questions before you begin"
      items={[
        {
          title: "How much of your time it takes",
          text: "Expect a planning call, a few review rounds and quick answers on small questions. One person who can approve things keeps the project on schedule."
        },
        {
          title: "What if the scope changes?",
          text: "New ideas are normal. We note each one, tell you the cost and the effect on the date, and you decide before we build it."
        },
        {
          title: "How payments work",
          text: "Payments are split into stages linked to the plan, such as start, design approval and launch. The amounts and dates are in the written quote. Ad spend goes straight to Google or Meta."
        }
      ]}
    />
    <FaqSection sand title="Working together" items={faqs} />
    <ClosingCta
      title={"Ready for step one?"}
      text={"Tell us what you're building or fixing. We reply with an honest first view within one business day."}
      links={[{ label: "Start with a free call", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
