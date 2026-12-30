"use client";

import { useState } from "react";
import { Choice, TextField } from "../ui/fields";

const APPS = [["whatsapp", "WhatsApp"], ["facebook", "Facebook"], ["linkedin", "LinkedIn"], ["x", "X"]] as const;

/** Give it a key with the address, so a corrected address is tried again after one that failed. */
function CardImage({ src }: { src: string }) {
  const [hasFailed, setHasFailed] = useState(false);
  if (!src.trim() || hasFailed) {
    return <div className="og-img">{hasFailed ? "This image didn't load. Check the address." : "No image"}</div>;
  }
  // eslint-disable-next-line @next/next/no-img-element -- it can be any address a visitor pastes
  return <img className="og-img" src={src} alt="" onError={() => setHasFailed(true)} />;
}

export function OpenGraphPreview() {
  const [title, setTitle] = useState("DizitalGrow | Websites and Digital Marketing");
  const [description, setDescription] = useState("Websites, apps, ads and tracking for businesses across India.");
  const [domain, setDomain] = useState("dizitalgrow.in");
  const [image, setImage] = useState("https://dizitalgrow.in/og-image.png");
  const [app, setApp] = useState<(typeof APPS)[number][0]>("whatsapp");
  const hasDescription = (app === "whatsapp" || app === "facebook") && description.trim() !== "";

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Title (og:title)" value={title} onChange={setTitle} />
        <TextField label="Description (og:description)" rows={3} value={description} onChange={setDescription} />
        <TextField label="Image address (og:image)" type="url" value={image} onChange={setImage} hint="1200 × 630 pixels works in most apps." />
        <TextField label="Website" value={domain} onChange={setDomain} />
      </div>
      <div className="calc-in">
        <Choice label="Preview in" value={app} options={APPS} onChange={setApp} />
        <div className={`og ${app}`}>
          <CardImage key={image} src={image} />
          <div className="og-text">
            <p className="og-t">{title || "No title"}</p>
            {hasDescription && <p className="og-d">{description}</p>}
            <p className="og-s">{domain}</p>
          </div>
        </div>
        <p className="hint">Apps change their cards now and then, so treat this as a close guide.</p>
      </div>
    </div>
  );
}
