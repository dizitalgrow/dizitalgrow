"use client";

import dynamic from "next/dynamic";

// Decoration only, so it loads after the page and never blocks the text.
const DotGrid = dynamic(() => import("@/components/react-bits/DotGrid"), { ssr: false });

const TONES = {
  lime: { baseColor: "#BFE838", activeColor: "#050505" },
  ink: { baseColor: "#262626", activeColor: "#D5FF40" },
} as const;

/** Dot field (React Bits DotGrid) in the brand colours, filling its parent. */
export function Dots({ tone = "lime" }: { tone?: keyof typeof TONES }) {
  return (
    <div className="dots" aria-hidden="true">
      <DotGrid {...TONES[tone]} dotSize={4} gap={22} proximity={130} swell={0.7} strength={0.7} glow={0} intro={false} clickShock={false} />
    </div>
  );
}
