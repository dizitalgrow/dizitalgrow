import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Detail } from "@/components/sections/Detail";
import { Faq } from "@/components/ui/Faq";
import { TOOL_CATEGORIES } from "@/constants/tools-data";
import { TOOL_BLURBS, TOOL_CATEGORY_PAGES } from "./categories";
import { TOOL_PAGES } from "./pages";

export function ToolCategoryPage({ slug }: { slug: string }) {
  const { name, h1, lead, detail, faqs } = TOOL_CATEGORY_PAGES[slug];
  const others = Object.entries(TOOL_CATEGORY_PAGES).filter(([key]) => key !== slug);

  return (
    <>
      <section className="wrap stack g3 sx-top">
        <nav aria-label="Breadcrumb" className="crumb mono">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/tools">Free tools</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{name}</span>
        </nav>
        <h1>
          {h1[0]}
          <span className="hl">{h1[1]}</span>
        </h1>
        <p className="lead">{lead}</p>
      </section>
      <section className="sec sand sx-next">
        <div className="wrap stack g4">
          <h2>Pick a tool</h2>
          <div className="links">
            {TOOL_CATEGORIES[slug].toolSlugs.map((tool) => (
              <Link className="card" href={`/tools/${tool}`} key={tool}>
                <h3>{TOOL_PAGES[tool].name}</h3>
                <p className="muted">{TOOL_BLURBS[tool]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Detail title="How to use them well" items={detail} />
      <section className="sec sand">
        <div className="wrap detail">
          <div className="stack g3">
            <h2>Questions</h2>
            <p className="mono">More free tools</p>
            <div className="row g1">
              {others.map(([key, category]) => (
                <Link className="chip" href={`/tools/${key}`} key={key}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
      <ClosingCta
        title="Want a tool like this for your business?"
        text="We build calculators, quote engines and portals that fit the way you work."
        links={[
          { label: "See web applications", href: "/solutions/web-applications" },
          { label: "Discuss your project", href: "/contact" },
        ]}
      />
    </>
  );
}
