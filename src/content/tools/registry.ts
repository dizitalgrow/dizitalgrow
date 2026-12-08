// Page bodies built from the design canvas, keyed by URL slug.
import type { ComponentType, ReactNode } from "react";
import type { FaqItem } from "@/components/ui/Faq";
import box_shadow_generator, { faqs as box_shadow_generatorFaqs } from "./box-shadow-generator";
import business_freelancers from "./business-freelancers";
import caption_formatter, { faqs as caption_formatterFaqs } from "./caption-formatter";
import career_students from "./career-students";
import creators_social_media from "./creators-social-media";
import css_gradient_generator, { faqs as css_gradient_generatorFaqs } from "./css-gradient-generator";
import developer_utilities from "./developer-utilities";
import discount_calculator, { faqs as discount_calculatorFaqs } from "./discount-calculator";
import everyday_calculators from "./everyday-calculators";
import freelance_rate_calculator, { faqs as freelance_rate_calculatorFaqs } from "./freelance-rate-calculator";
import gst_calculator, { faqs as gst_calculatorFaqs } from "./gst-calculator";
import instagram_bio_generator, { faqs as instagram_bio_generatorFaqs } from "./instagram-bio-generator";
import invoice_generator, { faqs as invoice_generatorFaqs } from "./invoice-generator";
import json_formatter, { faqs as json_formatterFaqs } from "./json-formatter";
import linkedin_about_builder, { faqs as linkedin_about_builderFaqs } from "./linkedin-about-builder";
import linkedin_headline_generator, { faqs as linkedin_headline_generatorFaqs } from "./linkedin-headline-generator";
import marketing_seo from "./marketing-seo";
import meta_title_generator, { faqs as meta_title_generatorFaqs } from "./meta-title-generator";
import open_graph_preview, { faqs as open_graph_previewFaqs } from "./open-graph-preview";
import percentage_calculator, { faqs as percentage_calculatorFaqs } from "./percentage-calculator";
import portfolio_content_planner, { faqs as portfolio_content_plannerFaqs } from "./portfolio-content-planner";
import qr_code_generator, { faqs as qr_code_generatorFaqs } from "./qr-code-generator";
import quotation_generator, { faqs as quotation_generatorFaqs } from "./quotation-generator";
import resume_summary_builder, { faqs as resume_summary_builderFaqs } from "./resume-summary-builder";
import serp_preview, { faqs as serp_previewFaqs } from "./serp-preview";
import service_pricing_calculator, { faqs as service_pricing_calculatorFaqs } from "./service-pricing-calculator";
import slug_generator, { faqs as slug_generatorFaqs } from "./slug-generator";
import social_media_content_calendar, { faqs as social_media_content_calendarFaqs } from "./social-media-content-calendar";
import utm_builder, { faqs as utm_builderFaqs } from "./utm-builder";
import youtube_description_builder, { faqs as youtube_description_builderFaqs } from "./youtube-description-builder";

export interface SlotProps {
  tool?: ReactNode;
  guides?: ReactNode;
}

export const TOOL_BODIES: Record<string, { Body: ComponentType<SlotProps>; faqs: FaqItem[] }> = {
  "box-shadow-generator": { Body: box_shadow_generator as ComponentType<SlotProps>, faqs: box_shadow_generatorFaqs },
  "business-freelancers": { Body: business_freelancers as ComponentType<SlotProps>, faqs: [] },
  "caption-formatter": { Body: caption_formatter as ComponentType<SlotProps>, faqs: caption_formatterFaqs },
  "career-students": { Body: career_students as ComponentType<SlotProps>, faqs: [] },
  "creators-social-media": { Body: creators_social_media as ComponentType<SlotProps>, faqs: [] },
  "css-gradient-generator": { Body: css_gradient_generator as ComponentType<SlotProps>, faqs: css_gradient_generatorFaqs },
  "developer-utilities": { Body: developer_utilities as ComponentType<SlotProps>, faqs: [] },
  "discount-calculator": { Body: discount_calculator as ComponentType<SlotProps>, faqs: discount_calculatorFaqs },
  "everyday-calculators": { Body: everyday_calculators as ComponentType<SlotProps>, faqs: [] },
  "freelance-rate-calculator": { Body: freelance_rate_calculator as ComponentType<SlotProps>, faqs: freelance_rate_calculatorFaqs },
  "gst-calculator": { Body: gst_calculator as ComponentType<SlotProps>, faqs: gst_calculatorFaqs },
  "instagram-bio-generator": { Body: instagram_bio_generator as ComponentType<SlotProps>, faqs: instagram_bio_generatorFaqs },
  "invoice-generator": { Body: invoice_generator as ComponentType<SlotProps>, faqs: invoice_generatorFaqs },
  "json-formatter": { Body: json_formatter as ComponentType<SlotProps>, faqs: json_formatterFaqs },
  "linkedin-about-builder": { Body: linkedin_about_builder as ComponentType<SlotProps>, faqs: linkedin_about_builderFaqs },
  "linkedin-headline-generator": { Body: linkedin_headline_generator as ComponentType<SlotProps>, faqs: linkedin_headline_generatorFaqs },
  "marketing-seo": { Body: marketing_seo as ComponentType<SlotProps>, faqs: [] },
  "meta-title-generator": { Body: meta_title_generator as ComponentType<SlotProps>, faqs: meta_title_generatorFaqs },
  "open-graph-preview": { Body: open_graph_preview as ComponentType<SlotProps>, faqs: open_graph_previewFaqs },
  "percentage-calculator": { Body: percentage_calculator as ComponentType<SlotProps>, faqs: percentage_calculatorFaqs },
  "portfolio-content-planner": { Body: portfolio_content_planner as ComponentType<SlotProps>, faqs: portfolio_content_plannerFaqs },
  "qr-code-generator": { Body: qr_code_generator as ComponentType<SlotProps>, faqs: qr_code_generatorFaqs },
  "quotation-generator": { Body: quotation_generator as ComponentType<SlotProps>, faqs: quotation_generatorFaqs },
  "resume-summary-builder": { Body: resume_summary_builder as ComponentType<SlotProps>, faqs: resume_summary_builderFaqs },
  "serp-preview": { Body: serp_preview as ComponentType<SlotProps>, faqs: serp_previewFaqs },
  "service-pricing-calculator": { Body: service_pricing_calculator as ComponentType<SlotProps>, faqs: service_pricing_calculatorFaqs },
  "slug-generator": { Body: slug_generator as ComponentType<SlotProps>, faqs: slug_generatorFaqs },
  "social-media-content-calendar": { Body: social_media_content_calendar as ComponentType<SlotProps>, faqs: social_media_content_calendarFaqs },
  "utm-builder": { Body: utm_builder as ComponentType<SlotProps>, faqs: utm_builderFaqs },
  "youtube-description-builder": { Body: youtube_description_builder as ComponentType<SlotProps>, faqs: youtube_description_builderFaqs },
};
