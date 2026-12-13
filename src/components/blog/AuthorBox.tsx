import Image from "next/image";
import Link from "next/link";
import { urlFor, isRealAuthor, type SanityAuthor } from "@/lib/sanity";
import { BrandMark } from "@/components/brand/BrandMark";

interface AuthorProps {
  author?: SanityAuthor | null;
  /** The post's plain `author` string, used when no author document is linked. */
  fallbackName?: string;
}

function hasImage(author?: SanityAuthor | null) {
  const asset = author?.photo?.asset as { _ref?: string; _id?: string; url?: string } | undefined;
  return Boolean(asset?._ref || asset?._id || asset?.url);
}

function Avatar({ author, name }: { author?: SanityAuthor | null; name: string }) {
  const photoUrl =
    isRealAuthor(author) && hasImage(author)
      ? urlFor(author.photo!).width(120).height(120).fit("crop").auto("format").url()
      : null;
  return (
    <span className="avatar" aria-hidden={photoUrl ? undefined : true}>
      {photoUrl ? (
        <Image src={photoUrl} alt={author?.photo?.alt || name} width={48} height={48} unoptimized />
      ) : isRealAuthor(author) ? (
        name.charAt(0).toUpperCase()
      ) : (
        <BrandMark variant="light" size={36} />
      )}
    </span>
  );
}

/** Byline under the post title. */
export function AuthorByline({ author, fallbackName }: AuthorProps) {
  const real = isRealAuthor(author);
  const name = real ? author.name : fallbackName || "Dizital Grow Editorial";

  return (
    <div className="row g2" style={{ flexWrap: "nowrap" }}>
      <Avatar author={author} name={name} />
      <div>
        <p style={{ font: "600 15px var(--font-body)", color: "#0A0A0A", margin: 0 }}>By {name}</p>
        <p className="mono muted" style={{ margin: 0 }}>
          {real && author.designation ? author.designation : "Reviewed by the DizitalGrow team"}
        </p>
      </div>
    </div>
  );
}

/** Author box near the end of a post. Shows the full profile only for real author documents. */
export function AuthorBox({ author, fallbackName }: AuthorProps) {
  const real = isRealAuthor(author);
  const name = real ? author.name : fallbackName || "Dizital Grow Editorial";
  const bio = real
    ? author.bio
    : "Written by the DizitalGrow team. We cite sources at the end of every post and update guides when the platforms change.";

  return (
    <div className="author">
      <Avatar author={author} name={name} />
      <div>
        <p style={{ font: "700 18px var(--font-head)", color: "#0A0A0A" }}>{name}</p>
        {real && author.designation && <p className="mono muted">{author.designation}</p>}
        <p className="muted" style={{ fontSize: 15, marginTop: 4 }}>
          {bio} <Link href="/blog/editorial-policy">Editorial policy</Link>
        </p>
        {real && author.linkedinUrl && (
          <a href={author.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mono">
            LinkedIn profile ↗
          </a>
        )}
      </div>
    </div>
  );
}
