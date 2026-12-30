"use client";

import Link from "next/link";
import { useScrolled } from "@/hooks";
import { needForPath } from "@/features/contact/need";
import { whatsappUrl } from "@/lib/whatsapp";

/** Phones only: keeps WhatsApp and the enquiry form one tap away once the opening has scrolled past. */
export function ContactBar({ pathname }: { pathname: string }) {
  const isScrolled = useScrolled(560);
  const need = needForPath(pathname);

  return (
    <div className={`cbar${isScrolled ? " on" : ""}`} inert={!isScrolled}>
      <a
        href={whatsappUrl(`Hi DizitalGrow, I'd like to talk about ${need ? `this: ${need}` : "a project"}.`)}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp us
      </a>
      <Link href="/contact">Discuss your project</Link>
    </div>
  );
}
