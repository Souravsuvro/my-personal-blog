import OpenAI from "openai";

const SYSTEM = `You are an AEO (Answer Engine Optimization) content strategist. Given a topic, produce a content brief optimized for both Google SEO and AI answer engines (ChatGPT, Claude, Perplexity, Gemini).

Output ONLY valid JSON matching this shape:
{
  "titleOptions": ["3-5 compelling titles, under 60 chars each"],
  "primaryKeyword": "best target keyword phrase",
  "secondaryKeywords": ["4-8 related phrases"],
  "outline": ["H2 sections in logical order — each a direct-answer style heading"],
  "faqs": [{"q": "question an AI answer engine would be asked", "a": "2-3 sentence direct factual answer"}],
  "keyFacts": ["5-8 concrete, citable facts/statistics to include (no invented metrics — use verifiable claims or mark as 'verify')"],
  "schemaDraft": "ready-to-use FAQPage JSON-LD object as a JSON string",
  "aipNotes": "2-4 bullet-style tips for making the post citable by AI engines"
}

Rules:
- FAQs must be answerable in 1-3 sentences with direct facts — that's what answer engines extract.
- keyFacts must be genuinely useful, not filler. Prefer frameworks, checklists, comparisons.
- schemaDraft must be valid JSON-LD for FAQPage using the faqs above.
- No markdown fences, no commentary — raw JSON only.`;

const MAX_INPUT = 1500;

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let topic = "";
  let audience = "";
  let goal = "";
  try {
    const payload = (await req.json()) as {
      topic?: unknown;
      audience?: unknown;
      goal?: unknown;
    };
    topic = typeof payload.topic === "string" ? payload.topic.trim().slice(0, MAX_INPUT) : "";
    audience = typeof payload.audience === "string" ? payload.audience.trim().slice(0, 300) : "";
    goal = typeof payload.goal === "string" ? payload.goal.trim().slice(0, 300) : "";
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (!topic) return json({ error: "Topic required" }, 400);

  try {
    const openai = new OpenAI();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.5,
      max_tokens: 4000,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        {
          role: "user",
          content: `Topic: ${topic}\nAudience: ${audience || "general"}\nGoal: ${goal || "inform and rank"}`,
        },
      ],
    });
    const raw = completion.choices[0]?.message?.content ?? "";
    const brief = JSON.parse(raw) as Record<string, unknown>;
    return json({ brief });
  } catch (err) {
    console.error("content-brief error:", err);
    return json({ error: "Brief generation unavailable" }, 503);
  }
};

export const config = { path: "/api/content-brief", method: ["POST", "OPTIONS"] };
