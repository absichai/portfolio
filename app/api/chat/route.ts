import { createUIMessageStreamResponse } from "ai";
import { MAX_BODY_CHARS, createRateLimiter, sanitizeMessages, streamWithFallback } from "@/lib/chat";
import { getCandidates } from "@/lib/providers";
import { systemPrompt } from "@/lib/profile";

export const maxDuration = 30;

const allow = createRateLimiter(8, 60_000);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(ip)) return new Response("Too many requests", { status: 429 });

  const raw = await req.text();
  if (raw.length > MAX_BODY_CHARS) return new Response("Request too large", { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const messages = sanitizeMessages(body);
  if (!messages) return new Response("Bad request", { status: 400 });

  const candidates = getCandidates();
  if (!candidates.length) {
    console.error("[chat] no provider key set: add GROQ_API_KEY or OPENROUTER_API_KEY");
    return new Response("Chat is not configured", { status: 503 });
  }

  return createUIMessageStreamResponse({ stream: streamWithFallback(candidates, systemPrompt, messages) });
}
