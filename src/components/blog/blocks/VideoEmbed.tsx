import React from "react";
import type { VideoEmbedBlock } from "@/lib/sanity";

interface VideoEmbedProps {
  value: VideoEmbedBlock;
}

function getEmbedUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    // YouTube
    if (url.hostname.includes("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v) return `https://www.youtube-nocookie.com/embed/${v}`;
    }
    if (url.hostname.includes("youtu.be")) {
      const v = url.pathname.replace(/^\//, "");
      if (v) return `https://www.youtube-nocookie.com/embed/${v}`;
    }
    // Vimeo
    if (url.hostname.includes("vimeo.com")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
    return rawUrl;
  } catch {
    return null;
  }
}

export function VideoEmbed({ value }: VideoEmbedProps) {
  if (!value || !value.url) return null;

  const embedUrl = getEmbedUrl(value.url);
  if (!embedUrl) return null;

  return (
    <figure className="tbl">
      <div className="video">
        <iframe
          src={embedUrl}
          title={value.caption || "Embedded video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      {value.caption && (
        <figcaption className="muted" style={{ fontSize: 14, marginTop: 12 }}>
          {value.caption}
        </figcaption>
      )}
    </figure>
  );
}
