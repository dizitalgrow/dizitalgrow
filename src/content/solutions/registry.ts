// Page bodies built from the design canvas, keyed by URL slug.
import type { ComponentType } from "react";
import type { FaqItem } from "@/components/ui/Faq";
import ecommerce_websites, { faqs as ecommerce_websitesFaqs } from "./ecommerce-websites";
import landing_pages, { faqs as landing_pagesFaqs } from "./landing-pages";
import portfolio_websites, { faqs as portfolio_websitesFaqs } from "./portfolio-websites";
import saas_development, { faqs as saas_developmentFaqs } from "./saas-development";

export const SOLUTION_BODIES: Record<string, { Body: ComponentType; faqs: FaqItem[] }> = {
  "ecommerce-websites": { Body: ecommerce_websites, faqs: ecommerce_websitesFaqs },
  "landing-pages": { Body: landing_pages, faqs: landing_pagesFaqs },
  "portfolio-websites": { Body: portfolio_websites, faqs: portfolio_websitesFaqs },
  "saas-development": { Body: saas_development, faqs: saas_developmentFaqs },
};
