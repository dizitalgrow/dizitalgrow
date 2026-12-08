import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor, type PortableTextBlock } from "@/lib/sanity";
import { slugifyHeading, extractBlockText } from "@/lib/editorial/heading-utils";

// Custom block components
import { ComparisonTable } from "./blocks/ComparisonTable";
import { CalloutBox } from "./blocks/CalloutBox";
import { FeatureComparisonCard } from "./blocks/FeatureComparisonCard";
import { ProsAndCons } from "./blocks/ProsAndCons";
import { StepByStepGuide } from "./blocks/StepByStepGuide";
import { StatisticCallout } from "./blocks/StatisticCallout";
import { CodeSnippet } from "./blocks/CodeSnippet";
import { VideoEmbed } from "./blocks/VideoEmbed";
import { EditorialCTA } from "./EditorialCTA";
import { FAQSection } from "./FAQSection";

interface PortableTextRendererProps {
  value?: PortableTextBlock[];
}

export const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ value, children }) => {
      const id = slugifyHeading(extractBlockText(value as unknown as PortableTextBlock));
      return <h2 id={id || undefined}>{children}</h2>;
    },
    h3: ({ value, children }) => {
      const id = slugifyHeading(extractBlockText(value as unknown as PortableTextBlock));
      return <h3 id={id || undefined}>{children}</h3>;
    },
    h4: ({ children }) => <h4>{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },

  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },

  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },

  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    underline: ({ children }) => <span style={{ textDecoration: "underline" }}>{children}</span>,
    "strike-through": ({ children }) => <s>{children}</s>,
    code: ({ children }) => <code>{children}</code>,
    link: ({ children, value }) => {
      const href: string = value?.href || "#";
      const isExternal = /^(https?:|mailto:|tel:)/.test(href);
      const openInNewTab = value?.openInNewTab ?? href.startsWith("http");

      if (isExternal) {
        return (
          <a
            href={href}
            target={openInNewTab ? "_blank" : undefined}
            rel={openInNewTab ? "noopener noreferrer" : undefined}
          >
            {children}
          </a>
        );
      }
      return <Link href={href}>{children}</Link>;
    },
  },

  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref && !value?.asset?._id && !value?.asset?.url) return null;
      const imageUrl = urlFor(value).width(1200).auto("format").url();
      return (
        <figure className="art-fig tbl">
          <div className="frame">
            <Image
              src={imageUrl}
              alt={value.alt || ""}
              fill
              unoptimized
              sizes="(max-width: 1180px) 100vw, 760px"
            />
          </div>
          {value.caption && <figcaption className="muted">{value.caption}</figcaption>}
        </figure>
      );
    },
    comparisonTable: ({ value }) => <ComparisonTable value={value} />,
    callout: ({ value }) => <CalloutBox value={value} />,
    featureComparisonCard: ({ value }) => <FeatureComparisonCard value={value} />,
    prosAndCons: ({ value }) => <ProsAndCons value={value} />,
    stepByStepGuide: ({ value }) => <StepByStepGuide value={value} />,
    statisticCallout: ({ value }) => <StatisticCallout value={value} />,
    codeBlock: ({ value }) => <CodeSnippet value={value} />,
    videoEmbed: ({ value }) => <VideoEmbed value={value} />,
    ctaBanner: ({ value }) => (
      <EditorialCTA
        variant="inline"
        config={{
          customTitle: value.headline,
          customDescription: value.description,
          customButtonText: value.buttonLabel,
          customButtonUrl: value.buttonUrl,
          targetService: value.targetService,
        }}
      />
    ),
    faqBlock: ({ value }) => (
      <FAQSection heading={value.heading} items={value.items} />
    ),
  },
};

export function PortableTextRenderer({ value }: PortableTextRendererProps) {
  if (!value || !Array.isArray(value) || value.length === 0) {
    return null;
  }

  return <PortableText value={value} components={portableTextComponents} />;
}
