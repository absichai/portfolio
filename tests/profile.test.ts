import { test } from "node:test";
import assert from "node:assert/strict";
import { profile, systemPrompt } from "../lib/profile.ts";

test("client names never reach the page data or the chat prompt", () => {
  const text = JSON.stringify(profile.clients) + systemPrompt;
  for (const name of ["Alstom", "KTM", "Santander", "LVMH", "Sodexo", "Cargolux", "Legrand", "Emirates", "Saudi"]) {
    assert.ok(!text.includes(name), name);
  }
});

test("every client card has its own result, region and size", () => {
  for (const c of profile.clients) {
    assert.ok(c.industry && c.location && c.size && c.outcome && c.work, c.industry);
  }
});
