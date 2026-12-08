import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { BusinessLocation } from "@/components/layout/BusinessLocation";
import React from "react";
import type { Metadata } from "next";
import {
  ContactForm,
  ContactMethods,
  WhatHappensNext,
} from "@/features/contact/components";
import { MotionReveal } from "@/components/ui/motion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Contact Us: Discuss Your Project | DizitalGrow",
  description:
    "Tell us about your website, app, ads or tracking project. We reply with clear next steps and a budget range, with no high-pressure sales.",
  alternates: {
    canonical: "https://dizitalgrow.in/contact",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Discuss Your Project — DizitalGrow",
    description:
      "Share your business challenges and growth goals. Honest advice, technical recommendations, and clear scoping without high-pressure sales.",
    url: "https://dizitalgrow.in/contact",
    siteName: "DizitalGrow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Discuss Your Project — DizitalGrow",
    description:
      "Practical digital growth, development, advertising, and tracking advice for businesses.",
  },
};

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Discuss Your Project with DizitalGrow",
    url: "https://dizitalgrow.in/contact",
    description:
      "Tell us about your website, app, ads or tracking project. We reply with clear next steps and a budget range, with no high-pressure sales.",
    mainEntity: {
      "@type": "Organization",
      "@id": "https://dizitalgrow.in/#organization",
      name: "DizitalGrow",
      email: "contact@dizitalgrow.in",
      url: "https://dizitalgrow.in",
    },
  };

  return (
    <div className="w-full text-[var(--color-text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      {/* Header Section */}
      <section className="container-cyber pt-16 pb-12">
        <Breadcrumb items={[{ name: "Contact" }]} />
        <div className="reveal-hero">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D5FF40]" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D5FF40]">
                DISCUSS YOUR PROJECT
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--color-text-primary)] uppercase leading-tight">
              Tell Us What You <br />
              <span className="text-[#D5FF40]">Want to Grow.</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed font-normal">
              Whether you are starting from scratch or looking to grow an existing business, let&apos;s explore how digital can create new opportunities for you. Honest advice, clear technical scoping, and zero sales pressure.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Form & Direct Info */}
      <section className="container-cyber pb-24 border-t border-[rgba(213,255,64,0.12)] pt-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] items-start">
          <MotionReveal delay={0.1}>
            <ContactForm />
          </MotionReveal>

          <MotionReveal delay={0.2} className="space-y-8">
            <ContactMethods />
            <BusinessLocation className="pt-2" />
            <WhatHappensNext />
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
