import type { Metadata } from "next";
import { getDynamicPageSeo } from "@/lib/seo/dynamic-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/contact";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageSeo("/contact", {
    title: "Contact Us: Discuss Your Project",
    description:
      "Tell us about your website, app, ads or tracking project. We reply with clear next steps and a budget range, with no high-pressure sales.",
    path: "/contact",
  });
}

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
