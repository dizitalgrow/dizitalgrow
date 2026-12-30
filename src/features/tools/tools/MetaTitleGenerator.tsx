"use client";

import { useState } from "react";
import { TITLE_LIMIT, titleWidth } from "../logic/serp";
import { fillAll } from "../logic/writing";
import { Choice, TextField } from "../ui/fields";
import { TextOptions } from "../ui/output";

const PAGE_TYPES = [["service", "Service"], ["local", "Local business"], ["shop", "Online shop"], ["guide", "Guide"]] as const;
type PageType = (typeof PAGE_TYPES)[number][0];

const TITLES: Record<PageType, string[]> = {
  service: ["{keyword} | {brand}", "{keyword} in {place} | {brand}", "{keyword}: Prices and Process | {brand}", "{keyword} for Small Businesses | {brand}"],
  local: ["{keyword} in {place} | {brand}", "{keyword}, {place}: Prices and Timings | {brand}", "{keyword} Near You in {place} | {brand}"],
  shop: ["Buy {keyword} Online | {brand}", "{keyword} Online in {place} | {brand}", "{keyword}: Prices, Sizes and Delivery | {brand}"],
  guide: ["How to Choose {keyword} | {brand}", "{keyword}: A Simple Guide | {brand}", "{keyword} Explained in Plain Words | {brand}"],
};

export function MetaTitleGenerator() {
  const [keyword, setKeyword] = useState("Website Development");
  const [brand, setBrand] = useState("DizitalGrow");
  const [place, setPlace] = useState("India");
  const [pageType, setPageType] = useState<PageType>("service");
  const options = fillAll(TITLES[pageType], { keyword, brand, place }).map((text) => {
    const width = titleWidth(text);
    const isOver = width > TITLE_LIMIT;
    return { text, isOver, note: `${width} of ${TITLE_LIMIT} pixels, ${isOver ? "may be cut off" : "fits"}` };
  });

  return (
    <div className="calc">
      <div className="calc-in">
        <TextField label="Main keyword" value={keyword} onChange={setKeyword} placeholder="Birthday cakes" />
        <TextField label="Brand name" value={brand} onChange={setBrand} placeholder="Your brand" />
        <TextField label="City or country (optional)" value={place} onChange={setPlace} placeholder="Pune" />
        <Choice label="Type of page" value={pageType} options={PAGE_TYPES} onChange={setPageType} />
      </div>
      <TextOptions label="Title ideas" empty="Add a keyword and a brand name to see titles." options={options} />
    </div>
  );
}
