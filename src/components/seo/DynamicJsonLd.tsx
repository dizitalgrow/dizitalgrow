import { getDynamicSeoSettings } from "@/lib/seo/dynamic-seo";
import { faqPageJsonLd, serializeJsonLd, type JsonLdNode } from "@/lib/seo/jsonld";

export async function DynamicJsonLd() {
  const settings = await getDynamicSeoSettings();
  const baseUrl = (settings.global.baseUrl || "https://dizitalgrow.in").replace(/\/+$/, "");
  const s = settings.schema;
  const orgId = `${baseUrl}/#organization`;
  const logoUrl = `${baseUrl}/icon.png`;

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

  const faqNode = faqPageJsonLd(settings.aiSearch.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgNode) }}
      />
      {faqNode && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqNode) }}
        />
      )}
    </>
  );
}
