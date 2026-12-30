"use client";

import { useState } from "react";
import { joinSections } from "../logic/writing";
import { TextField } from "../ui/fields";
import { TextOutput } from "../ui/output";

export function LinkedInAboutBuilder() {
  const [hook, setHook] = useState("I help small exporters file GST and FEMA paperwork on time.");
  const [story, setStory] = useState("I am an accountant in Surat. I started in a textile firm, so I know what month end looks like from the inside.");
  const [wins, setWins] = useState("• Set up monthly GST filing for a team of 12\n• Moved five years of records from paper to Tally");
  const [skills, setSkills] = useState("GST returns, FEMA filings, Tally, export documents");
  const [contact, setContact] = useState("Send me a message here with your question.");
  const text = joinSections([["", hook], ["", story], ["What I have done", wins], ["What I work on", skills], ["Get in touch", contact]]);

  const clear = () => [setHook, setStory, setWins, setSkills, setContact].forEach((set) => set(""));

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Who you help and how" hint="People see this before they click to read more." rows={2} value={hook} onChange={setHook} />
        <TextField label="Your story" rows={4} value={story} onChange={setStory} />
        <TextField label="Work you are proud of, one per line" rows={4} value={wins} onChange={setWins} />
        <TextField label="Skills" value={skills} onChange={setSkills} />
        <TextField label="How to reach you" value={contact} onChange={setContact} />
      </div>
      <TextOutput label="Your About section" text={text} copyLabel="Copy to LinkedIn" empty="Your About section shows here." limit={2600}>
        <button type="button" className="btn" disabled={!text} onClick={clear}>
          Clear all
        </button>
      </TextOutput>
    </div>
  );
}
