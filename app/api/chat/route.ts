import { streamText, convertToModelMessages, type UIMessage } from "ai";
import { systemPrompt } from "@/lib/profile";

export const maxDuration = 30;

export async function POST(req: Request) {
  let body: { messages?: UIMessage[] };
  try {
    body = await req.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const messages = (body.messages ?? []).slice(-10);
  // basic abuse guard: cap total user text
  const size = JSON.stringify(messages).length;
  if (!messages.length || size > 12000) {
    return new Response("Message too long", { status: 413 });
  }
  const result = streamText({
    model: process.env.AI_MODEL ?? "anthropic/claude-haiku-5.5",
    system: systemPrompt,
    messages: convertToModelMessages(messages),
    maxOutputTokens: 500,
    temperature: 0.4,
  });
  return result.toUIMessageStreamResponse();
}
