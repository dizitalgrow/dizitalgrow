import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import Body from "@/content/terms";

export const metadata: Metadata = {
  title: "Terms of Service | DizitalGrow",
  description:
    "Read the terms, project agreements, and conditions governing digital services and website usage with DizitalGrow.",
  alternates: {
    canonical: "https://dizitalgrow.in/terms",
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    locale: "en_IN",
    title: "Terms of Service | DizitalGrow",
    description: "Terms and conditions governing DizitalGrow digital services.",
    url: "https://dizitalgrow.in/terms",
    siteName: "DizitalGrow",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Terms of service" }], "/terms")} />
      <Body />
    </>
  );
}
