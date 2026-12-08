import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy | DizitalGrow",
  description:
    "Learn how DizitalGrow collects, utilizes, safeguards, and handles your data and privacy across our website, services, and free tools.",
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
