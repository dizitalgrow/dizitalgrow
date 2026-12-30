// Generated from the DizitalGrow design canvas board, then edited by hand where noted.
import Link from "next/link";
import { Detail } from "@/components/sections/Detail";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { SolutionPicker } from "@/content/solutions/SolutionPicker";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export const faqs: FaqItem[] = [
  {
    "question": "How is a solution different from a service?",
    "answer": "A service is one skill, like Google Ads. A solution combines the skills you need to launch one thing, like an online store."
  },
  {
    "question": "Can my solution grow later?",
    "answer": "Yes. A landing page can grow into a full site, and an MVP into a full product."
  },
  {
    "question": "How long does a launch take?",
    "answer": "It depends on the solution and its features. You get fixed dates in the written plan."
  },
  {
    "question": "Do solutions include tracking?",
    "answer": "Yes. Every launch includes GA4 and conversion tracking set up and tested."
  },
  {
    question: "How much does a website or app cost?",
    answer: "It depends on the type and the features. After a free call you get an itemised price, so you can compare it fairly with other quotes."
  }
];

export default function IndexBody() {
  return (
    <>
    <section className="wrap stack g3 sx-top">
      <nav aria-label="Breadcrumb" className="crumb mono">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Solutions</span>
      </nav>
      <h1>
        What do you want to <span className="hl">launch?</span>
      </h1>
      <p className="lead">Four things we build from start to finish, with tracking ready on day one.</p>
    </section>
    <SolutionPicker />
    <Detail
      title="How to pick the right one"
      items={[
        {
          title: "Match it to the next thing you need",
          text: "Need enquiries for one offer? Start with a landing page. Need people to trust your company? A business website. Need to take orders? An online store."
        },
        {
          title: "Start with the smallest useful version",
          text: "You learn more from a simple version in front of customers than from a large plan. We build so that pages and features can be added without starting again.",
          link: {
            label: "See how a project runs",
            href: "/process"
          }
        },
        {
          title: "Not sure what it's called?",
          text: "Describe the problem in your own words. We will tell you which type fits, and say so if you don't need a build at all.",
          link: {
            label: "Ask us",
            href: "/contact"
          }
        }
      ]}
    />
    <section className="sec sand">
      <div className="wrap grid2" style={{ alignItems: "start" }}>
        <div className="stack g3">
          <h2>
            {"Questions about solutions"}
          </h2>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
    <ClosingCta
      title={"Not sure which one fits?"}
      text={"Tell us your stage and your goal. We'll recommend one solution and say why."}
      links={[{ label: "Discuss your project", href: "/contact" }, { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" }]}
    />
    </>
  );
}
