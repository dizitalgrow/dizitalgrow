import type { ReactNode } from "react";
import { Dots } from "@/components/sections/Dots";

/** Lime panel that holds the example beside a page heading. */
export function HeroStage({ children }: { children: ReactNode }) {
  return (
    <div className="stage">
      <Dots tone="lime" />
      <div className="stage-in">{children}</div>
    </div>
  );
}
