import { serializeJsonLd, type JsonLdNode } from "@/lib/seo/jsonld";

interface JsonLdProps {
  data: JsonLdNode | JsonLdNode[] | null | undefined;
}

/** Renders one JSON-LD script tag. Renders nothing for null data. */
export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
