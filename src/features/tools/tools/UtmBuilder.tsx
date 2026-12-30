"use client";

import { useState } from "react";
import { buildUtmUrl } from "../logic/utm";
import { TextField } from "../ui/fields";
import { TextOutput } from "../ui/output";

export function UtmBuilder() {
  const [address, setAddress] = useState("https://dizitalgrow.in/services");
  const [source, setSource] = useState("instagram");
  const [medium, setMedium] = useState("social");
  const [campaign, setCampaign] = useState("diwali offer");
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("");
  const link = buildUtmUrl(address, { source, medium, campaign, term, content });
  const missing = Object.entries({ source, medium, campaign }).filter(([, value]) => !value.trim()).map(([name]) => name);

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField
          label="Page address"
          value={address}
          onChange={setAddress}
          placeholder="https://yourwebsite.com/page"
          error={address.trim() && !link ? "Check the address. It should look like yourwebsite.com/page." : null}
        />
        <TextField label="Source" hint="Where the link sits: instagram, newsletter, whatsapp." value={source} onChange={setSource} />
        <TextField label="Medium" hint="The type of traffic: social, email, cpc." value={medium} onChange={setMedium} />
        <TextField label="Campaign" hint="The offer or launch." value={campaign} onChange={setCampaign} />
        <TextField label="Keyword (optional)" value={term} onChange={setTerm} />
        <TextField label="Version (optional)" hint="Tells two links in the same campaign apart." value={content} onChange={setContent} />
      </div>
      <TextOutput
        label="Your tracking link"
        text={link ?? ""}
        copyLabel="Copy link"
        empty="Add a page address to create the link."
        note={missing.length > 0 ? `Still missing: ${missing.join(", ")}. GA4 needs all three to group visits.` : "We use lowercase and hyphens, because GA4 counts Email and email as two sources."}
      />
    </div>
  );
}
