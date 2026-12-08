import Image from "next/image";
import { urlFor, isRealAuthor, type SanityAuthor } from "@/lib/sanity";

interface AuthorProps {
  author?: SanityAuthor | null;
  /** The post's plain `author` string, used when no author document is linked. */
  fallbackName?: string;
}

function hasImage(author?: SanityAuthor | null) {
  const asset = author?.photo?.asset as { _ref?: string; _id?: string; url?: string } | undefined;
  return Boolean(asset?._ref || asset?._id || asset?.url);
}

/** Compact byline under the post title. */
export function AuthorByline({ author, fallbackName }: AuthorProps) {
  const real = isRealAuthor(author);
  const name = real ? author.name : fallbackName || "DizitalGrow Editorial";
  const photoUrl = real && hasImage(author) ? urlFor(author.photo!).width(80).height(80).fit("crop").auto("format").url() : null;

  return (
    <div className="flex items-center gap-3 text-xs font-mono">
      {photoUrl ? (
        <Image
          src={photoUrl}
          alt={author?.photo?.alt || name}
          width={32}
          height={32}
          className="h-8 w-8 rounded-[2px] border border-[rgba(213,255,64,0.25)] object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#141414] border border-[rgba(213,255,64,0.25)] font-display text-xs font-bold text-[#D5FF40]"
        >
          {name.charAt(0).toUpperCase()}
        </span>
      )}
      <div>
        <span className="text-[var(--color-text-primary)] font-bold block">By {name}</span>
        {real && author.designation && (
          <span className="text-[10px] uppercase tracking-wider text-[#B0B0B0]">{author.designation}</span>
        )}
      </div>
    </div>
  );
}

/** Author box at the end of a post. Shows the full profile only for real author documents. */
export function AuthorBox({ author, fallbackName }: AuthorProps) {
  const real = isRealAuthor(author);
  const name = real ? author.name : fallbackName || "DizitalGrow Editorial";
  const bio = real
    ? author.bio
    : "Written by the DizitalGrow team. We cite our sources at the end of every post and update guides when the platforms change.";
  const photoUrl = real && hasImage(author) ? urlFor(author.photo!).width(160).height(160).fit("crop").auto("format").url() : null;

  return (
    <section
      aria-labelledby="author-box-heading"
      className="border border-[rgba(213,255,64,0.18)] bg-[#0A0A0A] p-5 sm:p-6 rounded-[2px] flex gap-4 items-start"
    >
      {photoUrl && (
        <Image
          src={photoUrl}
          alt={author?.photo?.alt || name}
          width={64}
          height={64}
          className="h-16 w-16 shrink-0 rounded-[2px] border border-[rgba(213,255,64,0.25)] object-cover"
        />
      )}
      <div className="space-y-2 min-w-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#D5FF40] font-bold block">
          {"// About the author"}
        </span>
        <h2 id="author-box-heading" className="font-display text-base font-bold uppercase tracking-tight text-[var(--color-text-primary)]">
          {name}
        </h2>
        {real && author.designation && (
          <p className="text-xs font-mono text-[#B0B0B0]">{author.designation}</p>
        )}
        {bio && <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{bio}</p>}
        {real && author.linkedinUrl && (
          <a
            href={author.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-xs font-mono font-bold uppercase tracking-wider text-[#D5FF40] hover:underline focus-cyber"
          >
            LinkedIn profile
          </a>
        )}
      </div>
    </section>
  );
}
