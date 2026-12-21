import { INTEREST_AREAS } from "./generate-post";

export const config = { path: "/api/growth-topics", method: ["GET", "OPTIONS"] };

const KEYWORDS = [
  ...INTEREST_AREAS,
  "SEO",
  "AEO",
  "AIO",
  "SaaS",
  "startup",
  "product design",
  "growth marketing",
  "programmatic SEO",
  "AI agents",
  "LLM",
  "conversion rate",
];

const DEVTO_TAGS = [
  "ai",
  "artificialintelligence",
  "webdev",
  "saas",
  "seo",
  "marketing",
  "ux",
  "design",
  "startup",
  "programming",
];

type Topic = {
  title: string;
  source: "hackernews" | "devto";
  url: string;
  score?: number;
  matched_keywords: string[];
};

function keywordHits(text: string): string[] {
  const lower = text.toLowerCase();
  return KEYWORDS.filter((k) => lower.includes(k.toLowerCase()));
}

async function fetchHn(): Promise<Topic[]> {
  const res = await fetch(
    "https://hn.algolia.com/api/v1/search?tags=story&hitsPerPage=100",
    {
      headers: { "User-Agent": "growth-engine/1.0" },
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!res.ok) return [];
  const data = (await res.json()) as {
    hits?: { title?: string; url?: string; points?: number; objectID?: string }[];
  };
  return (data.hits ?? [])
    .filter((h) => h.title)
    .map((h) => ({
      title: h.title as string,
      source: "hackernews" as const,
      url:
        h.url ??
        `https://news.ycombinator.com/item?id=${h.objectID ?? encodeURIComponent(h.title)}`,
      score: h.points,
      matched_keywords: keywordHits(h.title as string),
    }));
}

async function fetchDevTo(tag: string): Promise<Topic[]> {
  const res = await fetch(
    `https://dev.to/api/articles?tag=${encodeURIComponent(tag)}&top=7&per_page=10`,
    {
      headers: { "User-Agent": "growth-engine/1.0" },
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!res.ok) return [];
  const data = (await res.json()) as {
    title?: string;
    url?: string;
    positive_reactions_count?: number;
  }[];
  return (Array.isArray(data) ? data : [])
    .filter((a) => a.title)
    .map((a) => ({
      title: a.title as string,
      source: "devto" as const,
      url: a.url ?? "",
      score: a.positive_reactions_count,
      matched_keywords: keywordHits(a.title as string).length
        ? keywordHits(a.title as string)
        : [tag],
    }));
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });

  const [hn, ...devto] = await Promise.all([
    fetchHn().catch(() => [] as Topic[]),
    ...DEVTO_TAGS.map((t) => fetchDevTo(t).catch(() => [] as Topic[])),
  ]);

  const devtoAll = devto.flat();
  const seen = new Set<string>();
  const all = [...hn, ...devtoAll]
    .filter((t) => {
      if (t.matched_keywords.length === 0 || !t.url) return false;
      const key = t.url;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .slice(0, 25);

  return Response.json(
    {
      topics: all,
      keywords: KEYWORDS,
      meta: { hn: hn.length, devto: devtoAll.length, matched: all.length },
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
};
