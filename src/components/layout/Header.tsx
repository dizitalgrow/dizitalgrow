"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import { useEventListener, useOutsideClick, useScrollLock } from "@/hooks";
import { BUSINESS_PROFILE } from "@/lib/seo/business";
import { BrandMark } from "@/components/brand/BrandMark";

interface MenuItem {
  title: string;
  description: string;
  href: string;
}

interface MegaMenu {
  id: string;
  label: string;
  /** Panel width in px on desktop. */
  width: number;
  groups: { label: string; items: MenuItem[] }[];
  feature: { title: string; text: string; cta: string; href: string };
  footer: { text: string; label: string; href: string };
}

const MENUS: MegaMenu[] = [
  {
    id: "services",
    label: "Services",
    width: 940,
    groups: [
      {
        label: "Build",
        items: [
          { title: "Website development", description: "Fast sites that turn visits into enquiries", href: "/services/web-development" },
          { title: "Web application development", description: "Portals, dashboards and tools for your team", href: "/services/web-applications" },
          { title: "Mobile app development", description: "Android and iOS apps people keep using", href: "/services/mobile-apps" },
        ],
      },
      {
        label: "Grow",
        items: [
          { title: "Meta Ads", description: "Facebook and Instagram ads that bring leads", href: "/services/meta-ads" },
          { title: "Google Ads", description: "Show up when people search for you", href: "/services/google-ads" },
          { title: "SEO", description: "Rank on Google and in AI answers", href: "/services/seo-visibility" },
          { title: "Conversion tracking", description: "Know which ad brought each sale", href: "/services/conversion-tracking" },
          { title: "Meta Conversions API", description: "Server-side tracking Meta can trust", href: "/meta-capi" },
        ],
      },
    ],
    feature: {
      title: "Not sure what you need?",
      text: "Tell us your goal. We'll suggest the smallest plan that works.",
      cta: "Discuss your project →",
      href: "/contact",
    },
    footer: { text: "Websites, apps, ads and tracking under one roof.", label: "All services →", href: "/services" },
  },
  {
    id: "solutions",
    label: "Solutions",
    width: 940,
    groups: [
      {
        label: "Websites",
        items: [
          { title: "Business websites", description: "Look credible and get found", href: "/solutions/business-websites" },
          { title: "Ecommerce websites", description: "Sell online with a smooth checkout", href: "/solutions/ecommerce-websites" },
          { title: "Landing pages", description: "One page, one offer, more leads", href: "/solutions/landing-pages" },
          { title: "Portfolio websites", description: "Show your best work", href: "/solutions/portfolio-websites" },
          { title: "Personal websites", description: "Your name and story, online", href: "/solutions/personal-websites" },
          { title: "Professional websites", description: "For doctors, lawyers and consultants", href: "/solutions/professional-websites" },
        ],
      },
      {
        label: "Apps and software",
        items: [
          { title: "SaaS development", description: "From first version to paying users", href: "/solutions/saas-development" },
          { title: "Web apps", description: "Custom tools that save hours", href: "/solutions/web-applications" },
          { title: "Mobile apps", description: "Apps built around your customers", href: "/solutions/mobile-applications" },
        ],
      },
    ],
    feature: {
      title: "Try a free tool",
      text: "GST, EMI, invoice, UTM and WhatsApp link tools, all free. No sign-up.",
      cta: "Open free tools →",
      href: "/tools",
    },
    footer: { text: "Pick the build that fits your goal.", label: "All solutions →", href: "/solutions" },
  },
  {
    id: "industries",
    label: "Industries",
    width: 900,
    groups: [
      {
        label: "Health and property",
        items: [
          { title: "Healthcare", description: "Clinics and hospitals patients trust", href: "/industries/healthcare" },
          { title: "Real estate", description: "Listings and leads for builders and agents", href: "/industries/real-estate" },
          { title: "Education", description: "Admissions for schools and institutes", href: "/industries/education" },
        ],
      },
      {
        label: "Trade and services",
        items: [
          { title: "Ecommerce and retail", description: "More orders, fewer abandoned carts", href: "/industries/ecommerce-retail" },
          { title: "Manufacturing", description: "Sites that win B2B buyers", href: "/industries/manufacturing" },
          { title: "Professional services", description: "Credible sites for CAs, lawyers and firms", href: "/industries/professional-services" },
        ],
      },
    ],
    feature: {
      title: "See how we work",
      text: "Five steps from first call to launch, with dates agreed up front.",
      cta: "Our process →",
      href: "/process",
    },
    footer: { text: "Built around how your industry sells.", label: "All industries →", href: "/industries" },
  },
  {
    id: "resources",
    label: "Resources",
    width: 680,
    groups: [
      {
        label: "Learn and use",
        items: [
          { title: "Blog", description: "Plain guides on websites, ads and tracking", href: "/blog" },
          { title: "Free tools", description: "Calculators and generators, no sign-up", href: "/tools" },
          { title: "Our work", description: "Projects we have built", href: "/work" },
          { title: "Process", description: "How a project runs, step by step", href: "/process" },
          { title: "Editorial policy", description: "How we write and check our guides", href: "/blog/editorial-policy" },
        ],
      },
    ],
    feature: {
      title: "Latest guide",
      text: "Meta Pixel vs Conversions API: what each does and how to check both.",
      cta: "Read the guide →",
      href: "/blog/meta-pixel-vs-conversions-api",
    },
    footer: { text: "Free help for growing online.", label: "Visit the blog →", href: "/blog" },
  },
];

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const CLOSE_DELAY_MS = 120;

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Item({ item, pathname, onNavigate }: { item: MenuItem; pathname: string; onNavigate: () => void }) {
  return (
    <Link
      className="it"
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      onClick={onNavigate}
    >
      <b>{item.title}</b>
      <small>{item.description}</small>
      <span className="go" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

/**
 * Sticky site header with mega menu panels on desktop and an accordion sheet
 * at 1100px and below.
 */
export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  // When a panel was opened by hover or focus, the click that follows the
  // same tap or press must not close it again.
  const openedAt = useRef(0);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close everything after a route change (state derived during render).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenMenu(null);
    setIsMobileOpen(false);
  }

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeAll = () => {
    cancelClose();
    setOpenMenu(null);
    setIsMobileOpen(false);
  };

  useEffect(() => cancelClose, [cancelClose]);

  useOutsideClick(headerRef, closeAll, openMenu !== null || isMobileOpen);
  useScrollLock(isMobileOpen);

  useEventListener("keydown", (event) => {
    if (event.key === "Escape" && (openMenu !== null || isMobileOpen)) closeAll();
  });

  // `at` is the triggering event's timeStamp.
  const open = (id: string, at: number) => {
    cancelClose();
    if (openMenu !== id) openedAt.current = at;
    setOpenMenu(id);
  };

  const toggle = (id: string, at: number) => {
    if (openMenu === id && at - openedAt.current > 400) {
      cancelClose();
      setOpenMenu(null);
    } else {
      open(id, at);
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMenu(null);
  };

  const whatsapp = `https://wa.me/${BUSINESS_PROFILE.telephone.replace(/[^0-9]/g, "")}`;

  return (
    <header className={`nav${isMobileOpen ? " open" : ""}`} ref={headerRef}>
      <div className="in">
        <Link className="logo" href="/" aria-label="DizitalGrow home" onClick={closeAll}>
          <BrandMark variant="tile" size={34} className="logo-mark" />
          <span>
            Dizital<b>Grow</b>
          </span>
        </Link>

        <nav className="mn" aria-label="Main">
          {MENUS.map((menu) => {
            const isOpen = openMenu === menu.id;
            return (
              <div
                key={menu.id}
                className={`mi${isOpen ? " on" : ""}`}
                onMouseEnter={(event) => open(menu.id, event.timeStamp)}
                onMouseLeave={scheduleClose}
                onFocus={(event) => open(menu.id, event.timeStamp)}
                onBlur={handleBlur}
              >
                <button
                  type="button"
                  className="mt"
                  aria-expanded={isOpen}
                  aria-controls={`mega-${menu.id}`}
                  onClick={(event) => toggle(menu.id, event.timeStamp)}
                >
                  {menu.label}
                  <span className="chev" aria-hidden="true" />
                </button>
                <div
                  className="mp"
                  id={`mega-${menu.id}`}
                  role="region"
                  aria-label={menu.label}
                  style={{ width: `min(${menu.width}px, calc(100vw - 40px))` }}
                >
                  <div
                    className="mpg"
                    style={{ gridTemplateColumns: `repeat(${menu.groups.length}, minmax(0, 1fr)) 260px` }}
                  >
                    {menu.groups.map((group) => (
                      <div key={group.label}>
                        <p className="mgl">{group.label}</p>
                        <div className="mlist">
                          {group.items.map((item) => (
                            <Item key={item.href} item={item} pathname={pathname} onNavigate={closeAll} />
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="feat">
                      <p className="fk">{menu.feature.title}</p>
                      <p className="fd">{menu.feature.text}</p>
                      <Link className="fb" href={menu.feature.href} onClick={closeAll}>
                        {menu.feature.cta}
                      </Link>
                    </div>
                  </div>
                  <div className="pfoot">
                    <span>{menu.footer.text}</span>
                    <Link href={menu.footer.href} onClick={closeAll}>
                      {menu.footer.label}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
          {LINKS.map((link) => (
            <Link
              key={link.href}
              className="mt"
              href={link.href}
              aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              onClick={closeAll}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ncta">
          <a className="nwa" href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
          <Link className="ndemo" href="/contact">
            Discuss your project <span aria-hidden="true">→</span>
          </Link>
        </div>

        <button
          type="button"
          className="burger"
          aria-controls="mobile-menu"
          aria-expanded={isMobileOpen}
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMobileOpen((value) => !value)}
        >
          <span />
        </button>
      </div>

      <div className="sheet" id="mobile-menu" aria-label="Mobile menu" inert={!isMobileOpen}>
        {MENUS.map((menu) => (
          <details className="acc" key={menu.id}>
            <summary>
              {menu.label}
              <span className="chev" aria-hidden="true" />
            </summary>
            <div className="ab">
              {menu.groups.flatMap((group) => group.items).map((item) => (
                <Item key={item.href} item={item} pathname={pathname} onNavigate={closeAll} />
              ))}
              <Link className="all" href={menu.footer.href} onClick={closeAll}>
                {menu.footer.label}
              </Link>
            </div>
          </details>
        ))}
        {LINKS.map((link) => (
          <Link key={link.href} className="acc-l" href={link.href} onClick={closeAll}>
            {link.label}
          </Link>
        ))}
        <div className="sheet-cta">
          <a className="nwa" href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
          <Link className="ndemo" href="/contact" onClick={closeAll}>
            Discuss your project →
          </Link>
        </div>
      </div>
    </header>
  );
}
