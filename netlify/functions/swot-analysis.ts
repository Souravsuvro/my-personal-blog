import OpenAI from "openai";

const SYSTEM = `You are a senior business strategist and technical due-diligence analyst.
Analyze the business described by the user and return a structured SWOT + gap analysis as JSON.

Output ONLY valid JSON with this exact shape:
{
  "executive_summary": "3-4 sentence plain-English verdict on the business's position",
  "swot": {
    "strengths": ["..."],
    "weaknesses": ["..."],
    "opportunities": ["..."],
    "threats": ["..."]
  },
  "gaps": {
    "business": ["..."],
    "market": ["..."],
    "technical": ["..."],
    "feature": ["..."],
    "innovation": ["..."],
    "content": ["..."],
    "marketing": ["..."],
    "competitor": ["..."],
    "location": ["..."],
    "implementation": ["..."],
    "business_listing": ["..."],
    "internal_linking": ["..."],
    "external_linking": ["..."],
    "website": ["..."],
    "app": ["..."],
    "investment": ["..."],
    "investor": ["..."]
  },
  "recommendations": [
    {"priority": "high|medium|low", "area": "...", "action": "...", "impact": "..."}
  ],
  "quick_wins": ["3-5 things doable in 30 days"]
}

Rules:
- Each gap array: 2-4 specific, actionable items. Empty array [] if genuinely not applicable.
- Be concrete to THIS business (use its name, type, location, stage). No generic advice.
- competitor: name real competitor types/players where inferable; hedge when unsure.
- website/app gaps: assume a website/app exists unless user says otherwise; cover SEO, speed, mobile, accessibility, conversion.
- investment/investor: address funding readiness, unit economics, pitch gaps — hedge valuations.
- recommendations: 6-10 items ordered by priority (high first).
- Plain language, no jargon walls. This is shown to business owners.`;

const MAX_FIELD = 800;

function str(v: unknown, max = MAX_FIELD): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const input: Record<string, string> = {};
  try {
    const payload = (await req.json()) as Record<string, unknown>;
    for (const k of [
      "business_name",
      "business_type",
      "description",
      "location",
      "stage",
      "goals",
      "website",
      "has_app",
    ]) {
      input[k] = str(payload[k]);
    }
    input.contact_email = str(payload.contact_email, 200);
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  if (!input.business_name || !input.description) {
    return json({ error: "business_name and description are required" }, 400);
  }

  const prompt = [
    `Business name: ${input.business_name}`,
    `Type: ${input.business_type || "unspecified"}`,
    `Description: ${input.description}`,
    `Location: ${input.location || "unspecified"}`,
    `Stage: ${input.stage || "unspecified"}`,
    `Goals: ${input.goals || "unspecified"}`,
    `Website: ${input.website || "not provided"}`,
    `Has mobile app: ${input.has_app || "unknown"}`,
  ].join("\n");

  try {
    const openai = new OpenAI();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.5,
      max_tokens: 6000,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: prompt },
      ],
    });
    const result = JSON.parse(completion.choices[0]?.message?.content ?? "{}") as Record<
      string,
      unknown
    >;
    if (!result.swot || !result.gaps || !result.recommendations) {
      return json({ error: "Analysis output failed validation" }, 502);
    }
    return json({ analysis: result });
  } catch (err) {
    console.error("swot-analysis error:", err);
    return json({ error: "Analysis unavailable" }, 503);
  }
};

export const config = { path: "/api/swot-analysis", method: ["POST", "OPTIONS"] };
