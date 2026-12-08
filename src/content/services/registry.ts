// Page bodies built from the design canvas, keyed by URL slug.
import type { ComponentType, ReactNode } from "react";
import type { FaqItem } from "@/components/ui/Faq";
import conversion_tracking, { faqs as conversion_trackingFaqs } from "./conversion-tracking";
import google_ads, { faqs as google_adsFaqs } from "./google-ads";
import meta_ads, { faqs as meta_adsFaqs } from "./meta-ads";
import mobile_apps, { faqs as mobile_appsFaqs } from "./mobile-apps";
import seo_visibility, { faqs as seo_visibilityFaqs } from "./seo-visibility";
import web_applications, { faqs as web_applicationsFaqs } from "./web-applications";
import web_development, { faqs as web_developmentFaqs } from "./web-development";

export interface SlotProps {
  tool?: ReactNode;
  guides?: ReactNode;
}

export const SERVICE_BODIES: Record<string, { Body: ComponentType<SlotProps>; faqs: FaqItem[] }> = {
  "conversion-tracking": { Body: conversion_tracking as ComponentType<SlotProps>, faqs: conversion_trackingFaqs },
  "google-ads": { Body: google_ads as ComponentType<SlotProps>, faqs: google_adsFaqs },
  "meta-ads": { Body: meta_ads as ComponentType<SlotProps>, faqs: meta_adsFaqs },
  "mobile-apps": { Body: mobile_apps as ComponentType<SlotProps>, faqs: mobile_appsFaqs },
  "seo-visibility": { Body: seo_visibility as ComponentType<SlotProps>, faqs: seo_visibilityFaqs },
  "web-applications": { Body: web_applications as ComponentType<SlotProps>, faqs: web_applicationsFaqs },
  "web-development": { Body: web_development as ComponentType<SlotProps>, faqs: web_developmentFaqs },
};
