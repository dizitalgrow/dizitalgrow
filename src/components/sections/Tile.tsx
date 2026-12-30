import type { ReactNode } from "react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";

/** Bento tile with a lime light that follows the pointer (React Bits SpotlightCard). */
export function Tile({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <SpotlightCard
      className={`tile ${className}`.trim()}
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
