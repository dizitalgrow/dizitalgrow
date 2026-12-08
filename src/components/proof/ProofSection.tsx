import Image from "next/image";
import { getTestimonials, urlFor } from "@/lib/sanity";

interface ProofSectionProps {
  /** Show only testimonials for this service slug (e.g. "meta-ads"). */
  service?: string;
  limit?: number;
  className?: string;
}

/**
 * Client proof from real, approved Sanity testimonials.
 * Renders nothing when there are none. Never seed it with sample data.
 */
export async function ProofSection({ service, limit = 3, className = "" }: ProofSectionProps) {
  const all = await getTestimonials();
  const items = (service ? all.filter((t) => t.service === service) : all).slice(0, limit);
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="proof-heading"
      className={`py-16 md:py-20 border-b border-[rgba(213,255,64,0.12)] ${className}`}
    >
      <div className="container-cyber space-y-8">
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#D5FF40] font-bold">
            {"// Client words"}
          </span>
          <h2
            id="proof-heading"
            className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--color-text-primary)]"
          >
            What clients <span className="text-[#D5FF40]">say</span>
          </h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {items.map((t) => {
            const photo =
              t.photo?.asset?._ref || t.photo?.asset?._id || t.photo?.asset?.url
                ? urlFor(t.photo).width(96).height(96).fit("crop").auto("format").url()
                : null;
            const who = [t.clientRole, t.company, t.city].filter(Boolean).join(", ");
            return (
              <li
                key={t._id}
                className="flex flex-col justify-between gap-5 border border-[rgba(213,255,64,0.15)] bg-[#0A0A0A] p-6 rounded-[2px]"
              >
                <blockquote className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                {t.result && (
                  <p className="font-mono text-xs uppercase tracking-wider text-[#D5FF40]">{t.result}</p>
                )}
                <div className="flex items-center gap-3">
                  {photo && (
                    <Image
                      src={photo}
                      alt={t.photo?.alt || t.clientName}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-[2px] object-cover border border-[rgba(213,255,64,0.2)]"
                    />
                  )}
                  <div className="text-xs">
                    <p className="font-bold text-[var(--color-text-primary)]">{t.clientName}</p>
                    {who && <p className="text-[#B0B0B0]">{who}</p>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
