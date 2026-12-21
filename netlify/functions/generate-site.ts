import OpenAI from "openai";

const SYSTEM = `You are an expert front-end engineer generating complete, production-quality websites.

Rules:
- Output a SINGLE self-contained HTML file only. No markdown fences, no commentary, no explanation.
- Use Tailwind CSS via CDN (https://cdn.tailwindcss.com) for styling, plus vanilla JS for any interactivity.
- Include a responsive nav, hero, and the sections the user asks for. Use semantic HTML5 and accessible labels.
- Use placeholder image URLs from https://picsum.photos/seed/<slug>/<w>/<h> for images.
- Forms must be front-end only (preventDefault + success message) unless the user asks otherwise.
- Dark-mode-friendly neutral palette unless the user requests a specific style.
- Keep the file under ~800 lines. Do not reference external files other than the Tailwind CDN and Google Fonts.`;

const MAX_PROMPT = 2000;

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function extractHtml(text: string): string {
  const fence = text.match(/```(?:html)?\s*([\s\S]*?)```/i);
  const raw = fence ? fence[1] : text;
  const start = raw.indexOf("<!DOCTYPE");
  const start2 = raw.indexOf("<html");
  const idx = start >= 0 ? start : start2;
  return idx >= 0 ? raw.slice(idx).trim() : raw.trim();
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let prompt = "";
  try {
    const payload = (await req.json()) as { prompt?: unknown };
    prompt = typeof payload.prompt === "string" ? payload.prompt.trim().slice(0, MAX_PROMPT) : "";
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (!prompt) return json({ error: "Describe the website you want to build." }, 400);

  try {
    const openai = new OpenAI();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      max_tokens: 8000,
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `Build this website:\n\n${prompt}` },
      ],
    });
    const html = extractHtml(completion.choices[0]?.message?.content ?? "");
    if (!html.includes("<")) return json({ error: "Model returned no usable HTML" }, 502);
    return json({ html });
  } catch (err) {
    console.error("generate-site AI error:", err);
    return json({ error: "AI gateway unavailable" }, 503);
  }
};

export const config = { path: "/api/generate-site", method: ["POST", "OPTIONS"] };
