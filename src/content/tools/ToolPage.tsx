import type { ReactNode } from "react";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Detail } from "@/components/sections/Detail";
import { Faq } from "@/components/ui/Faq";
import { TOOL_CATEGORY_PAGES } from "./categories";
import { TOOL_PAGES, type ToolPageContent } from "./pages";

/** "Word counter" becomes "word counter" inside a sentence; GST, WhatsApp and Google stay. */
function inSentence(name: string) {
  const [first] = name.split(" ");
  const isProper = /[A-Z]/.test(first.slice(1)) || ["Instagram", "Open"].includes(first);
  return isProper ? name : name[0].toLowerCase() + name.slice(1);
}

/** One layout for every free tool: opening, tool, steps, longer answers, questions. */
export function ToolPage({ content, categorySlug, tool }: { content: ToolPageContent; categorySlug: string; tool: ReactNode }) {
  const { name, h1, lead, steps, detail, faqs, related, cta } = content;
  const category = TOOL_CATEGORY_PAGES[categorySlug];

  return (
    <>
      <section className="wrap stack g3 sx-top">
        <nav aria-label="Breadcrumb" className="crumb mono">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/tools">Free tools</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/tools/${categorySlug}`}>{category.name}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{name}</span>
        </nav>
        <h1>
          {h1[0]}
          <span className="hl">{h1[1]}</span>
        </h1>
        <p className="lead">{lead}</p>
        <p className="muted">Free, no sign-up, and it runs in your browser.</p>
      </section>
      <section className="wrap fill" aria-label={name}>
        <div className="tool-box">{tool}</div>
      </section>
      <section className="sec sand sx-steps">
        <div className="wrap stack g5">
          <h2>How to use the {inSentence(name)}</h2>
          <div className="grid3">
            {steps.map((step, index) => (
              <div className="step" key={step}>
                <span className="n">{index + 1}</span>
                <h3>{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Detail title="Get more from it" items={detail} />
      <section className="sec sand">
        <div className="wrap detail">
          <div className="stack g3">
            <h2>Questions</h2>
            <p className="mono">Related tools</p>
            <div className="row g1">
              {related.map((slug) => (
                <Link className="chip" href={`/tools/${slug}`} key={slug}>
                  {TOOL_PAGES[slug].name}
                </Link>
              ))}
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
      <ClosingCta
        title={cta.title ?? "Need more than a tool?"}
        text={cta.text ?? `We work on ${cta.label} for businesses across India. Tell us what you are trying to do.`}
        links={[
          { label: `See ${cta.label}`, href: cta.href },
          { label: "Discuss your project", href: "/contact" },
        ]}
      />
    </>
  );
}
