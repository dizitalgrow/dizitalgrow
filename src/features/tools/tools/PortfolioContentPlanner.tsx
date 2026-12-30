"use client";

import { useState } from "react";
import { joinSections } from "../logic/writing";
import { TextField } from "../ui/fields";
import { TextOutput } from "../ui/output";

export function PortfolioContentPlanner() {
  const [project, setProject] = useState("Booking page for a yoga studio");
  const [client, setClient] = useState("Yoga studio");
  const [role, setRole] = useState("Design and build");
  const [timeline, setTimeline] = useState("4 weeks");
  const [tools, setTools] = useState("Figma, Next.js");
  const [problem, setProblem] = useState("Students booked classes by phone, and the studio missed calls during lessons.");
  const [approach, setApproach] = useState("One page with the week's classes and a WhatsApp button on each.");
  const [decisions, setDecisions] = useState("- Class times first, photos second\n- No login to book");
  const [result, setResult] = useState("");

  const facts = [["Client", client], ["My role", role], ["Timeline", timeline], ["Tools", tools]]
    .filter(([, value]) => value.trim())
    .map(([name, value]) => `- **${name}:** ${value.trim()}`)
    .join("\n");
  const outline = joinSections([
    ["", project.trim() && `# ${project.trim()}`],
    ["", facts],
    ["## The problem\n", problem],
    ["## What I did\n", approach],
    ["## Key decisions\n", decisions],
    ["## The result\n", result],
  ]);

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Project name" value={project} onChange={setProject} />
        <div className="pair">
          <TextField label="Client or industry" value={client} onChange={setClient} />
          <TextField label="Your role" value={role} onChange={setRole} />
          <TextField label="Timeline" value={timeline} onChange={setTimeline} />
          <TextField label="Tools used" value={tools} onChange={setTools} />
        </div>
        <TextField label="The problem" rows={3} value={problem} onChange={setProblem} />
        <TextField label="What you did" rows={3} value={approach} onChange={setApproach} />
        <TextField label="Key decisions" rows={3} value={decisions} onChange={setDecisions} />
        <TextField label="The result" rows={3} value={result} onChange={setResult} hint="Only numbers you can prove. No numbers? Say what changed for the client." />
      </div>
      <TextOutput
        label="Case study outline"
        text={outline}
        copyLabel="Copy outline"
        empty="Your outline shows here."
        note="Written in Markdown, so it pastes cleanly into Notion and most site builders."
      />
    </div>
  );
}
