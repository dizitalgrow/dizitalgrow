"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";

const Loading = () => <div className="tool-wait">Loading the tool</div>;

// Each tool is its own download. Browser only: text typed into server-rendered
// fields before the script loads would be ignored. Next needs the options written out each time.
const TOOLS: Record<string, ComponentType> = {
  "ad-budget-calculator": dynamic(() => import("./tools/AdBudgetCalculator").then((m) => m.AdBudgetCalculator), { ssr: false, loading: Loading }),
  "caption-formatter": dynamic(() => import("./tools/CaptionFormatter").then((m) => m.CaptionFormatter), { ssr: false, loading: Loading }),
  "discount-calculator": dynamic(() => import("./tools/DiscountCalculator").then((m) => m.DiscountCalculator), { ssr: false, loading: Loading }),
  "emi-calculator": dynamic(() => import("./tools/EmiCalculator").then((m) => m.EmiCalculator), { ssr: false, loading: Loading }),
  "freelance-rate-calculator": dynamic(() => import("./tools/FreelanceRateCalculator").then((m) => m.FreelanceRateCalculator), { ssr: false, loading: Loading }),
  "gst-calculator": dynamic(() => import("./tools/GstCalculator").then((m) => m.GstCalculator), { ssr: false, loading: Loading }),
  "instagram-bio-generator": dynamic(() => import("./tools/InstagramBioGenerator").then((m) => m.InstagramBioGenerator), { ssr: false, loading: Loading }),
  "invoice-generator": dynamic(() => import("./tools/InvoiceGenerator").then((m) => m.InvoiceGenerator), { ssr: false, loading: Loading }),
  "linkedin-about-builder": dynamic(() => import("./tools/LinkedInAboutBuilder").then((m) => m.LinkedInAboutBuilder), { ssr: false, loading: Loading }),
  "linkedin-headline-generator": dynamic(() => import("./tools/LinkedInHeadlineGenerator").then((m) => m.LinkedInHeadlineGenerator), { ssr: false, loading: Loading }),
  "meta-title-generator": dynamic(() => import("./tools/MetaTitleGenerator").then((m) => m.MetaTitleGenerator), { ssr: false, loading: Loading }),
  "open-graph-preview": dynamic(() => import("./tools/OpenGraphPreview").then((m) => m.OpenGraphPreview), { ssr: false, loading: Loading }),
  "percentage-calculator": dynamic(() => import("./tools/PercentageCalculator").then((m) => m.PercentageCalculator), { ssr: false, loading: Loading }),
  "portfolio-content-planner": dynamic(() => import("./tools/PortfolioContentPlanner").then((m) => m.PortfolioContentPlanner), { ssr: false, loading: Loading }),
  "profit-margin-calculator": dynamic(() => import("./tools/ProfitMarginCalculator").then((m) => m.ProfitMarginCalculator), { ssr: false, loading: Loading }),
  "qr-code-generator": dynamic(() => import("./tools/QrCodeGenerator").then((m) => m.QrCodeGenerator), { ssr: false, loading: Loading }),
  "quotation-generator": dynamic(() => import("./tools/QuotationGenerator").then((m) => m.QuotationGenerator), { ssr: false, loading: Loading }),
  "resume-summary-builder": dynamic(() => import("./tools/ResumeSummaryBuilder").then((m) => m.ResumeSummaryBuilder), { ssr: false, loading: Loading }),
  "roas-calculator": dynamic(() => import("./tools/RoasCalculator").then((m) => m.RoasCalculator), { ssr: false, loading: Loading }),
  "serp-preview": dynamic(() => import("./tools/SerpPreview").then((m) => m.SerpPreview), { ssr: false, loading: Loading }),
  "service-pricing-calculator": dynamic(() => import("./tools/ServicePricingCalculator").then((m) => m.ServicePricingCalculator), { ssr: false, loading: Loading }),
  "slug-generator": dynamic(() => import("./tools/SlugGenerator").then((m) => m.SlugGenerator), { ssr: false, loading: Loading }),
  "social-media-content-calendar": dynamic(() => import("./tools/SocialMediaContentCalendar").then((m) => m.SocialMediaContentCalendar), { ssr: false, loading: Loading }),
  "utm-builder": dynamic(() => import("./tools/UtmBuilder").then((m) => m.UtmBuilder), { ssr: false, loading: Loading }),
  "whatsapp-link-generator": dynamic(() => import("./tools/WhatsAppLinkGenerator").then((m) => m.WhatsAppLinkGenerator), { ssr: false, loading: Loading }),
  "word-counter": dynamic(() => import("./tools/WordCounter").then((m) => m.WordCounter), { ssr: false, loading: Loading }),
  "youtube-description-builder": dynamic(() => import("./tools/YouTubeDescriptionBuilder").then((m) => m.YouTubeDescriptionBuilder), { ssr: false, loading: Loading }),
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Tool = TOOLS[slug];
  return Tool ? <Tool /> : <div className="tool-wait">This tool is not available right now.</div>;
}
