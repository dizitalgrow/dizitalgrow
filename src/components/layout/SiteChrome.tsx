"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sendGAEvent } from "@/components/analytics/GoogleAnalytics";
import { ContactBar } from "@/components/layout/ContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { needForPath, rememberNeed } from "@/features/contact/need";
import { useEventListener } from "@/hooks";
import { BUSINESS_PROFILE } from "@/lib/seo/business";
import { whatsappUrl } from "@/lib/whatsapp";

const ADMIN_PREFIXES = ["/login", "/admin-seo", "/admin"];

/** Which contact method a clicked link opens, if any. */
function contactMethod(href: string) {
  if (href.startsWith(whatsappUrl())) return "whatsapp";
  if (href === `mailto:${BUSINESS_PROFILE.email}`) return "email";
  if (href.startsWith("tel:")) return "phone";
  return null;
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";
  const isAdminRoute = ADMIN_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  // The form page needs no reminder, and the bar would cover a tool in use.
  const hasContactBar = !isAdminRoute && pathname !== "/contact" && !pathname.startsWith("/tools/");

  useEffect(() => {
    const need = needForPath(pathname);
    if (need) rememberNeed(need);
  }, [pathname]);

  // Counts WhatsApp, email and phone clicks in GA4, with the page they came from.
  useEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    const method = link && contactMethod(link.getAttribute("href") ?? "");
    if (method) sendGAEvent("contact_click", { method, page_path: pathname });
  });

  if (isAdminRoute) {
    return <main id="main">{children}</main>;
  }

  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {hasContactBar && <ContactBar pathname={pathname} />}
    </>
  );
}
