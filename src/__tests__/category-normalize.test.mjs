import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  categoryToSlug,
  normalizeCategories,
  canonicalCategoryName,
} from "../lib/editorial/category-utils.ts";

const FIXED = ["Meta Ads and Conversions API Tracking", "Google Ads", "Mobile & Web Apps"];

describe("normalizeCategories", () => {
  it("merges case variants into the fixed spelling", () => {
    const out = normalizeCategories(
      ["Meta ads and Conversions API tracking", "Meta Ads and Conversions API Tracking", "Google Ads"],
      FIXED
    );
    assert.deepEqual(out, ["Meta Ads and Conversions API Tracking", "Google Ads"]);
  });

  it("keeps unknown categories and drops empty values", () => {
    const out = normalizeCategories(["  Legacy Topic ", "", null, 42, "legacy topic"], FIXED);
    assert.deepEqual(out, ["Legacy Topic"]);
  });

  it("variants share one URL slug", () => {
    assert.equal(
      categoryToSlug("Meta ads and Conversions API tracking"),
      categoryToSlug("Meta Ads and Conversions API Tracking")
    );
    assert.equal(categoryToSlug("Mobile & Web Apps"), "mobile-and-web-apps");
  });
});

describe("canonicalCategoryName", () => {
  it("returns the fixed spelling for a variant", () => {
    assert.equal(canonicalCategoryName("google ads", FIXED), "Google Ads");
  });

  it("passes through unknown and empty values", () => {
    assert.equal(canonicalCategoryName("Something Else ", FIXED), "Something Else");
    assert.equal(canonicalCategoryName(undefined, FIXED), undefined);
  });
});
