"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type SchoolOption = { name: string; color: string; courses: string[] };

type Message = { role: "user" | "assistant"; content: string };

const STARTERS: Record<string, string[]> = {
  "School of Herbal Medicine": [
    "Explain the doctrine of signatures and why it mattered historically.",
    "What does it mean for an herb to be warming or cooling?",
    "Why is 'natural does not mean safe' so central to herbalism?",
  ],
  "School of Traditional Chinese Medicine": [
    "Teach me what Qi actually means in clinical terms.",
    "How do the Five Elements describe relationships between organs?",
    "What is pattern differentiation and why does it matter?",
  ],
  "School of Homeopathic Studies": [
    "Walk me through Hahnemann's law of similars.",
    "What is the vital force in the Organon?",
    "Explain the potency controversy honestly.",
  ],
  "School of Functional Wellness": [
    "Why is blood-sugar regulation the foundation of energy and mood?",
    "Teach me the gut-brain axis at depth.",
    "What does circadian biology say about meal timing?",
  ],
  "School of Practice Building": [
    "What makes the therapeutic relationship heal?",
    "Teach me the core skills of reflective listening.",
    "Where exactly does scope of practice end?",
  ],
  "School of Wellness Entrepreneurship": [
    "Why is the niche the strategy?",
    "Explain why the customer, not the brand, is the hero.",
    "How do I price from value rather than fear?",
  ],
};

const GENERIC_STARTERS = [
  "What should every natural wellness practitioner understand about safety?",
  "Teach me one foundational concept I can apply this week.",
  "How do traditional and modern approaches to wellness fit together?",
];

