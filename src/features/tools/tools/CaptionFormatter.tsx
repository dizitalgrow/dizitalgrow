"use client";

import { useState } from "react";
import { countHashtags, formatCaption } from "../logic/writing";
import { TextField } from "../ui/fields";
import { TextOutput } from "../ui/output";

const EXAMPLE = "Three things to check before you order a birthday cake:\n\n1. How many people will eat it?\n2. Any allergies?\n3. Who will pick it up?\n\nSave this for the next birthday.";

export function CaptionFormatter() {
  const [caption, setCaption] = useState(EXAMPLE);
  const [hashtags, setHashtags] = useState("#punebakery #birthdaycake");
  const text = formatCaption(caption, hashtags);
  const tags = countHashtags(text);

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Your caption" rows={10} value={caption} onChange={setCaption} placeholder="Write it with normal line breaks" />
        <TextField
          label="Hashtags"
          value={hashtags}
          onChange={setHashtags}
          placeholder="#yourcity #yourproduct"
          hint={`${tags} hashtag${tags === 1 ? "" : "s"}. Instagram has been cutting its limit to 5 a post, so use the closest matches.`}
        />
      </div>
      <TextOutput label="Ready to paste" text={text} copyLabel="Copy caption" empty="Your caption shows here." limit={2200} />
    </div>
  );
}
