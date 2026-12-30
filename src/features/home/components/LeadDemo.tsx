"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Dots } from "@/components/sections/Dots";

const SOURCES = [
  {
    name: "Google search",
    kind: "Search result",
    line: "dentist near me",
    title: "Book a dental check-up",
    detail: "yourclinic.in",
    ask: "Check-up on Saturday morning",
  },
  {
    name: "Instagram ad",
    kind: "Sponsored post",
    line: "Weekend check-ups are open",
    title: "Pick a slot this week",
    detail: "yourclinic",
    ask: "Family check-up for four",
  },
  {
    name: "Facebook ad",
    kind: "Sponsored post",
    line: "Clear aligners, explained",
    title: "Get a treatment plan",
    detail: "Your Clinic",
    ask: "Question about aligners",
  },
] as const;

const TRAVEL_MS = 1900;

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Hero example: pick where a lead comes from and follow it from the ad, through
 * the website, to the owner's phone. All names and numbers are sample data.
 */
export function LeadDemo() {
  const [source, setSource] = useState(0);
  const [arrived, setArrived] = useState(0);
  const [counts, setCounts] = useState([1, 0, 0]);
  const [run, setRun] = useState(0);
  const timer = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  }, []);

  useEffect(() => stop, [stop]);

  const send = (index: number) => {
    stop();
    setSource(index);
    const land = () => {
      setArrived(index);
      setCounts((current) => current.map((count, i) => (i === index ? count + 1 : count)));
      timer.current = null;
    };
    if (prefersReduced()) {
      land();
      return;
    }
    setRun((value) => value + 1);
    timer.current = window.setTimeout(land, TRAVEL_MS);
  };

  const from = SOURCES[source];
  const lead = SOURCES[arrived];
  const max = Math.max(...counts, 4);

  return (
    <div className="lead-demo" role="group" aria-label="Example: follow one lead from the ad to your phone">
      <Dots tone="ink" />
      <div className="ld-pick">
        <p id="ld-label">Send a lead from</p>
        <div className="ld-tabs" role="group" aria-labelledby="ld-label">
          {SOURCES.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={source === index} onClick={() => send(index)}>
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="ld-track">
        {/* Remounting on each run restarts the travelling dot. */}
        <span className={`ld-line${run > 0 ? " go" : ""}`} key={run} aria-hidden="true">
          <i />
        </span>

        <div className="ld-stop ld-ad">
          <p className="ld-cap">They see your ad</p>
          <div className="ld-card" key={from.name}>
            <small>{from.kind}</small>
            <p className="ld-q">{from.line}</p>
            <p className="ld-t">{from.title}</p>
            <small>{from.detail}</small>
          </div>
        </div>

        <div className="ld-stop ld-site">
          <p className="ld-cap">Your website answers</p>
          <div className="ld-card">
            <span className="ld-bar" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p className="ld-t">{from.title}</p>
            <span className="ld-ln" aria-hidden="true" />
            <span className="ld-ln s" aria-hidden="true" />
            <span className="ld-cta">Send enquiry</span>
          </div>
        </div>

        <div className="ld-stop ld-phone">
          <p className="ld-cap">You know what worked</p>
          <div className="ld-card" aria-live="polite">
            <div className="ld-msg" key={`${arrived}-${counts[arrived]}`}>
              <small>New enquiry</small>
              <p className="ld-t">{lead.ask}</p>
              <p className="ld-src">Came from {lead.name}</p>
            </div>
            <dl className="ld-rep">
              {SOURCES.map((item, index) => (
                <div key={item.name}>
                  <dt>{item.name}</dt>
                  <dd>
                    <span className="ld-meter" aria-hidden="true">
                      <i style={{ transform: `scaleX(${counts[index] / max})` }} />
                    </span>
                    {counts[index]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <p className="ld-note">Example with sample data. Pick another source to send one more lead.</p>
    </div>
  );
}
