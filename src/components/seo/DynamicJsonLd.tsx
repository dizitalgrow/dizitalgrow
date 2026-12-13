import { getDynamicSeoSettings } from "@/lib/seo/dynamic-seo";
import { faqPageJsonLd, serializeJsonLd, type JsonLdNode } from "@/lib/seo/jsonld";

export async function DynamicJsonLd() {
  const settings = await getDynamicSeoSettings();
  const baseUrl = (settings.global.baseUrl || "https://dizitalgrow.in").replace(/\/+$/, "");
  const s = settings.schema;
  const orgId = `${baseUrl}/#organization`;
  const logoUrl = s.logoUrl || `${baseUrl}/android-chrome-512x512.png`;

  const addressNode: JsonLdNode | undefined =
    s.streetAddress || s.city || s.region || s.postalCode
      ? {
          "@type": "PostalAddress",
          ...(s.streetAddress ? { streetAddress: s.streetAddress } : {}),
          ...(s.city ? { addressLocality: s.city } : {}),
          ...(s.region ? { addressRegion: s.region } : {}),
          ...(s.postalCode ? { postalCode: s.postalCode } : {}),
          addressCountry: s.country || "IN",
        }
      : undefined;

  const orgNode: JsonLdNode = {
    "@context": "https://schema.org",
    "@type": s.organizationType || "ProfessionalService",
    "@id": orgId,
    name: s.name,
    ...(s.alternateName ? { alternateName: s.alternateName } : {}),
    url: baseUrl,
    logo: { "@type": "ImageObject", url: logoUrl },
    image: logoUrl,
    description: s.description,
    ...(s.foundingDate ? { foundingDate: s.foundingDate } : {}),
    ...(s.founderName
      ? { founder: { "@type": "Person", name: s.founderName } }
      : {}),
    ...(s.priceRange ? { priceRange: s.priceRange } : {}),
    ...(s.email ? { email: s.email } : {}),
    ...(s.telephone ? { telephone: s.telephone } : {}),
    ...(s.serviceTypes.length > 0 ? { serviceType: s.serviceTypes } : {}),
    ...(s.areaServed.length > 0
      ? {
          areaServed: s.areaServed.map((area) => ({
            "@type": area.toLowerCase() === "india" ? "Country" : "Place",
            name: area,
          })),
        }
      : {}),
    ...(addressNode ? { address: addressNode } : {}),
    ...(s.openingHours.length > 0 ? { openingHours: s.openingHours } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: s.email,
      telephone: s.telephone,
      areaServed: s.country || "IN",
      availableLanguage: ["en", "hi"],
    },
    sameAs: [...s.sameAs, s.googleBusinessProfileUrl].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgNode) }}
    />
  );
}

/**
 * Emits the AI Search (GEO) FAQPage schema only where mounted (Homepage),
 * avoiding duplicate or off-topic FAQPage blocks on blog posts & inner pages.
 */
export async function HomeAiFaqJsonLd() {
  const settings = await getDynamicSeoSettings();
  const faqNode = faqPageJsonLd(settings.aiSearch.faqs);
  if (!faqNode) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqNode) }}
    />
  );
}