export default function AITutor({
  schools,
  initialQuestion = "",
}: {
  schools: SchoolOption[];
  initialQuestion?: string;
}) {
  const [schoolContext, setSchoolContext] = useState("");
  const [courseContext, setCourseContext] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(initialQuestion);
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeSchool = schools.find((s) => s.name === schoolContext);
  // The Scholar keeps one quiet gold voice regardless of school.
  const accent = "#D9B565";
  const starters = (schoolContext && STARTERS[schoolContext]) || GENERIC_STARTERS;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || streaming) return;

    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    setMessages((m) => [...m, { role: "user", content: question }, { role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          schoolContext,
          courseContext,
          conversationHistory: history,
        }),
      });

      if (!res.ok || !res.body) throw new Error("The Scholar is unavailable right now.");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch (err) {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          role: "assistant",
          content: err instanceof Error ? err.message : "Something went wrong. Please try again.",
        };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-7rem)]">
      {/* Header */}
      <div className="flex-shrink-0">
        <div className="flex items-center gap-3 mb-1">
          <span className="anw-breath h-3 w-3 flex-shrink-0 rounded-full bg-gold shadow-lamp" aria-hidden="true" />
          <div>
            <p className="m-0 font-mono text-[11px] uppercase tracking-[0.24em] text-gold">Study companion</p>
            <h1 className="m-0 font-display text-[clamp(30px,3.4vw,40px)] font-normal leading-tight text-parchment">Scholar</h1>
            <p className="m-0 text-[14px] text-parchment/75">
              A patient study companion that draws on the full ANW curriculum. It explains; it does not certify.
            </p>
          </div>
        </div>

        <div className="mt-4 border border-gold/20 bg-parchment/[0.05] px-4 py-3">
          <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-gold">
            Evidence-aware tutoring
          </p>
          <p className="text-[11.5px] text-parchment/75 mt-1 leading-relaxed">
            The Scholar distinguishes established science, evidence-informed practice, emerging
            research, traditional or historical frameworks, and theoretical claims. It supports
            learning—it does not diagnose, prescribe, or replace faculty or licensed care.
          </p>
        </div>

        {/* Context selectors */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <select
            aria-label="School context"
            value={schoolContext}
            onChange={(e) => {
              setSchoolContext(e.target.value);
              setCourseContext("");
            }}
            className="flex-1 border border-gold/20 px-3 py-2.5 text-[13px] text-parchment bg-night-raised focus:outline-none focus:ring-2 focus:ring-gold min-h-[44px]"
          >
            <option value="">All schools</option>
            {schools.map((s) => (
              <option key={s.name} value={s.name}>{s.name}</option>
            ))}
          </select>
          <select
            aria-label="Course context"
            value={courseContext}
            onChange={(e) => setCourseContext(e.target.value)}
            disabled={!activeSchool}
            className="flex-1 border border-gold/20 px-3 py-2.5 text-[13px] text-parchment bg-night-raised focus:outline-none focus:ring-2 focus:ring-gold min-h-[44px] disabled:opacity-50"
          >
            <option value="">{activeSchool ? "All courses" : "Select a school first"}</option>
            {activeSchool?.courses.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="text-[13px] font-medium text-parchment/75 border border-gold/20 px-4 py-2.5 min-h-[44px] hover:bg-parchment/[0.05]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Conversation */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto py-5 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <p className="mb-6 font-display text-[22px] italic" style={{ color: accent }}>
              Ask anything. The Scholar will teach, not merely summarize.
            </p>
            <div className="space-y-2 w-full max-w-md">
              {starters.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="w-full text-left text-[13px] text-parchment bg-night-raised border border-gold/20 px-4 py-3 min-h-[44px] hover:border-gold/60 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "user" ? (
                <div
                  className="max-w-[85%] px-4 py-3 text-[13.5px] whitespace-pre-wrap"
                  style={{ lineHeight: 1.8, backgroundColor: "rgba(217,181,101,0.14)", color: "#F7F2E4", border: "1px solid rgba(217,181,101,0.35)" }}
                >
                  {m.content}
                </div>
              ) : (
                <div
                  className="max-w-[85%] px-4 py-3 text-[13.5px]"
                  style={{ lineHeight: 1.8, backgroundColor: "#0F1B14", color: "#F7F2E4", border: "1px solid rgba(217,181,101,0.22)" }}
                >
                  {m.content ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ children }) => <h1 className="font-display text-lg font-medium text-parchment mt-3 mb-1.5 first:mt-0">{children}</h1>,
                        h2: ({ children }) => <h2 className="font-display text-base font-medium text-parchment mt-3 mb-1 first:mt-0">{children}</h2>,
                        h3: ({ children }) => <h3 className="font-semibold text-parchment mt-2 mb-0.5 first:mt-0">{children}</h3>,
                        p: ({ children }) => <p className="mb-2.5 last:mb-0">{children}</p>,
                        strong: ({ children }) => <strong className="font-semibold text-parchment">{children}</strong>,
                        em: ({ children }) => <em className="italic">{children}</em>,
                        ul: ({ children }) => <ul className="list-disc pl-5 mb-2.5 space-y-0.5">{children}</ul>,
                        ol: ({ children }) => <ol className="list-decimal pl-5 mb-2.5 space-y-0.5">{children}</ol>,
                        li: ({ children }) => <li>{children}</li>,
                        blockquote: ({ children }) => (
                          <blockquote className="border-l-4 border-gold/60 bg-gold/10 pl-3 pr-2 py-1.5 my-2.5 italic text-parchment/75">
                            {children}
                          </blockquote>
                        ),
                        table: ({ children }) => (
                          <div className="overflow-x-auto my-2.5">
                            <table className="w-full text-[12px] border-collapse border border-gold/20">{children}</table>
                          </div>
                        ),
                        thead: ({ children }) => <thead className="bg-parchment/[0.05]">{children}</thead>,
                        th: ({ children }) => <th className="border border-gold/20 px-2.5 py-1.5 text-left font-semibold">{children}</th>,
                        td: ({ children }) => <td className="border border-gold/20 px-2.5 py-1.5">{children}</td>,
                        code: ({ children }) => <code className="bg-parchment/[0.05] px-1 py-0.5 text-[11.5px] font-mono">{children}</code>,
                        hr: () => <hr className="border-gold/20 my-3" />,
                      }}
                    >
                      {m.content}
                    </ReactMarkdown>
                  ) : (
                    <span className="inline-flex gap-1 items-center text-parchment/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                      The Scholar is thinking…
                    </span>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 pt-3 border-t border-gold/20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the Scholar a question…"
            disabled={streaming}
            className="flex-1 border border-gold/35 px-5 py-3 text-sm text-parchment placeholder:text-parchment/45 bg-night focus:outline-none focus:ring-2 focus:ring-gold min-h-[44px] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={streaming || !input.trim()}
            className="min-h-[44px] bg-gold px-6 font-semibold text-night disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
