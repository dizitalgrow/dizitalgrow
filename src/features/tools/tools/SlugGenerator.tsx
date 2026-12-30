"use client";

import { useState } from "react";
import { generateSlug } from "../logic/slug";
import { CheckField, Choice, TextField } from "../ui/fields";
import { TextOutput } from "../ui/output";

const SEPARATORS = [["-", "Hyphen (best for Google)"], ["_", "Underscore"]] as const;

export function SlugGenerator() {
  const [title, setTitle] = useState("How to Choose a Birthday Cake: A Simple Guide!");
  const [separator, setSeparator] = useState<"-" | "_">("-");
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const slug = generateSlug(title, { separator, removeStopWords });

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField
          label="Page title"
          value={title}
          onChange={setTitle}
          placeholder="Your page title"
          error={title.trim() && !slug ? "Use English letters or numbers. Other scripts turn into long codes when shared." : null}
        />
        <Choice label="Between words" value={separator} options={SEPARATORS} onChange={setSeparator} />
        <CheckField label="Leave out small words (a, the, to, in)" checked={removeStopWords} onChange={setRemoveStopWords} />
      </div>
      <TextOutput label="Your slug" text={slug} copyLabel="Copy slug" empty="Your slug shows here." />
    </div>
  );
}
