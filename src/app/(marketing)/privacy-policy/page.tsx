import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
      "How DizitalGrow collects, uses and protects your information when you visit our website, send an enquiry or use our free tools.",
  alternates: {
    canonical: "https://dizitalgrow.in/privacy-policy",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Privacy Policy | DizitalGrow",
    description: "DizitalGrow Privacy Policy. Information handling, cookies, and data protection.",
    url: "https://dizitalgrow.in/privacy-policy",
    siteName: "DizitalGrow",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Privacy policy" }], "/privacy-policy")} />
      <Body />
    </>
  );
}
