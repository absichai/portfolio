import { test } from "node:test";
import assert from "node:assert/strict";
import { SUGGESTIONS, nextSuggestions, splitBold } from "../lib/chat-ui.ts";

test("offers the strongest unasked questions", () => {
  assert.deepEqual(nextSuggestions([]), SUGGESTIONS.slice(0, 4));
  assert.deepEqual(nextSuggestions([SUGGESTIONS[0]]), SUGGESTIONS.slice(1, 5));
});

test("keeps offering questions after all were asked, never the last one", () => {
  const next = nextSuggestions(SUGGESTIONS);
  assert.equal(next.length, 4);
  assert.ok(!next.includes(SUGGESTIONS.at(-1)!));
});

test("separates bold markers and fixes narrow spaces between sentences", () => {
  assert.deepEqual(splitBold("He built **Hugo**, a coach. He ships."), ["He built ", "Hugo", ", a coach. He ships."]);
  assert.deepEqual(splitBold("2 ** 3"), ["2 ** 3"]);
});
