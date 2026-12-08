import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { PRIMARY_CTA_LABEL, VERIFIED_WHATSAPP_PHONE } from "@/constants/navigation";
import { formatWhatsAppUrl } from "@/lib/utils";

/**
 * Slim sticky bottom bar on mobile: primary CTA + WhatsApp.
 * Rendered on the server from first paint (no layout shift) and paired with a
 * spacer of the same height so it never covers the end of the page.
 */
export function MobileCtaBar() {
  const whatsappUrl = formatWhatsAppUrl(
    VERIFIED_WHATSAPP_PHONE,
    "Hi DizitalGrow, I'd like to discuss a project."
  );

  return (
    <>
      <div aria-hidden="true" className="h-16 md:hidden" />
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-[rgba(213,255,64,0.18)] bg-[#050505]/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-center gap-2 px-3 py-2.5">
          <Link
            href="/contact"
            className="flex-1 inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#D5FF40] px-4 text-xs font-display font-extrabold uppercase tracking-wider text-[#050505] hover:bg-[#c2ea36] transition-colors focus-cyber"
          >
            {PRIMARY_CTA_LABEL}
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with DizitalGrow on WhatsApp"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[rgba(213,255,64,0.25)] bg-[#101010] px-4 text-xs font-mono font-bold uppercase tracking-wider text-white hover:border-[#D5FF40] transition-colors focus-cyber"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#D5FF40]" />
            WhatsApp
          </a>
        </div>
      </nav>
    </>
  );
}
