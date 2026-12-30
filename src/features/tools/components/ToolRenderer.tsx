"use client";

import React from "react";
import dynamic from "next/dynamic";

const ToolSkeleton = () => (
  <div className="tool-wait">
    Loading the tool
  </div>
);

// Browser only: text typed into server-rendered fields before the script loads would be ignored.
// Dynamically split all tools to optimize page bundles and mobile Core Web Vitals
const LinkedInHeadlineGenerator = dynamic(
  () => import("./LinkedInHeadlineGenerator").then((m) => m.LinkedInHeadlineGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const LinkedInAboutBuilder = dynamic(
  () => import("./LinkedInAboutBuilder").then((m) => m.LinkedInAboutBuilder),
  { ssr: false, loading: ToolSkeleton }
);
const ResumeSummaryBuilder = dynamic(
  () => import("./ResumeSummaryBuilder").then((m) => m.ResumeSummaryBuilder),
  { ssr: false, loading: ToolSkeleton }
);
const PortfolioContentPlanner = dynamic(
  () => import("./PortfolioContentPlanner").then((m) => m.PortfolioContentPlanner),
  { ssr: false, loading: ToolSkeleton }
);
const FreelanceRateCalculator = dynamic(
  () => import("./FreelanceRateCalculator").then((m) => m.FreelanceRateCalculator),
  { ssr: false, loading: ToolSkeleton }
);
const ServicePricingCalculator = dynamic(
  () => import("./ServicePricingCalculator").then((m) => m.ServicePricingCalculator),
  { ssr: false, loading: ToolSkeleton }
);
const InvoiceGenerator = dynamic(
  () => import("./InvoiceGenerator").then((m) => m.InvoiceGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const QuotationGenerator = dynamic(
  () => import("./QuotationGenerator").then((m) => m.QuotationGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const MetaTitleGenerator = dynamic(
  () => import("./MetaTitleGenerator").then((m) => m.MetaTitleGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const SerpPreviewTool = dynamic(
  () => import("./SerpPreviewTool").then((m) => m.SerpPreviewTool),
  { ssr: false, loading: ToolSkeleton }
);
const UtmBuilderTool = dynamic(
  () => import("./UtmBuilderTool").then((m) => m.UtmBuilderTool),
  { ssr: false, loading: ToolSkeleton }
);
const SlugGeneratorTool = dynamic(
  () => import("./SlugGeneratorTool").then((m) => m.SlugGeneratorTool),
  { ssr: false, loading: ToolSkeleton }
);
const OpenGraphPreviewTool = dynamic(
  () => import("./OpenGraphPreviewTool").then((m) => m.OpenGraphPreviewTool),
  { ssr: false, loading: ToolSkeleton }
);
const InstagramBioGenerator = dynamic(
  () => import("./InstagramBioGenerator").then((m) => m.InstagramBioGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const CaptionFormatterTool = dynamic(
  () => import("./CaptionFormatterTool").then((m) => m.CaptionFormatterTool),
  { ssr: false, loading: ToolSkeleton }
);
const YouTubeDescriptionBuilder = dynamic(
  () => import("./YouTubeDescriptionBuilder").then((m) => m.YouTubeDescriptionBuilder),
  { ssr: false, loading: ToolSkeleton }
);
const SocialMediaContentCalendar = dynamic(
  () => import("./SocialMediaContentCalendar").then((m) => m.SocialMediaContentCalendar),
  { ssr: false, loading: ToolSkeleton }
);
const JsonFormatterTool = dynamic(
  () => import("./JsonFormatterTool").then((m) => m.JsonFormatterTool),
  { ssr: false, loading: ToolSkeleton }
);
const CssGradientGenerator = dynamic(
  () => import("./CssGradientGenerator").then((m) => m.CssGradientGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const BoxShadowGenerator = dynamic(
  () => import("./BoxShadowGenerator").then((m) => m.BoxShadowGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const QrCodeGeneratorTool = dynamic(
  () => import("./QrCodeGeneratorTool").then((m) => m.QrCodeGeneratorTool),
  { ssr: false, loading: ToolSkeleton }
);
const PercentageCalculatorTool = dynamic(
  () => import("./PercentageCalculatorTool").then((m) => m.PercentageCalculatorTool),
  { ssr: false, loading: ToolSkeleton }
);
const GstCalculatorTool = dynamic(
  () => import("./GstCalculatorTool").then((m) => m.GstCalculatorTool),
  { ssr: false, loading: ToolSkeleton }
);
const DiscountCalculatorTool = dynamic(
  () => import("./DiscountCalculatorTool").then((m) => m.DiscountCalculatorTool),
  { ssr: false, loading: ToolSkeleton }
);
const WhatsAppLinkGenerator = dynamic(
  () => import("./WhatsAppLinkGenerator").then((m) => m.WhatsAppLinkGenerator),
  { ssr: false, loading: ToolSkeleton }
);
const RoasCalculator = dynamic(
  () => import("./RoasCalculator").then((m) => m.RoasCalculator),
  { ssr: false, loading: ToolSkeleton }
);
const AdBudgetCalculator = dynamic(
  () => import("./AdBudgetCalculator").then((m) => m.AdBudgetCalculator),
  { ssr: false, loading: ToolSkeleton }
);
const ProfitMarginCalculator = dynamic(
  () => import("./ProfitMarginCalculator").then((m) => m.ProfitMarginCalculator),
  { ssr: false, loading: ToolSkeleton }
);
const EmiCalculator = dynamic(
  () => import("./EmiCalculator").then((m) => m.EmiCalculator),
  { ssr: false, loading: ToolSkeleton }
);
const WordCounter = dynamic(
  () => import("./WordCounter").then((m) => m.WordCounter),
  { ssr: false, loading: ToolSkeleton }
);

interface ToolRendererProps {
  slug: string;
}

export function ToolRenderer({ slug }: ToolRendererProps) {
  switch (slug) {
    case "linkedin-headline-generator":
      return <LinkedInHeadlineGenerator />;
    case "linkedin-about-builder":
      return <LinkedInAboutBuilder />;
    case "resume-summary-builder":
      return <ResumeSummaryBuilder />;
    case "portfolio-content-planner":
      return <PortfolioContentPlanner />;
    case "freelance-rate-calculator":
      return <FreelanceRateCalculator />;
    case "service-pricing-calculator":
      return <ServicePricingCalculator />;
    case "invoice-generator":
      return <InvoiceGenerator />;
    case "quotation-generator":
      return <QuotationGenerator />;
    case "meta-title-generator":
      return <MetaTitleGenerator />;
    case "serp-preview":
      return <SerpPreviewTool />;
    case "utm-builder":
      return <UtmBuilderTool />;
    case "slug-generator":
      return <SlugGeneratorTool />;
    case "open-graph-preview":
      return <OpenGraphPreviewTool />;
    case "instagram-bio-generator":
      return <InstagramBioGenerator />;
    case "caption-formatter":
      return <CaptionFormatterTool />;
    case "youtube-description-builder":
      return <YouTubeDescriptionBuilder />;
    case "social-media-content-calendar":
      return <SocialMediaContentCalendar />;
    case "json-formatter":
      return <JsonFormatterTool />;
    case "css-gradient-generator":
      return <CssGradientGenerator />;
    case "box-shadow-generator":
      return <BoxShadowGenerator />;
    case "qr-code-generator":
      return <QrCodeGeneratorTool />;
    case "percentage-calculator":
      return <PercentageCalculatorTool />;
    case "gst-calculator":
      return <GstCalculatorTool />;
    case "discount-calculator":
      return <DiscountCalculatorTool />;
    case "whatsapp-link-generator":
      return <WhatsAppLinkGenerator />;
    case "roas-calculator":
      return <RoasCalculator />;
    case "ad-budget-calculator":
      return <AdBudgetCalculator />;
    case "profit-margin-calculator":
      return <ProfitMarginCalculator />;
    case "emi-calculator":
      return <EmiCalculator />;
    case "word-counter":
      return <WordCounter />;
    default:
      return (
        <div className="tool-wait">
          This tool is not available right now.
        </div>
      );
  }
}
