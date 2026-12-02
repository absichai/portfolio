// Ordered by strength: the first unasked ones are offered next.
export const SUGGESTIONS = [
  "What does Djalil build with AI agents?",
  "Is he a fit for a Forward Deployed Engineer role?",
  "What kind of clients has he worked with?",
  "What enterprise AI work does he lead at Dataiku?",
  "What is his Kubernetes and platform experience?",
  "Which AI and data platforms has he delivered?",
  "Which clouds and certifications does he have?",
  "Tell me about Hugo, the AI coach",
  "How has he helped companies with cloud costs?",
];

/** Unasked questions first; once all are used, offer them again except the last one. */
export function nextSuggestions(asked: string[], count = 4): string[] {
  const fresh = SUGGESTIONS.filter((s) => !asked.includes(s));
  const repeats = SUGGESTIONS.filter((s) => asked.includes(s) && s !== asked.at(-1));
  return [...fresh, ...repeats].slice(0, count);
}

/** Splits model output on **bold** markers: odd entries are the bold ones. */
export function splitBold(text: string): string[] {
  // Some models put a narrow no-break space after a sentence, which reads as a missing space.
  return text.replace(/([.!?]) (?=\p{Lu})/gu, "$1 ").split(/\*\*([^*\n]+)\*\*/);
}
