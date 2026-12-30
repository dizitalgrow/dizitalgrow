import type { ReactNode } from "react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";

/** Bento tile with a lime light that follows the pointer (React Bits SpotlightCard). */
export function Tile({ children }: { children: ReactNode }) {
  return (
    <SpotlightCard
      className="tile"
      spotlightColor="#D5FF40"
      intensity={0.42}
      spotlightSize={320}
      proximity={0}
      borderGlow={0}
      flare={false}
    >
      {children}
    </SpotlightCard>
  );
}
