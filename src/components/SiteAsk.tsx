import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaComments, FaTimes } from "react-icons/fa";
import { askSite } from "../lib/site-ask";

type Turn = { role: "user" | "assistant"; text: string; source?: "gateway" | "local" };

const SUGGESTIONS = [
  "What services do you offer?",
  "How does AI Desk work?",
  "Which projects have live demos?",
  "How do I start a project?",
];

const SiteAsk: React.FC = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([
    {
      role: "assistant",
      text: "Ask about this site — services, pricing bands, AI Desk, or a listed project. I stay on published pages only.",
      source: "local",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [turns, open]);

  const send = async (preset?: string) => {
    const next = (preset ?? question).trim();
    if (!next || busy) return;
    setQuestion("");
    setTurns((t) => [...t, { role: "user", text: next }]);
    setBusy(true);
    try {
      const result = await askSite(next);
      setTurns((t) => [...t, { role: "assistant", text: result.answer, source: result.source }]);
    } finally {
      setBusy(false);
    }
  };

  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {open && (
        <div className="mb-3 flex h-[min(28rem,70vh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#121212]">
          <header className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3 dark:border-white/10">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Ask this site</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Grounded answers · no code execution</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
              aria-label="Close site Q&A"
            >
              <FaTimes />
            </button>
          </header>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm">
            {turns.map((turn, i) => (
              <div
                key={i}
                className={`rounded-xl px-3 py-2 whitespace-pre-wrap ${
                  turn.role === "user"
                    ? "ml-6 bg-indigo-600 text-white"
                    : "mr-4 bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100"
                }`}
              >
                {turn.text}
                {turn.role === "assistant" && turn.source === "local" && i > 0 && (
                  <p className="mt-2 text-[10px] uppercase tracking-wide opacity-70">Local notes</p>
                )}
              </div>
            ))}
            {busy && <p className="text-xs text-slate-500">Thinking…</p>}
          </div>
          <div className="flex flex-wrap gap-1 px-3 pb-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void send(s)}
                className="rounded-full border border-slate-200 px-2 py-1 text-[11px] text-slate-600 hover:border-indigo-400 dark:border-white/10 dark:text-slate-300"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-slate-100 p-3 dark:border-white/10"
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
          >
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={800}
              placeholder="Ask about work, pricing, tools…"
              className="h-11 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
            <button
              type="submit"
              disabled={busy || !question.trim()}
              className="h-11 rounded-xl bg-indigo-600 px-3 text-sm font-semibold text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30"
        aria-expanded={open}
        aria-label="Open site Q&A"
      >
        <FaComments />
        Ask
      </button>
    </div>
  );
};

export default SiteAsk;
