/** Contact details used in the footer, the header, the blog and /contact. Only add what the owner has confirmed. */
interface BusinessProfile {
  email: string;
  /** E.164 format */
  telephone: string;
  /** Human-readable format for display */
  telephoneDisplay: string;
  instagramUrl: string;
}

export const BUSINESS_PROFILE: BusinessProfile = {
  email: "contact@dizitalgrow.in",
  telephone: "+919187126193",
  telephoneDisplay: "+91 91871 26193",
  instagramUrl: "https://www.instagram.com/dizitalgrow/",
};
