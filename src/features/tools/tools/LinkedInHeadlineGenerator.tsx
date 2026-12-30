"use client";

import { useState } from "react";
import { HEADLINE_TONES, countCharacters, fillAll } from "../logic/writing";
import { Choice, TextField } from "../ui/fields";
import { TextOptions } from "../ui/output";

const TONES = [["clear", "Clear"], ["results", "Results first"], ["founder", "Founder"], ["jobseeker", "Job seeker"]] as const;
const LIMIT = 220;

export function LinkedInHeadlineGenerator() {
  const [role, setRole] = useState("Accountant");
  const [niche, setNiche] = useState("GST and FEMA filings");
  const [audience, setAudience] = useState("Helping small exporters stay compliant");
  const [tone, setTone] = useState<(typeof TONES)[number][0]>("clear");
  const options = fillAll(HEADLINE_TONES[tone], { role, niche, audience }).map((text) => {
    const count = countCharacters(text);
    return { text, note: `${count} of ${LIMIT} characters`, isOver: count > LIMIT };
  });

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Your role" value={role} onChange={setRole} placeholder="Accountant" />
        <TextField label="Your main skill" value={niche} onChange={setNiche} placeholder="GST and FEMA filings" />
        <TextField label="Who you help and how" value={audience} onChange={setAudience} placeholder="Helping small exporters stay compliant" />
        <Choice label="Tone" value={tone} options={TONES} onChange={setTone} />
      </div>
      <TextOptions label="Your headlines" empty="Fill in at least two fields to see headlines." options={options} />
    </div>
  );
}
