import Link from "next/link";

const SOLUTIONS = [
  {
    title: "Ecommerce websites",
    href: "/solutions/ecommerce-websites",
    when: "You have products, and orders come through Instagram, marketplaces or an old store.",
    get: ["Fast product pages and catalogue", "UPI, card and cash on delivery checkout", "Purchase tracking for Meta and Google"],
  },
  {
    title: "Landing pages",
    href: "/solutions/landing-pages",
    when: "You are about to pay for ads and want enquiries for one offer.",
    get: ["One page that matches the ad", "Form, call and WhatsApp buttons", "Every enquiry tagged with its source"],
  },
  {
    title: "SaaS development",
    href: "/solutions/saas-development",
    when: "You have a software idea and need a first version people will pay for.",
    get: ["Logins, plans and payments", "The one feature that matters first", "Usage data, so you know what to build next"],
  },
  {
    title: "Personal and portfolio websites",
    href: "/solutions/portfolio-websites",
    when: "People choose you for your name, your advice or your past work.",
    get: ["Pages set up to rank for your name", "Projects and articles you add yourself", "Enquiries that come straight to you"],
  },
];

const ELSEWHERE = [
  { need: "A website for my company", label: "Website development", href: "/services/web-development" },
  { need: "A portal or tool for my team", label: "Web application development", href: "/services/web-applications" },
  { need: "An Android or iPhone app", label: "Mobile app development", href: "/services/mobile-apps" },
  { need: "A site for my law or CA firm", label: "Professional services", href: "/industries/professional-services" },
  { need: "A site for my clinic", label: "Healthcare", href: "/industries/healthcare" },
];

/** The four solutions side by side with who each one suits, then where to go for anything else. */
export function SolutionPicker() {
  return (
    <>
      <section className="sols" aria-label="Solutions">
        {SOLUTIONS.map((item) => (
          <article key={item.href}>
            <div className="wrap">
              <h2>
                <Link href={item.href}>{item.title}</Link>
              </h2>
              <div>
                <h3>Pick this when</h3>
                <p>{item.when}</p>
              </div>
              <div>
                <h3>You get</h3>
                <ul>
                  {item.get.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <span className="go" aria-hidden="true">
                →
              </span>
            </div>
          </article>
        ))}
      </section>
      <section className="sec ink">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <h2>Looking for something else?</h2>
          <ul className="else">
            {ELSEWHERE.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span>{item.need}</span>
                  <b>{item.label}</b>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
