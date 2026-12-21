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

const HN_URL =
  "https://hn.algolia.com/api/v1/search?tags=story&hitsPerPage=40";
const REDDIT_URLS = [
  "https://www.reddit.com/r/technology/hot.json?limit=15",
  "https://www.reddit.com/r/SEO/hot.json?limit=15",
  "https://www.reddit.com/r/SaaS/hot.json?limit=15",
  "https://www.reddit.com/r/artificial/hot.json?limit=15",
];

type Topic = {
  title: string;
  source: "hackernews" | "reddit";
  url: string;
  score?: number;
  matched_keywords: string[];
};

function keywordHits(text: string): string[] {
  const lower = text.toLowerCase();
  return KEYWORDS.filter((k) => lower.includes(k.toLowerCase()));
}

async function fetchHn(): Promise<Topic[]> {
  const res = await fetch(HN_URL, {
    headers: { "User-Agent": "growth-engine/1.0" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return [];
  const data = (await res.json()) as {
    hits?: { title?: string; url?: string; points?: number }[];
  };
  return (data.hits ?? [])
    .filter((h) => h.title)
    .map((h) => ({
      title: h.title as string,
      source: "hackernews" as const,
      url: h.url ?? `https://news.ycombinator.com/item?id=${encodeURIComponent(h.title)}`,
      score: h.points,
      matched_keywords: keywordHits(h.title as string),
    }));
}

async function fetchReddit(url: string): Promise<Topic[]> {
  const res = await fetch(url, {
    headers: { "User-Agent": "growth-engine/1.0" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return [];
  const data = (await res.json()) as {
    data?: { children?: { data?: { title?: string; permalink?: string; score?: number } }[] };
  };
  return (data.data?.children ?? [])
    .map((c) => c.data)
    .filter((d): d is NonNullable<typeof d> => Boolean(d?.title))
    .map((d) => ({
      title: d.title as string,
      source: "reddit" as const,
      url: `https://www.reddit.com${d.permalink}`,
      score: d.score,
      matched_keywords: keywordHits(d.title as string),
    }));
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });

  const [hn, ...reddit] = await Promise.all([
    fetchHn().catch(() => [] as Topic[]),
    ...REDDIT_URLS.map((u) => fetchReddit(u).catch(() => [] as Topic[])),
  ]);

  const redditAll = reddit.flat();
  const all = [...hn, ...redditAll]
    .filter((t) => t.matched_keywords.length > 0)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .slice(0, 25);

  return Response.json(
    {
      topics: all,
      keywords: KEYWORDS,
      meta: { hn: hn.length, reddit: redditAll.length, matched: all.length },
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
};
