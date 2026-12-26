import type { Config } from "@netlify/functions";
import OpenAI from "openai";
import { retrieveKnowledge, SITE_KNOWLEDGE } from "../../src/data/siteKnowledge";

const SYSTEM = `You are the on-site guide for Sourav Sarker Suvra's portfolio.
Answer only from the provided site notes. If the notes do not contain the answer, say you do not have that detail and suggest emailing suravsuvra007@gmail.com or using /#contact.
Never invent clients, awards, metrics, or URLs. Never run code, browse private data, or give legal, medical, or investment advice.
Keep answers concise (under 180 words). Prefer linking to paths on this site (/tools, /services, /blog, /work/...).`;

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let question = "";
  try {
    const payload = (await req.json()) as { question?: unknown };
    question = typeof payload.question === "string" ? payload.question.trim().slice(0, 800) : "";
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  if (!question) {
    return json({ error: "Question required" }, 400);
  }

  const hits = retrieveKnowledge(question, 5);
  const context = hits.length ? hits.map((h) => h.text).join("\n\n") : SITE_KNOWLEDGE.slice(0, 3500);

  try {
    const openai = new OpenAI();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      max_tokens: 360,
      messages: [
        { role: "system", content: SYSTEM },
        {
          role: "user",
          content: `Site notes:\n${context}\n\nQuestion:\n${question}`,
        },
      ],
    });
    const answer = completion.choices[0]?.message?.content?.trim();
    if (!answer) {
      return json({ error: "Empty model response" }, 502);
    }
    return json({ answer });
  } catch (err) {
    console.error("ask-site AI error:", err);
    return json({ error: "AI gateway unavailable" }, 503);
  }
};

export const config: Config = {
  path: "/api/ask-site",
  method: ["POST", "OPTIONS"],
};
