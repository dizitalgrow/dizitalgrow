import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack";

const STEPS = [
  { title: "Understand", text: "We look at your goals, site and ad accounts.", tone: "sand", items: ["Your goal", "Your site", "Your ad accounts"] },
  { title: "Plan", text: "A fixed written scope, price and dates.", tone: "lime", items: ["Scope", "Price", "Dates"] },
  { title: "Build", text: "Site, app, ads or tracking, tested on phones.", tone: "ink", items: ["Site or app", "Ads", "Tracking"] },
  { title: "Check", text: "Every form, event and page tested before launch.", tone: "sand", items: ["Forms", "Events", "Pages"] },
  { title: "Launch", text: "Go live, watch results, keep improving.", tone: "lime", items: ["Go live", "Watch results", "Improve"] },
];

/** The five project steps as cards that stack while the page scrolls (React Bits ScrollStack). */
export function ProcessStack() {
  return (
    <ScrollStack
      className="steps-stack"
      useWindowScroll
      smoothScroll={false}
      itemDistance={140}
      itemStackDistance={16}
      stackPosition="112px"
      itemScale={0.02}
      baseScale={0.92}
      dimAmount={0}
      holdDistance={40}
    >
      {STEPS.map((step, index) => (
        <ScrollStackItem key={step.title} itemClassName={`ps ${step.tone}`}>
          <h3>
            <span>{index + 1}</span> {step.title}
          </h3>
          <p>{step.text}</p>
          <ul>
            {step.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}
