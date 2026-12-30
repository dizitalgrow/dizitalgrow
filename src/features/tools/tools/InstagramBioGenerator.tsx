"use client";

import { useState } from "react";
import { instagramBio } from "../logic/writing";
import { Choice, TextField } from "../ui/fields";
import { TextOutput } from "../ui/output";

const STYLES = [["emoji", "With emojis"], ["plain", "Plain"], ["capitals", "Capital first line"]] as const;

export function InstagramBioGenerator() {
  const [title, setTitle] = useState("Home baker in Pune");
  const [offer, setOffer] = useState("Eggless cakes, made to order");
  const [proof, setProof] = useState("Order 2 days ahead");
  const [action, setAction] = useState("Message to book your cake");
  const [style, setStyle] = useState<(typeof STYLES)[number][0]>("emoji");

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Who you are and where" value={title} onChange={setTitle} placeholder="Home baker in Pune" />
        <TextField label="What you sell or do" value={offer} onChange={setOffer} placeholder="Eggless cakes, made to order" />
        <TextField label="A useful fact or proof" value={proof} onChange={setProof} placeholder="Delivery across the city" />
        <TextField label="What to do next" value={action} onChange={setAction} placeholder="Message to order" />
        <Choice label="Style" value={style} options={STYLES} onChange={setStyle} />
      </div>
      <TextOutput
        label="Your bio"
        text={instagramBio({ title, offer, proof, action }, style)}
        copyLabel="Copy bio"
        empty="Your bio shows here."
        limit={150}
        note="Put your website in the Links part of your profile. Links typed in the bio can't be tapped."
      />
    </div>
  );
}
