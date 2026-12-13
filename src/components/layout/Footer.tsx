import Link from "next/link";
import { BUSINESS_PROFILE } from "@/lib/seo/business";
import { BrandMark } from "@/components/brand/BrandMark";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Website development", href: "/services/web-development" },
      { label: "Web application development", href: "/services/web-applications" },
      { label: "Mobile app development", href: "/services/mobile-apps" },
      { label: "Meta Ads", href: "/services/meta-ads" },
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "Conversion tracking and analytics", href: "/services/conversion-tracking" },
      { label: "SEO and visibility", href: "/services/seo-visibility" },
      { label: "Meta Conversions API", href: "/meta-capi" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "All solutions", href: "/solutions" },
      { label: "Business websites", href: "/solutions/business-websites" },
      { label: "Ecommerce websites", href: "/solutions/ecommerce-websites" },
      { label: "Landing pages", href: "/solutions/landing-pages" },
      { label: "SaaS development", href: "/solutions/saas-development" },
      { label: "Portfolio websites", href: "/solutions/portfolio-websites" },
      { label: "Mobile applications", href: "/solutions/mobile-applications" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "All industries", href: "/industries" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Real estate", href: "/industries/real-estate" },
      { label: "Education", href: "/industries/education" },
      { label: "Ecommerce and retail", href: "/industries/ecommerce-retail" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Professional services", href: "/industries/professional-services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our process", href: "/process" },
      { label: "Work", href: "/work" },
      { label: "Blog", href: "/blog" },
      { label: "Free tools", href: "/tools" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** Full-width black footer with light grey text. */
export function Footer() {
  const whatsapp = `https://wa.me/${BUSINESS_PROFILE.telephone.replace(/[^0-9]/g, "")}`;

  return (
    <footer className="foot">
      <div className="wrap" style={{ paddingTop: 72, paddingBottom: 32 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 40 }}>
          <div className="stack g2">
            <Link className="logo" href="/">
              <BrandMark variant="light" size={40} className="logo-mark" />
              <span>
                Dizital<b>Grow</b>
              </span>
            </Link>
            <p style={{ fontSize: 15, maxWidth: 260 }}>
              We help people and businesses grow online with websites, apps, ads and tracking.
            </p>
            <div className="stack g1" style={{ fontSize: 15 }}>
              <a href={`mailto:${BUSINESS_PROFILE.email}`}>{BUSINESS_PROFILE.email}</a>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp {BUSINESS_PROFILE.telephoneDisplay}
              </a>
              <a href={BUSINESS_PROFILE.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram @dizitalgrow
              </a>
            </div>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="stack g1">
              <h2>{column.title}</h2>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div
          className="row g2"
          style={{ justifyContent: "space-between", borderTop: "1px solid #2A2A2A", marginTop: 56, paddingTop: 24, fontSize: 14 }}
        >
          <span>© {new Date().getFullYear()} DizitalGrow. All rights reserved.</span>
          <span className="row g3">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/blog/editorial-policy">Editorial policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
