import test from "node:test";
import assert from "node:assert/strict";
import { buildWeek, PLATFORMS } from "../../features/tools/logic/content-plan.ts";
import { chapterProblem, countHashtags, fillAll, formatCaption, HEADLINE_TONES, instagramBio, joinSections, resumeSummaries } from "../../features/tools/logic/writing.ts";

test("headlines skip any line that needs an empty field", () => {
  const all = Object.values(HEADLINE_TONES).flatMap((lines) => fillAll(lines, { role: "Accountant", niche: "GST", audience: "" }));
  assert.ok(all.length > 0);
  assert.ok(all.every((line) => !/\{|\| *$|^ *\|/.test(line)));
  assert.deepEqual(fillAll(HEADLINE_TONES.clear, { role: "", niche: "", audience: "" }), []);
});

test("resume summaries read well with any field missing", () => {
  const full = { title: "Payroll executive", years: 3, skills: "Excel", impact: "Handled payroll for 120 staff.", industry: "manufacturing" };
  assert.match(resumeSummaries(full)[0], /^Payroll executive with 3 years of experience in manufacturing\. Skilled in Excel\. Recently handled payroll for 120 staff\. /);
  assert.match(resumeSummaries({ ...full, years: 1 })[0], /1 year of/);
  for (const key of ["skills", "impact", "industry"]) {
    for (const text of resumeSummaries({ ...full, years: 0, [key]: "" })) assert.doesNotMatch(text, /\{|\.\.| {2}|undefined|0 year/);
  }
  assert.deepEqual(resumeSummaries({ ...full, title: " " }), []);
});

test("sections and bios leave out what is empty", () => {
  assert.equal(joinSections([["", "Hi"], ["Links", " "], ["Skills", "Excel"]]), "Hi\n\nSkills\nExcel");
  assert.equal(instagramBio({ title: "Baker", offer: "", proof: "", action: "" }, "capitals"), "BAKER");
  assert.equal(instagramBio({ title: "", offer: "", proof: "", action: "" }, "emoji"), "");
});

test("captions keep blank lines, and hashtags count in any script", () => {
  assert.equal(formatCaption("One\n\nTwo", "#a"), "One\n\u2800\nTwo\n\u2800\n#a");
  assert.equal(formatCaption(" ", ""), "");
  assert.equal(countHashtags("#दिवाली #cake_2026 # no"), 2);
});

test("YouTube chapter rules", () => {
  assert.equal(chapterProblem("0:00 Start\n1:00 Middle\n1:02:00 End"), null);
  assert.equal(chapterProblem(""), null);
  for (const bad of ["0:10 a\n1:00 b\n2:00 c", "0:00 a\n1:00 b", "0:00 a\n0:05 b\n1:00 c", "0:00 a\n2:00 b\n1:00 c", "Start\n1:00 b\n2:00 c"]) assert.ok(chapterProblem(bad), bad);
});

test("the content plan uses what the visitor typed", () => {
  for (const platform of PLATFORMS) {
    for (const goal of ["enquiries", "followers", "trust"]) {
      const week = buildWeek({ offer: "handmade soap", buyers: "gift shops", platform, goal });
      assert.equal(week.length, 7);
      assert.ok(week.some((post) => post.idea.includes("handmade soap")));
      assert.equal(new Set(week.map((post) => post.idea)).size, 7);
      assert.ok(buildWeek({ offer: "", buyers: "", platform, goal }).every((post) => !post.idea.includes("{")));
    }
  }
});
