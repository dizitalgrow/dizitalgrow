import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/contact";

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
    <>
      <JsonLd data={contactPageSchema} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact" }], "/contact")} />
      <Body />
    </>
  );
}
