"use client";

import { useState } from "react";
import { TITLE_LIMIT, breadcrumb, titleWidth } from "../logic/serp";
import { Choice, TextField } from "../ui/fields";

const DEVICES = [["desktop", "Desktop"], ["mobile", "Mobile"]] as const;

export function SerpPreview() {
  const [title, setTitle] = useState("Website Development Services in India | DizitalGrow");
  const [address, setAddress] = useState("https://dizitalgrow.in/services/web-development");
  const [description, setDescription] = useState("Fast business websites that explain what you sell and turn visitors into enquiries. See what is included, how long it takes and how to start.");
  const [device, setDevice] = useState<(typeof DEVICES)[number][0]>("desktop");
  const width = titleWidth(title);
  const { host, trail } = breadcrumb(address);

  return (
    <div className="calc calc-doc">
      <div className="calc-in">
        <TextField label="Page title" value={title} onChange={setTitle} hint={`${title.length} characters, ${width} of ${TITLE_LIMIT} pixels.${width > TITLE_LIMIT ? " Google may cut this off." : ""}`} />
        <TextField label="Page address" type="url" value={address} onChange={setAddress} />
        <TextField label="Description" rows={4} value={description} onChange={setDescription} hint={`${description.length} characters. Google often shows about 155 on desktop and 120 on mobile.`} />
      </div>
      <div className="calc-in">
        <Choice label="Preview on" value={device} options={DEVICES} onChange={setDevice} />
        <div className={`serp ${device}`} role="group" aria-label="Google result preview">
          <div className="serp-site">
            <span aria-hidden="true">{host.charAt(0).toUpperCase()}</span>
            <div>
              <p>{host}</p>
              <p>{trail}</p>
            </div>
          </div>
          <p className="serp-title">{title || "Your page title"}</p>
          <p className="serp-text">{description || "Your description"}</p>
        </div>
      </div>
    </div>
  );
}
