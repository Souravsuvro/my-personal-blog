import { localAnswer } from "../data/siteKnowledge";

export type AskResponse = {
  answer: string;
  source: "gateway" | "local";
};

export async function askSite(question: string, signal?: AbortSignal): Promise<AskResponse> {
  const trimmed = question.trim().slice(0, 800);
  if (!trimmed) {
    return { answer: "Ask about services, a project, pricing, or how to start.", source: "local" };
  }

  try {
    const res = await fetch("/api/ask-site", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: trimmed }),
      signal,
    });
    if (res.ok) {
      const data = (await res.json()) as { answer?: string };
      if (data.answer?.trim()) {
        return { answer: data.answer.trim(), source: "gateway" };
      }
    }
  } catch {
    /* offline or function not deployed */
  }

  return { answer: localAnswer(trimmed), source: "local" };
}
