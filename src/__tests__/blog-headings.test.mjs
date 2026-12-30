import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  slugifyHeading,
  extractTocFromBlocks,
} from "../lib/editorial/heading-utils.ts";
import {
  categoryToSlug,
  slugToCategoryDisplayName,
} from "../lib/editorial/category-utils.ts";

describe("blog headings and categories", () => {
  describe("Contents list and heading links", () => {
    it("should slugify headings cleanly and deterministically", () => {
      assert.equal(
        slugifyHeading("How to Grow Your Business Online in 2026!"),
        "how-to-grow-your-business-online-in-2026"
      );
      assert.equal(
        slugifyHeading("Section A: Core & Architecture (Deep-Dive)"),
        "section-a-core-architecture-deep-dive"
      );
    });

    it("should extract H2 and H3 items from Portable Text blocks with stable IDs and no collisions", () => {
      const mockBlocks = [
        {
          _type: "block",
          style: "h2",
          children: [{ _type: "span", text: "Introduction & Context" }],
        },
        {
          _type: "block",
          style: "normal",
          children: [{ _type: "span", text: "Some paragraph content." }],
        },
        {
          _type: "block",
          style: "h3",
          children: [{ _type: "span", text: "Sub-point 1" }],
        },
        {
          _type: "block",
          style: "h2",
          children: [{ _type: "span", text: "Introduction & Context" }],
        },
      ];

      const toc = extractTocFromBlocks(mockBlocks);
      assert.equal(toc.length, 3);
      assert.equal(toc[0].id, "introduction-context");
      assert.equal(toc[0].level, 2);
      assert.equal(toc[1].id, "sub-point-1");
      assert.equal(toc[1].level, 3);
      assert.equal(toc[2].id, "introduction-context-1");
    });
  });

  describe("Category addresses", () => {
    it("should slugify categories consistently", () => {
      assert.equal(categoryToSlug("AI & Digital Marketing"), "ai-and-digital-marketing");
      assert.equal(categoryToSlug("Web Development"), "web-development");
      assert.equal(categoryToSlug("SEO & Performance"), "seo-and-performance");
    });

    it("should map slug back to display name accurately", () => {
      const existing = ["AI & Digital Marketing", "Web Applications", "Meta CAPI"];
      assert.equal(
        slugToCategoryDisplayName("ai-and-digital-marketing", existing),
        "AI & Digital Marketing"
      );
      assert.equal(
        slugToCategoryDisplayName("web-applications", existing),
        "Web Applications"
      );
    });
  });
});
