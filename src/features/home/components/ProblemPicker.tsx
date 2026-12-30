"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { rememberNeed, type Need } from "@/features/contact/need";

interface Problem {
  id: string;
  title: string;
  text: string;
  check: string;
  fix: string;
  service: { label: string; href: string };
  need: Need;
  picture: ReactNode;
}

const PROBLEMS: Problem[] = [
  {
    id: "found",
    title: "No one finds you",
    text: "People search for what you sell. Your name doesn't show up.",
    check: "Is your site in Google at all, and does each service have a page of its own?",
    fix: "Build the missing pages, and run Google Ads while they climb.",
    service: { label: "How we do SEO", href: "/services/seo-visibility" },
    need: "SEO",
    picture: (
      <div className="pp-serp">
        <p>physiotherapist near me</p>
        <span>Another clinic</span>
        <span>Another clinic</span>
        <span>Another clinic</span>
        <b>You, on page 3</b>
      </div>
    ),
  },
  {
    id: "leave",
    title: "Visitors leave",
    text: "The site is slow or unclear, so they close the tab.",
    check: "On an ordinary phone, how long until someone can read what you do?",
    fix: "Make the first screen fast and clear, with one thing to tap.",
    service: { label: "How we build websites", href: "/services/web-development" },
    need: "Website development",
    picture: (
      <div className="pp-time">
        <p style={{ "--w": "46%" } as CSSProperties}>
          <i />
          <span>Visitor leaves at 4 seconds</span>
        </p>
        <p className="late" style={{ "--w": "92%" } as CSSProperties}>
          <i />
          <span>Page appears at 8 seconds</span>
        </p>
      </div>
    ),
  },
  {
    id: "ads",
    title: "Ads burn money",
    text: "You pay for clicks. The phone stays quiet.",
    check: "What did people type before they clicked, and where did the click land?",
    fix: "Cut the wrong searches, and send each ad to a page that matches it.",
    service: { label: "How we run Google Ads", href: "/services/google-ads" },
    need: "Google Ads",
    picture: (
      <div className="pp-dots">
        <div>
          {Array.from({ length: 40 }, (_, index) => (
            <i key={index} className={index === 27 ? "hit" : undefined} />
          ))}
        </div>
        <p>40 paid clicks, 1 enquiry</p>
      </div>
    ),
  },
  {
    id: "numbers",
    title: "Numbers don't add up",
    text: "You can't tell which ad or search brought a sale.",
    check: "If we send one test enquiry, which reports count it, and how many times?",
    fix: "Repair the tags so that one sale is counted once, with its source.",
    service: { label: "How we set up tracking", href: "/services/conversion-tracking" },
    need: "Conversion tracking and analytics",
    picture: (
      <dl className="pp-count">
        <div>
          <dt>Meta says</dt>
          <dd>14</dd>
        </div>
        <div>
          <dt>Google says</dt>
          <dd>11</dd>
        </div>
        <div className="real">
          <dt>Real orders</dt>
          <dd>9</dd>
        </div>
      </dl>
    ),
  },
];

/** Pick the problem you have, see what we would check first. Side by side on desktop, an accordion on phones. */
export function ProblemPicker() {
  const [activeId, setActiveId] = useState(PROBLEMS[0].id);

  return (
    <div className="pp">
      {PROBLEMS.map((problem) => {
        const isActive = problem.id === activeId;
        return (
          <div className="pp-item" key={problem.id}>
            <h3 className={isActive ? "on" : undefined}>
              <button
                type="button"
                aria-expanded={isActive}
                aria-controls={`pp-${problem.id}`}
                onClick={() => setActiveId(problem.id)}
              >
                <span>{problem.title}</span>
              </button>
            </h3>
            <div className="pp-panel" id={`pp-${problem.id}`} hidden={!isActive}>
              <p className="pp-text">{problem.text}</p>
              <figure>
                {problem.picture}
                <figcaption>Example, not a client result</figcaption>
              </figure>
              <div className="pp-steps">
                <div>
                  <h4>We check first</h4>
                  <p>{problem.check}</p>
                </div>
                <div>
                  <h4>Then we fix</h4>
                  <p>{problem.fix}</p>
                </div>
              </div>
              <div className="row g2">
                <Link className="btn p" href="/contact" onClick={() => rememberNeed(problem.need)}>
                  Ask us to check yours
                </Link>
                <Link className="btn" href={problem.service.href}>
                  {problem.service.label}
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
