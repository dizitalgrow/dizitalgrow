import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { relatedServicesForCategory } from "@/constants/blog-categories";

interface RelatedServiceProps {
  category?: string;
}

/** "Related service" block on posts, driven by the category -> service mapping. */
export function RelatedService({ category }: RelatedServiceProps) {
  const services = relatedServicesForCategory(category);
  if (services.length === 0) return null;

  return (
    <aside
      aria-labelledby="related-service-heading"
      className="border border-[rgba(213,255,64,0.18)] bg-[#0A0A0A] p-5 sm:p-6 rounded-[2px] space-y-4"
    >
      <h2
        id="related-service-heading"
        className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#D5FF40]"
      >
        {"// Related service"}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {services.map((service) => (
          <li key={service.href}>
            <Link
              href={service.href}
              className="group flex h-full min-h-[44px] flex-col justify-between gap-2 border border-[rgba(213,255,64,0.12)] bg-[#101010] p-4 rounded-[2px] hover:border-[#D5FF40] transition-colors focus-cyber"
            >
              <span className="font-display text-sm font-bold uppercase tracking-tight text-white group-hover:text-[#D5FF40] inline-flex items-center gap-1.5">
                {service.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                {service.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
