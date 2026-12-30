import Link from "next/link";
import Magnet from "@/components/react-bits/Magnet";
import { Dots } from "@/components/sections/Dots";

export interface CtaLink {
  label: string;
  href: string;
}

function Action({ link, primary }: { link: CtaLink; primary: boolean }) {
  const className = primary ? "btn p lg" : "btn lg";
  if (link.href.startsWith("http")) {
    return (
      <a className={className} href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    );
  }
  return (
    <Link className={className} href={link.href}>
      {link.label}
    </Link>
  );
}

/** Closing panel used at the end of every page: one question, one main action. */
export function ClosingCta({ title, text, links }: { title: string; text: string; links: CtaLink[] }) {
  return (
    <section className="close">
      <Dots tone="lime" />
      <div className="wrap close-in">
        <h2>{title}</h2>
        <div className="close-act">
          <p>{text}</p>
          <div className="row g2">
            {links.map((link, index) =>
              index === 0 ? (
                <Magnet key={link.href} padding={60} magnetStrength={5}>
                  <Action link={link} primary />
                </Magnet>
              ) : (
                <Action key={link.href} link={link} primary={false} />
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
