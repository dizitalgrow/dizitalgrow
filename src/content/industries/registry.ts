// Page bodies built from the design canvas, keyed by URL slug.
import type { ComponentType } from "react";
import type { FaqItem } from "@/components/ui/Faq";
import education, { faqs as educationFaqs } from "./education";
import healthcare, { faqs as healthcareFaqs } from "./healthcare";
import manufacturing, { faqs as manufacturingFaqs } from "./manufacturing";
import professional_services, { faqs as professional_servicesFaqs } from "./professional-services";
import real_estate, { faqs as real_estateFaqs } from "./real-estate";

export const INDUSTRY_BODIES: Record<string, { Body: ComponentType; faqs: FaqItem[] }> = {
  "education": { Body: education, faqs: educationFaqs },
  "healthcare": { Body: healthcare, faqs: healthcareFaqs },
  "manufacturing": { Body: manufacturing, faqs: manufacturingFaqs },
  "professional-services": { Body: professional_services, faqs: professional_servicesFaqs },
  "real-estate": { Body: real_estate, faqs: real_estateFaqs },
};
