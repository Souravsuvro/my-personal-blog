import OpenAI from "openai";

export const INTEREST_AREAS = [
  "technology",
  "software engineering",
  "digital marketing",
  "UX/UI design",
  "ads design",
  "AI models",
] as const;

const SYSTEM = `You are a senior technical blogger writing for a product engineer's portfolio site.
Write a complete, publish-ready blog post as JSON.

Output ONLY valid JSON:
{
  "title": "compelling title under 70 chars",
  "slug": "kebab-case-url-slug",
  "excerpt": "1-2 sentence summary under 200 chars",
  "content_html": "full article HTML",
  "categories": ["1-2 categories from: Technology, Software Engineering, Digital Marketing, UX/UI Design, Ads Design, AI & Machine Learning"],
  "tags": ["5-8 lowercase tags"],
  "read_time": 6,
  "faqs": [{"q": "...", "a": "..."}]
}

content_html rules:
- Semantic HTML only: h1 (title), h2/h3 sections, p, ul/ol/li, strong, em, a, blockquote, code/pre where relevant.
- 900-1400 words. Practical, specific, opinionated — not generic listicle fluff.
- Open with a direct answer/thesis in the first paragraph (AEO: answer engines extract this).
- Include one comparison table or checklist where it fits.
- End with an "h2 Frequently Asked Questions" section rendering each faq as h3 question + p answer.
- No markdown, no code fences inside content_html — raw HTML string with \n newlines.
- Never invent statistics; use well-known facts or hedge appropriately.`;

const MAX_INPUT = 1000;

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
  let area = "";
  try {
    const payload = (await req.json()) as { topic?: unknown; area?: unknown };
    topic = typeof payload.topic === "string" ? payload.topic.trim().slice(0, MAX_INPUT) : "";
    area = typeof payload.area === "string" ? payload.area.trim().slice(0, 100) : "";
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (!topic && !area) return json({ error: "Provide a topic or interest area" }, 400);

  const prompt = topic
    ? `Write a post about: ${topic}${area ? ` (interest area: ${area})` : ""}`
    : `Write a post in this interest area: ${area}. Pick a timely, specific angle — what a practitioner would search for this month.`;

  try {
    const openai = new OpenAI();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.6,
      max_tokens: 8000,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: prompt },
      ],
    });
    const post = JSON.parse(completion.choices[0]?.message?.content ?? "{}") as Record<
      string,
      unknown
    >;
    if (!post.title || !post.content_html) {
      return json({ error: "Model output failed validation" }, 502);
    }
    return json({ post });
  } catch (err) {
    console.error("generate-post error:", err);
    return json({ error: "Post generation unavailable" }, 503);
  }
};

export const config = { path: "/api/generate-post", method: ["POST", "OPTIONS"] };
