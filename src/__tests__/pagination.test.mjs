import test from "node:test";
import assert from "node:assert/strict";
import { pageItems, parsePage } from "../lib/pagination.ts";

test("pageItems lists every page when there are few", () => {
  assert.deepEqual(pageItems(1, 1), [1]);
  assert.deepEqual(pageItems(1, 3), [1, 2, 3]);
  assert.deepEqual(pageItems(3, 5), [1, 2, 3, 4, 5]);
});

test("pageItems shortens long lists around the current page", () => {
  assert.deepEqual(pageItems(1, 10), [1, 2, "gap", 10]);
  assert.deepEqual(pageItems(4, 10), [1, 2, 3, 4, 5, "gap", 10]);
  assert.deepEqual(pageItems(6, 10), [1, "gap", 5, 6, 7, "gap", 10]);
  assert.deepEqual(pageItems(10, 10), [1, "gap", 9, 10]);
});

test("parsePage falls back to page 1 for anything invalid", () => {
  assert.equal(parsePage("2"), 2);
  for (const bad of [undefined, "", "0", "-3", "1.5", "abc"]) assert.equal(parsePage(bad), 1);
});
