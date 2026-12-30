import Link from "next/link";
import { TOOL_COUNT } from "@/constants/tools-data";
import type { ReactNode } from "react";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Tile } from "@/components/sections/Tile";
import { Faq, type FaqItem } from "@/components/ui/Faq";
import { AudienceWord } from "@/features/home/components/AudienceWord";
import { LeadDemo } from "@/features/home/components/LeadDemo";
import { ProcessStack } from "@/features/home/components/ProcessStack";
import { ServiceMenu } from "@/features/home/components/ServiceMenu";
import { ToolLoop } from "@/features/home/components/ToolLoop";
import { TrackingDemo } from "@/features/home/components/TrackingDemo";

export const faqs: FaqItem[] = [
  {
    "question": "How much does a website cost?",
    "answer": "It depends on the pages and features. Most projects fit one of the ranges on our contact form, from under ₹25,000 to above ₹2,50,000. You get a fixed written quote before any work starts."
  },
  {
    "question": "Is ad spend included in your fee?",
    "answer": "No. Your ad budget goes straight to Google or Meta. Our fee is separate and written in the plan, so you always see both."
  },
  {
    "question": "Do you promise results?",
    "answer": "No one honest can. We promise clean work, clear numbers and weekly fixes to whatever is weak."
  },
  {
    "question": "Can you fix tracking on a site someone else built?",
    "answer": "Yes. We audit your Pixel, GA4 and tags, then repair what's broken without rebuilding the site."
  }
];

const PROBLEMS = [
  { title: "No one finds you", text: "People search for what you sell. Your name doesn't show up." },
  { title: "Visitors leave", text: "The site is slow or unclear, so they close the tab." },
  { title: "Ads burn money", text: "You pay for clicks. The phone stays quiet." },
  { title: "Numbers don't add up", text: "You can't tell which ad or search brought a sale." },
];

const AUDIENCES = [
  {
    title: "Local businesses",
    text: "Clinics, coaching centres, shops and service firms that want more calls and walk-ins from their area.",
    label: "Industries we serve",
    href: "/industries",
  },
  {
    title: "Online stores and D2C brands",
    text: "Sellers who need a fast store, Shopping ads and purchase data that Meta and Google can trust.",
    label: "Ecommerce websites",
    href: "/solutions/ecommerce-websites",
  },
  {
    title: "Founders and professionals",
    text: "Consultants, creators and startup teams launching a personal site, an MVP or a first app.",
    label: "Solutions by goal",
    href: "/solutions",
  },
];

export default function HomeBody({ posts }: { posts?: ReactNode }) {
  return (
    <>
      <section className="wrap hh">
        <div className="hh-top">
          <h1 className="h1-hero">
            We help people and businesses <span className="hl">grow online.</span>
          </h1>
          <div className="hh-side">
            <p className="lead">
              We build your website or app, bring the right visitors through Google and Meta ads, and show you which ad
              brought which customer.
            </p>
            <div className="row g2">
              <Link className="btn p lg" href="/contact">
                Book a free call
              </Link>
              <Link className="btn lg" href="/services">
                See what we do
              </Link>
            </div>
            <p className="muted hh-note">We reply within one business day. No sales pressure.</p>
          </div>
        </div>
        <LeadDemo />
      </section>

      <section className="sec sx-problems">
        <div className="wrap stack g5">
          <h2>Having a website is not the same as getting customers from it.</h2>
          <div className="grid4">
            {PROBLEMS.map((item) => (
              <div className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand" id="what-we-do">
        <div className="wrap stack g5">
          <div className="sec-head">
            <h2>Six services. One team runs all of them.</h2>
            <Link className="btn" href="/services">
              All services
            </Link>
          </div>
          <ServiceMenu />
          <p className="muted">
            We also handle <Link href="/services/seo-visibility">SEO and visibility</Link> and{" "}
            <Link href="/meta-capi">Meta Conversions API setup</Link> as part of these projects.
          </p>
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap split">
          <div className="stack g3">
            <h2>Ad blockers hide sales. We get them back.</h2>
            <p className="on-ink">
              Browser tracking misses sales when people use ad blockers or iPhone privacy settings. We also send each
              sale from your server, so Meta still sees it, and count it once.
            </p>
            <ul className="list">
              <li>Your browser pixel and your server both report</li>
              <li>A shared event ID stops double counting</li>
              <li>Meta learns from real buyers and wastes less</li>
            </ul>
            <div className="row g2">
              <Link className="btn p lg" href="/meta-capi">
                How Meta CAPI works
              </Link>
            </div>
          </div>
          <TrackingDemo />
        </div>
      </section>

      <section className="sec">
        <div className="wrap proc">
          <div className="proc-head">
            <h2>Five steps. No surprises.</h2>
            <p className="lead">You know the scope, price and dates before any work starts.</p>
            <Link className="btn" href="/process">
              See the full process
            </Link>
          </div>
          <ProcessStack />
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap aud">
          <div>
            <h2>Built for people who sell something real.</h2>
            <AudienceWord />
          </div>
          <div className="aud-list">
            {AUDIENCES.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
                <Link className="more" href={item.href}>
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sx-bento">
        <div className="wrap stack g5">
          <h2>Why people choose DizitalGrow</h2>
          <div className="grid4">
            <Tile>
              <h3>One team, start to finish</h3>
              <p className="muted">
                The people who build your site also set up the ads and tracking, so nothing gets lost between agencies.
              </p>
            </Tile>
            <Tile>
              <h3>You own everything</h3>
              <p className="muted">Code, domain, ad accounts and data stay in your name.</p>
            </Tile>
            <Tile>
              <h3>Written scope and price</h3>
              <p className="muted">You get the plan, cost and dates in writing before work starts.</p>
            </Tile>
            <Tile>
              <h3>Numbers you can check</h3>
              <p className="muted">Every lead is tagged with its source. You see the same reports we see.</p>
            </Tile>
          </div>
        </div>
      </section>

      <section className="sec sand tools-sec">
        <div className="wrap sec-head">
          <div className="stack g2">
            <h2>{TOOL_COUNT} free tools. No sign-up.</h2>
            <p className="lead">
              GST and discount calculators, invoice and quote makers, UTM builder, SERP preview and more. They run in
              your browser, so your data stays with you.
            </p>
          </div>
          <Link className="btn p lg" href="/tools">
            Open the tools
          </Link>
        </div>
        <ToolLoop />
      </section>

      <section className="sec">
        <div className="wrap stack g5">
          <div className="sec-head">
            <h2>Plain guides you can use today.</h2>
            <Link className="btn" href="/blog">
              All guides
            </Link>
          </div>
          {posts}
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div className="stack g3">
            <h2>Before you ask.</h2>
            <p className="muted">Still unsure? Message us on WhatsApp and a real person replies.</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <ClosingCta
        title="Have a project in mind?"
        text="Share your goal. You'll get honest advice and a budget range, not a sales pitch."
        links={[
          { label: "Book a free call", href: "/contact" },
          { label: "Chat on WhatsApp", href: "https://wa.me/919187126193" },
        ]}
      />
    </>
  );
}
