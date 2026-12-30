import { fill } from "./writing.ts";

export const PLATFORMS = ["Instagram", "LinkedIn", "X"] as const;
export type Platform = (typeof PLATFORMS)[number];
export type PlanGoal = "enquiries" | "followers" | "trust";

type Kind = "teach" | "mistake" | "proof" | "behind" | "offer" | "answer" | "ask" | "compare";

const POSTS: Record<Kind, { theme: string; idea: string; why: string }> = {
  teach: { theme: "Teach something", idea: "3 things to check before you buy {offer}", why: "People save and share useful posts." },
  mistake: { theme: "Fix a mistake", idea: "The mistake {buyers} make when choosing {offer}", why: "A common mistake makes people stop and read." },
  proof: { theme: "Show proof", idea: "A real order or project, start to finish, with the customer's permission", why: "Real work answers doubts better than claims." },
  behind: { theme: "Show how it is made", idea: "How we prepare {offer}, step by step", why: "People trust a process they can see." },
  offer: { theme: "Make an offer", idea: "What you get with {offer}, the price and how to order", why: "Tells people exactly what to do next." },
  answer: { theme: "Answer a question", idea: "The question {buyers} ask us most about {offer}", why: "One answer helps everyone who was about to ask." },
  ask: { theme: "Start a conversation", idea: "Ask {buyers} what they find hardest about choosing {offer}", why: "Replies give you ideas for next week." },
  compare: { theme: "Compare two options", idea: "Two kinds of {offer}: who each one suits", why: "Helps someone who is close to buying." },
};

const FORMATS: Record<Platform, Record<Kind, string>> = {
  Instagram: { teach: "Carousel", mistake: "Reel", proof: "Reel or before-and-after photos", behind: "Reel", offer: "Single photo with price, plus a story", answer: "Reel, you talking to camera", ask: "Story with a question sticker", compare: "Carousel" },
  LinkedIn: { teach: "Document post", mistake: "Text post", proof: "Text post with photos", behind: "Short video", offer: "Text post, link in the first comment", answer: "Text post", ask: "Poll", compare: "Document post" },
  X: { teach: "Thread", mistake: "Single post", proof: "Post with photos", behind: "Short video", offer: "Post with a link", answer: "Thread", ask: "Poll", compare: "Post with an image" },
};

const WEEKS: Record<PlanGoal, Kind[]> = {
  enquiries: ["teach", "proof", "answer", "offer", "compare", "offer", "ask"],
  followers: ["teach", "mistake", "behind", "teach", "compare", "ask", "proof"],
  trust: ["behind", "proof", "answer", "mistake", "teach", "proof", "offer"],
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const SECOND_IDEA: Partial<Record<Kind, string>> = {
  offer: "Last call: who {offer} is for, and the button to message you",
  teach: "How to get more out of {offer} after you buy it",
  proof: "A customer's own words about {offer}, shared with permission",
};

export function buildWeek({ offer, buyers, platform, goal }: { offer: string; buyers: string; platform: Platform; goal: PlanGoal }) {
  const values = { offer: offer.trim() || "what you sell", buyers: buyers.trim() || "buyers" };
  return WEEKS[goal].map((kind, index, week) => {
    const isRepeat = week.indexOf(kind) < index;
    const idea = (isRepeat && SECOND_IDEA[kind]) || POSTS[kind].idea;
    return { day: DAYS[index], theme: POSTS[kind].theme, idea: fill(idea, values) ?? idea, format: FORMATS[platform][kind], why: POSTS[kind].why };
  });
}
