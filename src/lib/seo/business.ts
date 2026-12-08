/**
 * Real business facts used in structured data, the footer and /contact.
 *
 * Only add a value here when the owner has confirmed it. Empty values are skipped
 * everywhere (no address -> no PostalAddress, no LocalBusiness, nothing rendered).
 */
export interface BusinessAddress {
  streetAddress?: string;
  addressLocality: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry: "IN";
}

export interface BusinessProfile {
  name: string;
  email: string;
  /** E.164 format */
  telephone: string;
  /** Human-readable format for display */
  telephoneDisplay: string;
  instagramUrl: string;
  whatsappChannelUrl: string;
  /** Real address, or null for "service area only" (not yet confirmed by the owner). */
  address: BusinessAddress | null;
  /** Opening hours in schema.org format, e.g. "Mo-Sa 10:00-19:00". Empty until confirmed. */
  openingHours: string[];
  /** Google Business Profile URL. Empty until provided. */
  googleBusinessProfileUrl: string;
}

export const BUSINESS_PROFILE: BusinessProfile = {
  name: "DizitalGrow",
  email: "contact@dizitalgrow.in",
  telephone: "+919187126193",
  telephoneDisplay: "+91 91871 26193",
  instagramUrl: "https://www.instagram.com/dizitalgrow/",
  whatsappChannelUrl: "https://whatsapp.com/channel/0029VbDnyoKFHWq92fKIGj2N",
  address: null,
  openingHours: [],
  googleBusinessProfileUrl: "",
};
