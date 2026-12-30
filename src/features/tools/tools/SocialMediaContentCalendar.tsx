"use client";

import { useState } from "react";
import { PLATFORMS, buildWeek, type PlanGoal, type Platform } from "../logic/content-plan";
import { Choice, TextField } from "../ui/fields";
import { CopyButton } from "../ui/output";

const GOALS = [["enquiries", "Get enquiries"], ["followers", "Get followers"], ["trust", "Build trust"]] as const;
const PLATFORM_OPTIONS = PLATFORMS.map((name) => [name, name] as const);

export function SocialMediaContentCalendar() {
  const [offer, setOffer] = useState("eggless birthday cakes");
  const [buyers, setBuyers] = useState("parents in Pune");
  const [platform, setPlatform] = useState<Platform>("Instagram");
  const [goal, setGoal] = useState<PlanGoal>("enquiries");
  const week = buildWeek({ offer, buyers, platform, goal });
  const text = week.map((post) => `${post.day}: ${post.theme}\nIdea: ${post.idea}\nFormat: ${post.format}`).join("\n\n");

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="What you sell" value={offer} onChange={setOffer} placeholder="eggless birthday cakes" />
        <TextField label="Who buys it" value={buyers} onChange={setBuyers} placeholder="parents in Pune" />
        <Choice label="Where you post" value={platform} options={PLATFORM_OPTIONS} onChange={setPlatform} />
        <Choice label="Goal this week" value={goal} options={GOALS} onChange={setGoal} />
      </div>
      <div className="calc-out ink">
        <div className="out-head">
          <p>Your week on {platform}</p>
          <CopyButton text={text} label="Copy the plan" />
        </div>
        <ol className="out-list">
          {week.map((post) => (
            <li key={post.day}>
              <p className="over">
                {post.day}: {post.theme.toLowerCase()}
              </p>
              <p className="out-text">{post.idea}</p>
              <p>
                {post.format}. {post.why}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
