"use client";

import { useState } from "react";
import { buildWhatsAppLink } from "../logic/text";
import { CopyButton } from "./calc-ui";

export function WhatsAppLinkGenerator() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("Hi, I'd like to know the price for ");
  const link = buildWhatsAppLink(number, message);
  const isInvalid = number.trim() !== "" && !link;

  return (
    <div className="calc">
      <div className="calc-in">
        <div className="field">
          <label htmlFor="wa-number">WhatsApp number</label>
          <input
            id="wa-number"
            type="tel"
            inputMode="tel"
            autoComplete="off"
            placeholder="98765 43210"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            aria-invalid={isInvalid}
            aria-describedby="wa-number-hint"
          />
          <p className={isInvalid ? "err" : "hint"} id="wa-number-hint">
            {isInvalid ? "Check the number. Include the country code if it isn't an Indian mobile." : "We add +91 to a 10-digit Indian mobile. For other countries, start with + and the country code."}
          </p>
        </div>
        <div className="field">
          <label htmlFor="wa-message">First message (optional)</label>
          <textarea id="wa-message" rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
        </div>
      </div>
      <div className="calc-out ink">
        <div>
          <p>Your link</p>
          <p className="out-link">{link ?? "Enter your number to create the link."}</p>
        </div>
        <div className="row g1">
          <CopyButton text={link ?? ""} label="Copy link" disabled={!link} />
          {link && (
            <a className="btn" href={link} target="_blank" rel="noopener noreferrer">
              Test it
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
