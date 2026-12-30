"use client";

import { useState } from "react";
import { chapterProblem, joinSections } from "../logic/writing";
import { TextField } from "../ui/fields";
import { TextOutput } from "../ui/output";

export function YouTubeDescriptionBuilder() {
  const [summary, setSummary] = useState("How to bake a soft eggless sponge at home, with the three mistakes that make it dense.");
  const [chapters, setChapters] = useState("0:00 What you need\n1:20 Mixing the batter\n4:05 Baking and testing");
  const [links, setLinks] = useState("Full recipe: https://example.com/recipe");
  const [social, setSocial] = useState("Instagram: @yourname");
  const [hashtags, setHashtags] = useState("#baking #eggless");
  const [disclosure, setDisclosure] = useState("");
  const text = joinSections([["", summary], ["Chapters", chapters], ["Links", links], ["Find me on", social], ["", disclosure], ["", hashtags]]);

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="What the video covers" hint="Viewers see the first two lines before they click for more." rows={3} value={summary} onChange={setSummary} />
        <TextField label="Chapters, one per line" rows={5} value={chapters} onChange={setChapters} error={chapterProblem(chapters)} hint="Start at 0:00 and add at least three." />
        <TextField label="Links" rows={3} value={links} onChange={setLinks} />
        <TextField label="Social profiles" rows={2} value={social} onChange={setSocial} />
        <TextField label="Hashtags" value={hashtags} onChange={setHashtags} />
        <TextField label="Sponsor or affiliate note (optional)" value={disclosure} onChange={setDisclosure} placeholder="Some links earn me a commission." />
      </div>
      <TextOutput label="Your description" text={text} copyLabel="Copy description" empty="Your description shows here." limit={5000} />
    </div>
  );
}
