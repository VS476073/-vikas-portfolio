"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageSquare, RotateCcw, Send, Sparkles, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { profile, projects } from "../data/portfolio";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: `Hi! I'm ${profile.name}'s AI assistant. Ask me about his experience, projects, tech stack, or availability.`,
};

const QUICK_PROMPTS = [
  `What is ${profile.name.split(" ")[0]}'s tech stack?`,
  `Tell me about ${projects[0]?.title ?? "his latest project"}`,
  "Is he available for new opportunities?",
  "How can I contact him?",
];

export default function PortfolioChatbot() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function sendText(raw: string) {
    const text = raw.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", text };
    const nextHistory = [...messages, userMsg];

    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map(({ role, text: content }) => ({ role, text: content })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      const replyText = res.ok
        ? data.reply || "Sorry, I couldn't generate a response."
        : data.error || "Something went wrong. Please try again.";

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", text: replyText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: "Network error — please try again or use the Contact section below.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendText(input);
  }

  function handleReset() {
    if (loading) return;
    setMessages([INITIAL_MESSAGE]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Portfolio AI Assistant"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="mb-3 flex h-[470px] w-[min(calc(100vw-2.5rem),370px)] flex-col overflow-hidden rounded-3xl border border-line bg-bg text-ink shadow-2xl"
          >
            <header className="flex items-center justify-between bg-brand px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-xl bg-white/15">
                  <Sparkles className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold leading-tight">
                    Ask about {profile.name.split(" ")[0]}
                  </p>
                  <p className="text-xs text-white/80">AI Portfolio Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading || messages.length <= 1}
                  aria-label="Reset conversation"
                  title="New conversation"
                  className="rounded-lg p-1.5 text-white/85 transition hover:bg-white/15 disabled:opacity-40"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-lg p-1.5 text-white/85 transition hover:bg-white/15"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-brand text-white"
                      : "mr-auto border border-line bg-soft text-ink"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <div className="space-y-2 [&_a]:font-semibold [&_a]:text-brand-ink [&_a]:underline [&_ul]:list-disc [&_ul]:pl-4">
                      <ReactMarkdown>{m.text}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.text}</p>
                  )}
                </div>
              ))}

              {loading && (
                <div className="mr-auto inline-flex items-center gap-2 rounded-2xl border border-line bg-soft px-3.5 py-2.5 text-xs text-muted">
                  <span className="size-2 animate-pulse rounded-full bg-brand" />
                  Thinking...
                </div>
              )}
            </div>

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 px-4 pb-3">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendText(q)}
                    className="rounded-full border border-line bg-soft px-2.5 py-1 text-xs text-ink transition hover:border-brand-ink hover:text-brand-ink"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line p-3">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects..."
                maxLength={1000}
                className="flex-1 rounded-xl border border-line bg-soft px-3.5 py-2 text-sm text-ink placeholder:text-muted/70 outline-none! transition focus:border-brand-ink focus-visible:outline-none!"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand text-white transition hover:opacity-90 disabled:opacity-45"
              >
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
      >
        {open ? (
          <>
            <X className="size-4" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="size-4" aria-hidden="true" />
            <span>Ask AI</span>
          </>
        )}
      </button>
    </div>
  );
}
