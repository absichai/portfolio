import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import type { Candidate } from "./chat";

/** Free-tier providers, in order of preference. A provider is used only if its key is set. */
export function getCandidates(env: NodeJS.ProcessEnv = process.env): Candidate[] {
  const providers = [
    {
      name: "groq",
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: env.GROQ_API_KEY,
      model: env.GROQ_MODEL || "openai/gpt-oss-120b",
    },
    {
      // Groq counts limits per model, so a second model on the same key absorbs bursts.
      name: "groq",
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: env.GROQ_API_KEY,
      model: env.GROQ_FALLBACK_MODEL || "openai/gpt-oss-20b",
    },
    {
      name: "openrouter",
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: env.OPENROUTER_API_KEY,
      model: env.OPENROUTER_MODEL || "google/gemma-4-31b-it:free",
    },
  ];

  return providers.flatMap(({ name, baseURL, apiKey, model }) =>
    apiKey ? [{ name: `${name} ${model}`, model: createOpenAICompatible({ name, baseURL, apiKey })(model) }] : [],
  );
}
