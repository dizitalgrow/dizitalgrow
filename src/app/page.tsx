import React from "react";
import type { Metadata } from "next";
import { MASTER_FAQS } from "@/constants/site-data";
import { getBlogPosts } from "@/lib/sanity";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProofSection } from "@/components/proof/ProofSection";
import { faqPageJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/site";
import {
  HeroSection,
  DigitalOpportunitySection,
  CapabilitiesSection,
  SolutionsPreviewSection,
  IndustriesPreviewSection,
  WhyDizitalGrowSection,
  GrowthFrameworkSection,
  WorkShowcaseSection,
  ToolsPreviewSection,
  LearnAndGrowSection,
  HomeFAQSection,
  FinalCTASection,
} from "@/features/home/components";

export const metadata: Metadata = pageMetadata({
  title: "Web Development & Digital Marketing Agency | DizitalGrow",
  description:
    "Websites, web apps, Meta Ads, Google Ads, SEO and server-side conversion tracking for growing Indian businesses. Every lead measured, not guessed.",
  path: "/",
});

export const revalidate = 60; // Next.js ISR: Revalidate homepage every 60 seconds

export default async function HomePage() {
  const publishedPosts = await getBlogPosts({ limit: 6 });

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={faqPageJsonLd(MASTER_FAQS)} />

      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Business Problems */}
      <DigitalOpportunitySection />

      {/* Section 3: Services (8 Core Capabilities) */}
      <CapabilitiesSection />

      {/* Section 4: Solutions (9 Tailored Blueprints) */}
      <SolutionsPreviewSection />

      {/* Section 5: Industries (6 Sector Systems) */}
      <IndustriesPreviewSection />

      {/* Section 6: Why DizitalGrow (5 Differentiators) */}
      <WhyDizitalGrowSection />

      {/* Section 7: Approach (How We Work — 5 Stages) */}
      <GrowthFrameworkSection />

      {/* Section 8: Selected Work */}
      <WorkShowcaseSection />

      {/* Client proof: renders only when approved testimonials exist in Sanity */}
      <ProofSection />

      {/* Section 9: Free Tools Preview */}
      <ToolsPreviewSection />

      {/* Section 10: Blog & Insights Preview */}
      <LearnAndGrowSection posts={publishedPosts} />

      {/* Section 11: Frequently Asked Questions */}
      <HomeFAQSection />

      {/* Section 12: Final Call to Action */}
      <FinalCTASection />
    </>
  );
}
