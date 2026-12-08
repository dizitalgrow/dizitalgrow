import { MapPin } from "lucide-react";
import { BUSINESS_PROFILE } from "@/lib/seo/business";

/**
 * Address / service area and Google Business Profile link.
 * Renders nothing until the owner confirms the details in src/lib/seo/business.ts.
 */
export function BusinessLocation({ className = "" }: { className?: string }) {
  const { address, googleBusinessProfileUrl } = BUSINESS_PROFILE;
  if (!address && !googleBusinessProfileUrl) return null;

  const line = address
    ? [address.streetAddress, address.addressLocality, address.addressRegion, address.postalCode]
        .filter(Boolean)
        .join(", ")
    : null;

  return (
    <div className={`flex flex-col gap-2 text-xs font-mono ${className}`}>
      {line && (
        <address className="not-italic inline-flex items-start gap-2 text-[#B0B0B0]">
          <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#D5FF40]" aria-hidden="true" />
          <span>{line}</span>
        </address>
      )}
      {googleBusinessProfileUrl && (
        <a
          href={googleBusinessProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#D5FF40] hover:underline"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Find us on Google</span>
        </a>
      )}
    </div>
  );
}
