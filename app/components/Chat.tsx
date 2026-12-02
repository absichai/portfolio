"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { nextSuggestions, splitBold } from "@/lib/chat-ui";

export default function Chat({ compact = false }: { compact?: boolean }) {
  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";
  const asked = messages
    .filter((m) => m.role === "user")
    .map((m) => m.parts.map((p) => (p.type === "text" ? p.text : "")).join(""));

  useEffect(() => {
    const el = bodyRef.current;
    if (el && messages.length) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    sendMessage({ text: t.slice(0, 800) });
    setInput("");
  };

  const chips = (
    <div className="chips">
      {nextSuggestions(asked).map((s) => (
        <button key={s} type="button" className="chip" onClick={() => send(s)}>
          {s}
        </button>
      ))}
    </div>
  );

  return (
    <div className={`terminal ${compact ? "terminal--compact" : ""}`}>
      <div className="terminal__bar">
        <span className="dot dot--r" />
        <span className="dot dot--y" />
        <span className="dot dot--g" />
        <span className="terminal__title">djalil-ai ~ ask me anything</span>
        <span className={`terminal__status ${busy ? "is-busy" : ""}`}>{busy ? "thinking" : "online"}</span>
      </div>

      <div className="terminal__body" ref={bodyRef}>
        {messages.length === 0 && (
          <div className="terminal__intro">
            <p className="mono muted">&gt; boot djalil-ai --profile=public</p>
            <p>
              Hi, I&apos;m Djalil&apos;s AI. Ask me about his experience, the agents he builds, or whether he fits
              your role.
            </p>
            {chips}
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`msg msg--${m.role}`}>
            <span className="msg__who mono">{m.role === "user" ? "you" : "djalil-ai"}</span>
            <div className="msg__text">
              {m.parts.map((p, i) =>
                p.type === "text" ? (
                  <span key={i}>
                    {splitBold(p.text).map((part, j) => (j % 2 ? <strong key={j}>{part}</strong> : part))}
                  </span>
                ) : null,
              )}
            </div>
          </div>
        ))}
        {status === "submitted" && (
          <div className="msg msg--assistant">
            <span className="msg__who mono">djalil-ai</span>
            <div className="msg__text typing">
              <i />
              <i />
              <i />
            </div>
          </div>
        )}
        {error && <p className="msg__error mono">Connection hiccup. Try again in a moment.</p>}
        {messages.length > 0 && !busy && chips}
      </div>

      <form
        className="terminal__input"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <span className="mono prompt">&gt;</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about Djalil..."
          maxLength={800}
          aria-label="Ask Djalil's AI a question"
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
