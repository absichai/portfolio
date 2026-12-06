import { createUIMessageStream, streamText, type LanguageModel, type ModelMessage, type TextStreamPart, type ToolSet } from "ai";

export const MAX_BODY_CHARS = 100_000;
const MAX_MESSAGES = 8;
const MAX_USER_CHARS = 800;
const MAX_ASSISTANT_CHARS = 2_000;
// Free tiers are limited in tokens per minute, so the history budget stays small.
const MAX_HISTORY_CHARS = 6_000;

type ChatMessage = { role: "user" | "assistant"; content: string };

/**
 * The browser is untrusted: keep only user/assistant text and drop the oldest turns
 * when over budget. Returns null when there is no usable question.
 */
export function sanitizeMessages(body: unknown): ChatMessage[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw)) return null;

  const clean: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_MESSAGES)) {
    const role = m?.role;
    if ((role !== "user" && role !== "assistant") || !Array.isArray(m.parts)) return null;
    const text = m.parts
      .map((p: { type?: unknown; text?: unknown } | null) =>
        p?.type === "text" && typeof p.text === "string" ? p.text : "",
      )
      .join("")
      .trim()
      .slice(0, role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS);
    if (text) clean.push({ role, content: text });
  }

  if (clean.at(-1)?.role !== "user") return null;
  while (clean.reduce((n, m) => n + m.content.length, 0) > MAX_HISTORY_CHARS) clean.shift();
  return clean;
}

/**
 * Best-effort limiter. State lives in one server instance, so it slows a single abuser
 * down but is not a global quota.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string, now = Date.now()): boolean => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    const allowed = recent.length < limit;
    if (allowed) recent.push(now);
    if (hits.size > 5_000) hits.clear();
    hits.set(key, recent);
    return allowed;
  };
}

const EM_DASH = "\u2014";

/**
 * Replaces em dashes with commas in streamed text. The model ignores the prompt rule, and a
 * dash can arrive in a different chunk from its surrounding spaces, so trailing spaces are
 * held back until the next chunk shows what follows.
 */
export function createEmDashFilter() {
  let held = "";
  let afterDash = false;
  return {
    push(text: string): string {
      let t = held + text;
      held = "";
      if (afterDash && t) {
        // Exactly one space after the comma, whatever the next chunk starts with.
        t = t.replace(/^\s*/, " ");
        afterDash = false;
      }
      if (new RegExp(`${EM_DASH}\\s*$`).test(t)) afterDash = true;
      t = t.replace(new RegExp(`,?\\s*${EM_DASH}\\s*`, "g"), ", ");
      const trailing = t.match(/\s+$/)?.[0] ?? "";
      held = trailing;
      return t.slice(0, t.length - trailing.length);
    },
    flush(): string {
      const rest = held;
      held = "";
      return rest;
    },
  };
}

function removeEmDashes<TOOLS extends ToolSet>() {
  return () => {
    const filters = new Map<string, ReturnType<typeof createEmDashFilter>>();
    const filterFor = (id: string) => filters.get(id) ?? filters.set(id, createEmDashFilter()).get(id)!;
    return new TransformStream<TextStreamPart<TOOLS>, TextStreamPart<TOOLS>>({
      transform(part, controller) {
        if (part.type === "text-delta") {
          const text = filterFor(part.id).push(part.text);
          if (text) controller.enqueue({ ...part, text });
        } else if (part.type === "text-end") {
          const rest = filterFor(part.id).flush();
          if (rest) controller.enqueue({ type: "text-delta", id: part.id, text: rest });
          controller.enqueue(part);
        } else {
          controller.enqueue(part);
        }
      },
    });
  };
}

export type Candidate = { name: string; model: LanguageModel };

/** Tries each model in order until one produces text. */
export function streamWithFallback(candidates: Candidate[], system: string, messages: ModelMessage[]) {
  return createUIMessageStream({
    execute: async ({ writer }) => {
      for (const { name, model } of candidates) {
        const report = (error: unknown) => console.error(`[chat] ${name} failed:`, error);
        const result = streamText({
          model,
          system,
          messages,
          // Reasoning models spend part of this budget before answering.
          maxOutputTokens: 900,
          temperature: 0.2,
          maxRetries: 0,
          abortSignal: AbortSignal.timeout(13_000),
          providerOptions: { groq: { reasoningEffort: "low" } },
          experimental_transform: removeEmDashes(),
          onError: ({ error }) => report(error),
        });

        const pending = [];
        let answered = false;
        for await (const chunk of result.toUIMessageStream({ sendReasoning: false })) {
          if (answered) {
            writer.write(chunk);
            continue;
          }
          if (chunk.type === "error" || chunk.type === "abort") break;
          pending.push(chunk);
          if (chunk.type === "text-delta" && chunk.delta) {
            answered = true;
            pending.forEach((c) => writer.write(c));
          }
        }
        if (answered) return;
        report("no text returned");
      }
      throw new Error("all chat providers failed");
    },
    onError: (error) => {
      console.error("[chat]", error);
      return "The assistant is unavailable right now.";
    },
  });
}
