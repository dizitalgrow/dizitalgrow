"use client";

import { useState } from "react";

/** Shows why a sale still reaches Meta when the browser pixel is blocked. */
export function TrackingDemo() {
  const [isBlocked, setIsBlocked] = useState(true);

  return (
    <div className={`trk${isBlocked ? " off" : ""}`}>
      <button
        type="button"
        className="trk-sw"
        role="switch"
        aria-checked={isBlocked}
        onClick={() => setIsBlocked((value) => !value)}
      >
        <span>Visitor uses an ad blocker</span>
        <i aria-hidden="true" />
      </button>
      <div className="trk-lanes" key={String(isBlocked)}>
        <div className="trk-lane a">
          <p>Browser pixel</p>
          <span aria-hidden="true">
            <i />
          </span>
          <b>{isBlocked ? "Blocked" : "Arrived"}</b>
        </div>
        <div className="trk-lane b">
          <p>Your server</p>
          <span aria-hidden="true">
            <i />
          </span>
          <b>Arrived</b>
        </div>
      </div>
      <div className="trk-out" aria-live="polite">
        <p className="trk-big">1 sale, counted once</p>
        <p>
          {isBlocked
            ? "The browser event never left. The server event still told Meta about the sale."
            : "Both events carried the same event ID, so Meta kept one and dropped the copy."}
        </p>
      </div>
    </div>
  );
}
