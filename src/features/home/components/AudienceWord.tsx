"use client";

import RotatingText from "@/components/react-bits/RotatingText";

const AUDIENCES = ["Clinics", "Coaching centres", "Shops", "D2C brands", "Consultants", "Startups"];

/** Rotating line under the audience heading. Decorative: the list beside it says the same in full. */
export function AudienceWord() {
  return (
    <p className="aud-word" aria-hidden="true">
      <RotatingText
        texts={AUDIENCES}
        effect="slide"
        highlight
        highlightColor="#D5FF40"
        rotationInterval={2400}
        staggerDuration={0.015}
        pauseOnHover
      />
    </p>
  );
}
