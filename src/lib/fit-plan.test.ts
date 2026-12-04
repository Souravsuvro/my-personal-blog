import { describe, expect, it } from "vitest";
import { normalizeFit, planFit } from "./fit-plan";

describe("normalizeFit", () => {
  it("clamps numeric ranges", () => {
    const fit = normalizeFit({
      kind: "landing",
      weeks: 99,
      pages: 0,
      integrations: -3,
      contentReady: true,
    });
    expect(fit.weeks).toBe(16);
    expect(fit.pages).toBe(1);
    expect(fit.integrations).toBe(0);
  });

  it("falls back to landing for an unknown kind", () => {
    const fit = normalizeFit({
      // @ts-expect-error intentionally invalid kind
      kind: "spaceship",
      weeks: 4,
      pages: 3,
      integrations: 1,
      contentReady: true,
    });
    expect(fit.kind).toBe("landing");
  });
});

describe("planFit", () => {
  const base = {
    kind: "landing" as const,
    weeks: 4,
    pages: 5,
    integrations: 1,
    contentReady: true,
  };

  it("adds a buffer week when content is not ready", () => {
    const plan = planFit({ ...base, contentReady: false });
    expect(plan.bufferedWeeks).toBe(base.weeks + 1);
    expect(plan.cautions.some((c) => c.includes("adds a week"))).toBe(true);
  });

  it("adds a buffer week for four or more integrations", () => {
    const plan = planFit({ ...base, integrations: 4 });
    expect(plan.bufferedWeeks).toBe(base.weeks + 1);
  });

  it("warns when the chosen window is below the calm window", () => {
    const plan = planFit({ ...base, kind: "app", weeks: 3 });
    expect(plan.cautions.some((c) => c.includes("calm"))).toBe(true);
  });

  it("splits phases so they always cover the buffered window", () => {
    const plan = planFit({ ...base, weeks: 1 });
    expect(plan.phases).toHaveLength(3);
    expect(plan.phases[0].name).toBe("Frame");
    expect(plan.phases[2].name).toBe("Handover");
  });

  it("produces a markdown summary and an encoded WhatsApp link", () => {
    const plan = planFit(base);
    expect(plan.markdown).toContain("# Fit sketch — Landing / brochure site");
    expect(plan.markdown).toContain("## Phases");
    expect(plan.whatsappUrl.startsWith("https://wa.me/?text=")).toBe(true);
    expect(decodeURIComponent(plan.whatsappUrl)).toContain(plan.whatsapp);
  });
});
