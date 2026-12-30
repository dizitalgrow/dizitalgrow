"use client";

import { useRouter } from "next/navigation";
import FlowingMenu, { type FlowingMenuItem } from "@/components/react-bits/FlowingMenu";

// Kept outside the component: the menu re-measures when this array changes.
const SERVICES: FlowingMenuItem[] = [
  {
    text: "Websites",
    meta: "Fast pages that explain what you sell and turn visits into enquiries.",
    marquee: "Website development •",
    link: "/services/web-development",
  },
  {
    text: "Web apps",
    meta: "Portals, dashboards and internal tools that replace messy spreadsheets.",
    marquee: "Web application development •",
    link: "/services/web-applications",
  },
  {
    text: "Mobile apps",
    meta: "One codebase for Android and iPhone, with push alerts and offline screens.",
    marquee: "Mobile app development •",
    link: "/services/mobile-apps",
  },
  {
    text: "Meta Ads",
    meta: "Facebook and Instagram campaigns aimed at buyers, not likes.",
    marquee: "Facebook and Instagram ads •",
    link: "/services/meta-ads",
  },
  {
    text: "Google Ads",
    meta: "Show up at the top when someone searches for what you sell.",
    marquee: "Search, Shopping and Maps •",
    link: "/services/google-ads",
  },
  {
    text: "Conversion tracking",
    meta: "GA4, Tag Manager and ad tracking so every call and form is counted.",
    marquee: "Every call and form counted •",
    link: "/services/conversion-tracking",
  },
];

/** Services as large rows; a lime band follows the pointer (React Bits FlowingMenu). */
export function ServiceMenu() {
  const router = useRouter();

  return (
    <FlowingMenu
      className="svc-menu"
      items={SERVICES}
      align="left"
      intro={false}
      speed={70}
      bandRadius={18}
      bgColor="transparent"
      textColor="#050505"
      borderColor="#D4D4D8"
      marqueeBgColor="#D5FF40"
      marqueeTextColor="#050505"
      ariaLabel="Our services"
      onItemClick={(item, _index, event) => {
        if (!item.link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        router.push(item.link);
      }}
    />
  );
}
