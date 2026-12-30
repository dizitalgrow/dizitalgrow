/** Text builders. Anything the visitor leaves empty is left out, so no stray symbols or bare headings. */
type Values = Record<string, string>;

/** Fills "{role} in {city}". Null when a value it needs is empty. */
export function fill(template: string, values: Values): string | null {
  let isComplete = true;
  const text = template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key]?.trim() ?? "";
    if (!value) isComplete = false;
    return value;
  });
  return isComplete ? text : null;
}

export const fillAll = (templates: readonly string[], values: Values) =>
  templates.map((template) => fill(template, values)).filter((text) => text !== null);

/** Joins [heading, body] pairs with a blank line and skips the empty ones. */
export function joinSections(sections: [heading: string, body: string][]) {
  return sections
    .filter(([, body]) => body.trim())
    .map(([heading, body]) => (heading ? `${heading}\n${body.trim()}` : body.trim()))
    .join("\n\n");
}

export const HEADLINE_TONES = {
  clear: ["{role} | {niche}", "{role} specialising in {niche}", "{role} | {niche} | {audience}"],
  results: ["{audience} | {role}", "{role} | {audience}", "{audience} with {niche} | {role}"],
  founder: ["Founder | {audience}", "Founder and {role} | {niche}", "Founder | {niche} | {audience}"],
  jobseeker: ["{role} | {niche} | Open to new roles", "{role} looking for my next team | {niche}", "{role} | {niche}"],
} as const;

const firstLetter = (text: string, change: "toUpperCase" | "toLowerCase") => text.charAt(0)[change]() + text.slice(1);
const withStop = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

export function resumeSummaries({ title, years, skills, impact, industry }: { title: string; years: number; skills: string; impact: string; industry: string }) {
  if (!title.trim()) return [];
  const values = { title, skills, industry, impact: firstLetter(impact.trim(), "toLowerCase"), years: years > 0 ? `${years} year${years === 1 ? "" : "s"}` : "" };
  const first = (...templates: string[]) => fillAll(templates, values)[0] ?? "";
  const summary = (...parts: string[]) => parts.filter(Boolean).map((part) => withStop(firstLetter(part, "toUpperCase"))).join(" ");
  const next = "Looking for a role where I can keep doing this work with a good team";

  const all = [
    summary(first("{title} with {years} of experience in {industry}", "{title} with {years} of experience", "{title} focused on {industry}", "{title}"), first("Skilled in {skills}"), first("Recently {impact}"), next),
    summary(first("{title} who {impact}", "{title}"), first("Brings {years} of experience in {industry}", "Brings {years} of experience", "Interested in {industry}"), first("Works daily with {skills}"), "Ready to bring the same care to a new team"),
    summary(first("{title} skilled in {skills}", "{title}"), first("Over {years} in {industry}, {impact}", "In {industry}, {impact}", "{impact}", "Background in {industry}"), "Works well with others, asks clear questions and finishes what I start"),
  ];
  return [...new Set(all)];
}

export function instagramBio(lines: { title: string; offer: string; proof: string; action: string }, style: "emoji" | "plain" | "capitals") {
  const marks = style === "emoji" ? ["✨ ", "📦 ", "⭐ ", "👇 "] : ["", "", "", ""];
  return [style === "capitals" ? lines.title.toUpperCase() : lines.title, lines.offer, lines.proof, lines.action]
    .map((line, index) => (line.trim() ? marks[index] + line.trim() : ""))
    .filter(Boolean)
    .join("\n");
}

/** Instagram drops empty lines, so each one gets an invisible character (U+2800). */
export function formatCaption(caption: string, hashtags: string) {
  const body = caption.trim() ? caption.trim().split("\n").map((line) => line.trim() || "\u2800").join("\n") : "";
  return [body, hashtags.trim()].filter(Boolean).join("\n\u2800\n");
}

/** Counts tags in any script, Hindi and Tamil included. */
export const countHashtags = (text: string) => text.match(/#[\p{L}\p{M}\p{N}_]+/gu)?.length ?? 0;

export const countCharacters = (text: string) => Array.from(text).length;

/** What YouTube needs before it shows chapters. Null when the list is fine or empty. */
export function chapterProblem(chapters: string): string | null {
  const lines = chapters.split("\n").filter((line) => line.trim());
  if (lines.length === 0) return null;
  const times = lines.map((line) => line.trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})\b/)).map((time) => (time ? Number(time[1] ?? 0) * 3600 + Number(time[2]) * 60 + Number(time[3]) : null));
  if (times.some((time) => time === null)) return "Start every line with a time, such as 1:30.";
  if (times[0] !== 0) return "The first chapter must start at 0:00.";
  if (times.length < 3) return "YouTube needs at least three chapters.";
  if (times.some((time, index) => index > 0 && time! - times[index - 1]! < 10)) return "Keep times in order, with at least 10 seconds for each chapter.";
  return null;
}
