// Page bodies built from the design canvas, keyed by URL slug.
import type { ComponentType, ReactNode } from "react";
import type { FaqItem } from "@/components/ui/Faq";
import business_websites, { faqs as business_websitesFaqs } from "./business-websites";
import ecommerce_websites, { faqs as ecommerce_websitesFaqs } from "./ecommerce-websites";
import landing_pages, { faqs as landing_pagesFaqs } from "./landing-pages";
import mobile_applications, { faqs as mobile_applicationsFaqs } from "./mobile-applications";
import personal_websites, { faqs as personal_websitesFaqs } from "./personal-websites";
import portfolio_websites, { faqs as portfolio_websitesFaqs } from "./portfolio-websites";
import professional_websites, { faqs as professional_websitesFaqs } from "./professional-websites";
import saas_development, { faqs as saas_developmentFaqs } from "./saas-development";
import web_applications, { faqs as web_applicationsFaqs } from "./web-applications";

export interface SlotProps {
  tool?: ReactNode;
  guides?: ReactNode;
}

export const SOLUTION_BODIES: Record<string, { Body: ComponentType<SlotProps>; faqs: FaqItem[] }> = {
  "business-websites": { Body: business_websites as ComponentType<SlotProps>, faqs: business_websitesFaqs },
  "ecommerce-websites": { Body: ecommerce_websites as ComponentType<SlotProps>, faqs: ecommerce_websitesFaqs },
  "landing-pages": { Body: landing_pages as ComponentType<SlotProps>, faqs: landing_pagesFaqs },
  "mobile-applications": { Body: mobile_applications as ComponentType<SlotProps>, faqs: mobile_applicationsFaqs },
  "personal-websites": { Body: personal_websites as ComponentType<SlotProps>, faqs: personal_websitesFaqs },
  "portfolio-websites": { Body: portfolio_websites as ComponentType<SlotProps>, faqs: portfolio_websitesFaqs },
  "professional-websites": { Body: professional_websites as ComponentType<SlotProps>, faqs: professional_websitesFaqs },
  "saas-development": { Body: saas_development as ComponentType<SlotProps>, faqs: saas_developmentFaqs },
  "web-applications": { Body: web_applications as ComponentType<SlotProps>, faqs: web_applicationsFaqs },
};
