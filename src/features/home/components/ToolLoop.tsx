import LogoLoop, { type LogoItem } from "@/components/react-bits/LogoLoop";
import { TOOL_CATEGORIES, TOOLS_DATA } from "@/constants/tools-data";

const tools: LogoItem[] = Object.values(TOOL_CATEGORIES)
  .flatMap((category) => category.toolSlugs)
  .filter((slug, index, all) => TOOLS_DATA[slug] && all.indexOf(slug) === index)
  .map((slug) => ({
    node: <span className="tl">{TOOLS_DATA[slug].title}</span>,
    title: TOOLS_DATA[slug].title,
    href: `/tools/${slug}`,
  }));

const half = Math.ceil(tools.length / 2);
const rows = [tools.slice(0, half), tools.slice(half)];

/** Two slow rows of tool links that stop under the pointer (React Bits LogoLoop). */
export function ToolLoop() {
  return (
    <div className="tool-loop" data-clip>
      {rows.map((row, index) => (
        <LogoLoop
          key={index}
          logos={row}
          speed={34}
          direction={index === 0 ? "left" : "right"}
          logoHeight={52}
          gap={14}
          pauseOnHover
          intro={false}
          ariaLabel={index === 0 ? "Free tools" : "More free tools"}
        />
      ))}
    </div>
  );
}
