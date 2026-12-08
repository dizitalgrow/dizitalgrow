import Image from "next/image";
import { getTeamAuthors, urlFor } from "@/lib/sanity";

/**
 * Founder / team block for /about, driven by Sanity author documents.
 * Renders nothing until real author profiles exist.
 */
export async function TeamSection() {
  const people = await getTeamAuthors();
  if (people.length === 0) return null;

  return (
    <section aria-labelledby="team-heading" className="py-16 md:py-20 border-b border-[rgba(213,255,64,0.12)]">
      <div className="container-cyber space-y-8">
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#D5FF40] font-bold">
            {"// The people behind DizitalGrow"}
          </span>
          <h2
            id="team-heading"
            className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white"
          >
            Who you will <span className="text-[#D5FF40]">work with</span>
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((person) => {
            const photo =
              person.photo?.asset?._ref || person.photo?.asset?._id || person.photo?.asset?.url
                ? urlFor(person.photo).width(240).height(240).fit("crop").auto("format").url()
                : null;
            return (
              <li
                key={person._id}
                className="flex gap-4 border border-[rgba(213,255,64,0.15)] bg-[#0A0A0A] p-5 rounded-[2px]"
              >
                {photo && (
                  <Image
                    src={photo}
                    alt={person.photo?.alt || person.name}
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-[2px] object-cover border border-[rgba(213,255,64,0.2)]"
                  />
                )}
                <div className="space-y-1.5 min-w-0">
                  <h3 className="font-display text-base font-bold uppercase tracking-tight text-white">
                    {person.name}
                  </h3>
                  {person.designation && (
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#D5FF40]">
                      {person.designation}
                    </p>
                  )}
                  {person.bio && (
                    <p className="text-sm text-[#B0B0B0] leading-relaxed">{person.bio}</p>
                  )}
                  {person.linkedinUrl && (
                    <a
                      href={person.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-xs font-mono font-bold uppercase tracking-wider text-[#D5FF40] hover:underline focus-cyber"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
