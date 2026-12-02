import { test } from "node:test";
import assert from "node:assert/strict";
import { getCandidates } from "../lib/providers.ts";

const names = (env: Record<string, string>) => getCandidates(env as unknown as NodeJS.ProcessEnv).map((c) => c.name);

test("tries a second Groq model before OpenRouter", () => {
  assert.deepEqual(names({ GROQ_API_KEY: "k", OPENROUTER_API_KEY: "k" }), [
    "groq openai/gpt-oss-120b",
    "groq openai/gpt-oss-20b",
    "openrouter google/gemma-4-31b-it:free",
  ]);
});

test("skips providers without a key", () => {
  assert.deepEqual(names({}), []);
});
