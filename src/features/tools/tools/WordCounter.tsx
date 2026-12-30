"use client";

import { useState } from "react";
import { countText } from "../logic/text";
import { Results } from "../ui/output";

const LIMITS = [
  ["Google Ads headline", 30],
  ["Google Ads description", 90],
  ["Instagram bio", 150],
  ["Meta description (guide)", 160],
  ["LinkedIn headline", 220],
  ["X post", 280],
  ["Instagram caption", 2200],
] as const;

const format = (value: number) => value.toLocaleString("en-IN");

export function WordCounter() {
  const [text, setText] = useState("");
  const count = countText(text);
  const minutes = Math.floor(count.readingSeconds / 60);
  const reading = minutes > 0 ? `${minutes} min ${count.readingSeconds % 60} sec` : `${count.readingSeconds} sec`;

  return (
    <div className="calc">
      <div className="calc-in">
        <div className="field">
          <label htmlFor="wc-text">Your text</label>
          <textarea id="wc-text" rows={14} placeholder="Paste or type here" value={text} onChange={(event) => setText(event.target.value)} />
        </div>
        <button type="button" className="btn" style={{ width: "fit-content" }} disabled={!text} onClick={() => setText("")}>
          Clear text
        </button>
      </div>
      <div className="stack g3">
        <Results
          label="Words"
          value={format(count.words)}
          rows={[
            ["Characters", format(count.characters)],
            ["Without spaces", format(count.charactersNoSpaces)],
            ["Sentences", format(count.sentences)],
            ["Paragraphs", format(count.paragraphs)],
            ["Reading time", reading],
          ]}
        />
        <div>
          <h2 className="limits-t">Does it fit?</h2>
          <dl className="limits">
            {LIMITS.map(([name, limit]) => {
              const left = limit - count.characters;
              return (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd className={left < 0 ? "err" : undefined}>{left < 0 ? `${format(-left)} over` : `${format(left)} left`}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </div>
  );
}
