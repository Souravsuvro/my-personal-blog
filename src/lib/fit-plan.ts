/** Deterministic engagement sketch. Bands match the public pricing page — not a quote. */

export type FitKind = "audit" | "landing" | "product" | "app";

export type FitInput = {
  kind: FitKind;
  weeks: number;
  pages: number;
  integrations: number;
  contentReady: boolean;
};

export type FitPhase = { name: string; detail: string };

export type FitPlan = {
  label: string;
  band: string;
  weeks: number;
  bufferedWeeks: number;
  phases: FitPhase[];
  cautions: string[];
  markdown: string;
  whatsapp: string;
  whatsappUrl: string;
};

const KINDS: Record<FitKind, { label: string; band: string; calmWeeks: number }> = {
  audit: { label: "Audit", band: "From USD 400", calmWeeks: 2 },
  landing: { label: "Landing / brochure site", band: "USD 2,000–6,000", calmWeeks: 4 },
  product: { label: "Product website", band: "USD 5,000–12,000", calmWeeks: 8 },
  app: { label: "Web app v1", band: "USD 8,000+", calmWeeks: 10 },
};

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(n)));

export function normalizeFit(input: FitInput): FitInput {
  return {
    kind: KINDS[input.kind] ? input.kind : "landing",
    weeks: clamp(input.weeks, 1, 16),
    pages: clamp(input.pages, 1, 24),
    integrations: clamp(input.integrations, 0, 8),
    contentReady: Boolean(input.contentReady),
  };
}

export function planFit(raw: FitInput): FitPlan {
  const input = normalizeFit(raw);
  const kind = KINDS[input.kind];
  const contentLag = input.contentReady ? 0 : 1;
  const integrationLag = input.integrations > 3 ? 1 : 0;
  const bufferedWeeks = input.weeks + contentLag + integrationLag;

  const cautions: string[] = [];
  if (input.weeks < kind.calmWeeks) {
    cautions.push(
      `A calm ${kind.label.toLowerCase()} is usually about ${kind.calmWeeks} weeks. ${input.weeks} weeks means a thinner slice, not the full band.`,
    );
  }
  if (input.kind === "landing" && input.pages > 8) {
    cautions.push("More than eight pages usually belongs in the product-website band, not a landing.");
  }
  if (input.kind === "audit" && input.pages > 12) {
    cautions.push("A large surface area turns an audit into a prioritised sample, not a full review of every screen.");
  }
  if (!input.contentReady) {
    cautions.push("Copy and assets are not ready, so the plan adds a week before build starts.");
  }
  if (input.integrations > 3) {
    cautions.push("Four or more integrations add a week for accounts, test data, and failure states.");
  }

  const discover = Math.max(1, Math.round(bufferedWeeks * 0.25));
  const review = Math.max(1, Math.round(bufferedWeeks * 0.2));
  const build = Math.max(1, bufferedWeeks - discover - review);

  const phases: FitPhase[] = [
    { name: "Frame", detail: `Week 1–${discover}: outcomes, sitemap, and what is out of scope.` },
    { name: "Build", detail: `Next ${build} week${build === 1 ? "" : "s"}: the path a visitor actually uses.` },
    { name: "Handover", detail: `Last ${review} week${review === 1 ? "" : "s"}: review, fixes, and a written next step.` },
  ];

  const markdown = [
    `# Fit sketch — ${kind.label}`,
    ``,
    `Indicative band: ${kind.band} (not a quote).`,
    `Chosen window: ${input.weeks} weeks. Planned window with buffers: ${bufferedWeeks} weeks.`,
    `Pages: ${input.pages}. Integrations: ${input.integrations}. Content ready: ${input.contentReady ? "yes" : "no"}.`,
    ``,
    `## Phases`,
    ...phases.map((p) => `- **${p.name}.** ${p.detail}`),
    ``,
    cautions.length ? `## Watch-outs\n${cautions.map((c) => `- ${c}`).join("\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsapp = [
    `Fit sketch: ${kind.label} (${kind.band}, indicative only).`,
    `${input.pages} pages, ${input.integrations} integrations, content ${input.contentReady ? "ready" : "not ready"}.`,
    `Window: ${input.weeks} weeks chosen, ${bufferedWeeks} weeks with buffers.`,
    cautions[0] ?? "No timeline warning.",
  ].join(" ");

  return {
    label: kind.label,
    band: kind.band,
    weeks: input.weeks,
    bufferedWeeks,
    phases,
    cautions,
    markdown,
    whatsapp,
    whatsappUrl: `https://wa.me/?text=${encodeURIComponent(whatsapp)}`,
  };
}
