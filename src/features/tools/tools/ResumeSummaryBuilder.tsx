"use client";

import { useState } from "react";
import { countText } from "../logic/text";
import { resumeSummaries } from "../logic/writing";
import { NumberField, TextField } from "../ui/fields";
import { TextOptions } from "../ui/output";

export function ResumeSummaryBuilder() {
  const [title, setTitle] = useState("Payroll executive");
  const [years, setYears] = useState(3);
  const [industry, setIndustry] = useState("manufacturing");
  const [skills, setSkills] = useState("Excel, Tally, PF and ESI filing");
  const [impact, setImpact] = useState("handled monthly payroll for 120 staff");
  const options = resumeSummaries({ title, years, industry, skills, impact }).map((text) => ({ text, note: `${countText(text).words} words` }));

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Job title you want" value={title} onChange={setTitle} placeholder="Payroll executive" />
        <NumberField label="Years of experience" hint="Use 0 if you are starting out." max={60} value={years} onChange={setYears} />
        <TextField label="Industry" value={industry} onChange={setIndustry} placeholder="manufacturing" />
        <TextField label="Skills from the job post" value={skills} onChange={setSkills} placeholder="Excel, Tally" />
        <TextField label="Something you did" hint="Start with a verb in the past tense: handled, built, sold." value={impact} onChange={setImpact} placeholder="handled monthly payroll for 120 staff" />
      </div>
      <TextOptions label="Your summaries" empty="Add a job title to see summaries." options={options} />
    </div>
  );
}
