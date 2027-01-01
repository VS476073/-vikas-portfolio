"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageSquare, RotateCcw, Send, Sparkles, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { profile, projects } from "../data/portfolio";
import Button from "./Button";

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
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-4 lg:bottom-6 lg:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Portfolio AI Assistant"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex h-[min(560px,calc(100svh-176px))] w-[min(calc(100vw-32px),400px)] flex-col overflow-hidden rounded-[24px] bg-dusk-light text-violet shadow-2xl ring-1 ring-line"
          >
            <header className="flex items-center justify-between gap-4 bg-violet p-4 text-dusk">
              <p className="flex items-center gap-2 font-display text-label font-bold">
                <Sparkles className="size-6 shrink-0" aria-hidden="true" />
                Ask about {profile.name.split(" ")[0]}
              </p>
              <Button iconOnly icon={RotateCcw} onPress={handleReset} disabled={loading || messages.length <= 1}>
                Reset conversation
              </Button>
            </header>

            <div ref={listRef} className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 text-label">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[88%] rounded-[16px] px-4 py-2 ${
                    m.role === "user" ? "self-end bg-violet text-dusk" : "self-start bg-dusk"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <div className="flex flex-col gap-2 [&_a]:font-semibold [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6">
                      <ReactMarkdown>{m.text}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.text}</p>
                  )}
                </div>
              ))}

              {messages.length === 1 && !loading && (
                <div className="flex flex-col items-start gap-2">
                  {QUICK_PROMPTS.map((q) => (
                    <Button key={q} onPress={() => void sendText(q)} className="btn-wrap">
                      {q}
                    </Button>
                  ))}
                </div>
              )}

              {loading && (
                <p role="status" className="flex items-center gap-2 self-start rounded-[16px] bg-dusk px-4 py-2 text-muted">
                  <span className="star-a size-2 rounded-full bg-violet" aria-hidden="true" />
                  Thinking
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line p-4">
              <input
                ref={inputRef}
                type="text"
                aria-label="Your question"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question"
                maxLength={1000}
                className="min-w-0 flex-1 rounded-[16px] border-2 border-line bg-dusk-light px-4 py-2 text-label placeholder:text-muted focus:border-violet focus:outline-none"
              />
              <Button type="submit" variant="solid" iconOnly icon={Send} disabled={loading || !input.trim()}>
                Send message
              </Button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="btn btn-solid ring-2 ring-dusk max-sm:w-12 max-sm:px-0"
      >
        <span className="max-sm:sr-only">{open ? "Close" : "Ask AI"}</span>
        {open ? <X className="size-6" aria-hidden="true" /> : <MessageSquare className="size-6" aria-hidden="true" />}
      </button>
    </div>
  );
}
