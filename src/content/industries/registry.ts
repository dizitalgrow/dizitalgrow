// Page bodies built from the design canvas, keyed by URL slug.
import type { ComponentType, ReactNode } from "react";
import type { FaqItem } from "@/components/ui/Faq";
import ecommerce_retail, { faqs as ecommerce_retailFaqs } from "./ecommerce-retail";
import education, { faqs as educationFaqs } from "./education";
import healthcare, { faqs as healthcareFaqs } from "./healthcare";
import manufacturing, { faqs as manufacturingFaqs } from "./manufacturing";
import professional_services, { faqs as professional_servicesFaqs } from "./professional-services";
import real_estate, { faqs as real_estateFaqs } from "./real-estate";

export interface SlotProps {
  tool?: ReactNode;
  guides?: ReactNode;
}

export const INDUSTRY_BODIES: Record<string, { Body: ComponentType<SlotProps>; faqs: FaqItem[] }> = {
  "ecommerce-retail": { Body: ecommerce_retail as ComponentType<SlotProps>, faqs: ecommerce_retailFaqs },
  "education": { Body: education as ComponentType<SlotProps>, faqs: educationFaqs },
  "healthcare": { Body: healthcare as ComponentType<SlotProps>, faqs: healthcareFaqs },
  "manufacturing": { Body: manufacturing as ComponentType<SlotProps>, faqs: manufacturingFaqs },
  "professional-services": { Body: professional_services as ComponentType<SlotProps>, faqs: professional_servicesFaqs },
  "real-estate": { Body: real_estate as ComponentType<SlotProps>, faqs: real_estateFaqs },
};
