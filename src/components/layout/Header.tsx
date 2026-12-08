"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { useEventListener, useOutsideClick } from "@/hooks";

interface MenuLink {
  label: string;
  href: string;
}

interface Dropdown {
  id: string;
  label: string;
  items: MenuLink[];
  all: MenuLink;
}

const DROPDOWNS: Dropdown[] = [
  {
    id: "services",
    label: "Services",
    items: [
      { label: "Website development", href: "/services/web-development" },
      { label: "Web application development", href: "/services/web-applications" },
      { label: "Mobile app development", href: "/services/mobile-apps" },
      { label: "Meta Ads", href: "/services/meta-ads" },
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "Conversion tracking and analytics", href: "/services/conversion-tracking" },
    ],
    all: { label: "All services →", href: "/services" },
  },
  {
    id: "solutions",
    label: "Solutions",
    items: [
      { label: "Business websites", href: "/solutions/business-websites" },
      { label: "Ecommerce websites", href: "/solutions/ecommerce-websites" },
      { label: "Landing pages", href: "/solutions/landing-pages" },
      { label: "SaaS development", href: "/solutions/saas-development" },
      { label: "Portfolio websites", href: "/solutions/portfolio-websites" },
    ],
    all: { label: "All solutions →", href: "/solutions" },
  },
  {
    id: "industries",
    label: "Industries",
    items: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Real estate", href: "/industries/real-estate" },
      { label: "Education", href: "/industries/education" },
      { label: "Ecommerce and retail", href: "/industries/ecommerce-retail" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Professional services", href: "/industries/professional-services" },
    ],
    all: { label: "All industries →", href: "/industries" },
  },
];

const LINKS: MenuLink[] = [
  { label: "Work", href: "/work" },
  { label: "Free tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Sticky site header: logo, three dropdowns, plain links and the main call to
 * action. Below 1080px the links collapse into a menu panel.
 */
export function Header() {
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close everything after a route change (state derived during render).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenMenu(null);
    setIsMobileOpen(false);
  }

  const closeAll = useCallback(() => {
    setOpenMenu(null);
    setIsMobileOpen(false);
  }, []);

  useOutsideClick(navRef, closeAll, openMenu !== null || isMobileOpen);

  useEventListener("keydown", (event) => {
    if (event.key === "Escape" && (openMenu !== null || isMobileOpen)) {
      closeAll();
    }
  });

  return (
    <header className="nav">
      <div className="in" ref={navRef}>
        <Link className="logo" href="/" aria-label="DizitalGrow home">
          Dizital<b>Grow</b>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-controls="main-nav"
          aria-expanded={isMobileOpen}
          onClick={() => setIsMobileOpen((open) => !open)}
        >
          {isMobileOpen ? "Close" : "Menu"} <i aria-hidden="true" />
        </button>
        <nav id="main-nav" aria-label="Main" className={`links${isMobileOpen ? " open" : ""}`}>
          {DROPDOWNS.map((menu) => {
            const isOpen = openMenu === menu.id;
            return (
              <div className="dd" key={menu.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`menu-${menu.id}`}
                  onClick={() => setOpenMenu(isOpen ? null : menu.id)}
                >
                  {menu.label}
                </button>
                {isOpen && (
                  <div className="ddm" id={`menu-${menu.id}`}>
                    {menu.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                        onClick={closeAll}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Link className="all" href={menu.all.href} onClick={closeAll}>
                      {menu.all.label}
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              onClick={closeAll}
            >
              {link.label}
            </Link>
          ))}
          <Link className="btn p sm nav-cta" href="/contact" onClick={closeAll}>
            Discuss your project
          </Link>
        </nav>
      </div>
    </header>
  );
}
