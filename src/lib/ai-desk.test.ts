import { describe, expect, it } from "vitest";
import {
  EXAMPLE_BRIEF,
  buildBrief,
  buildReplies,
  emptyBrief,
  forgePrompt,
  isBriefEmpty,
  scoreCopy,
  sketchScope,
} from "./ai-desk";

describe("brief helpers", () => {
  it("treats a fresh brief as empty", () => {
    expect(isBriefEmpty(emptyBrief())).toBe(true);
    expect(isBriefEmpty({ ...emptyBrief(), goal: "Ship a site" })).toBe(false);
  });

  it("builds a markdown brief with fallbacks for missing fields", () => {
    const brief = buildBrief(emptyBrief());
    expect(brief).toContain("# Project brief");
    expect(brief).toContain("Client: the client");
    expect(brief).toContain("Budget band: Not stated");
    expect(brief).not.toContain("Constraints and notes");
  });

  it("includes notes when provided", () => {
    const brief = buildBrief(EXAMPLE_BRIEF);
    expect(brief).toContain("Amina Rahman (Northline Studio)");
    expect(brief).toContain("Constraints and notes");
  });

  it("builds email and WhatsApp replies with an encoded URL", () => {
    const { email, whatsapp, whatsappUrl } = buildReplies(EXAMPLE_BRIEF);
    expect(email).toContain("Hello Sourav,");
    expect(whatsapp).toContain("I need help with:");
    expect(whatsappUrl).toBe(`https://wa.me/?text=${encodeURIComponent(whatsapp)}`);
  });
});

describe("forgePrompt", () => {
  it("flags gaps when fields are missing", () => {
    const { gaps } = forgePrompt({ role: "", task: "short", context: "", format: "", constraints: "" });
    expect(gaps.length).toBeGreaterThanOrEqual(3);
  });

  it("produces a complete prompt with no gaps for a full input", () => {
    const { prompt, gaps } = forgePrompt({
      role: "a senior copy editor",
      task: "rewrite the about page so a founder understands the offer in one read",
      context: "B2B consultancy audience",
      format: "three short paragraphs",
      constraints: "no invented numbers",
    });
    expect(gaps).toEqual([]);
    expect(prompt).toContain("You are a senior copy editor.");
    expect(prompt).toContain("ask one question instead of guessing");
  });
});

describe("sketchScope", () => {
  it("defaults to the website scope when no service is chosen", () => {
    const sketch = sketchScope(emptyBrief());
    expect(sketch.hoursBand).toBe("40–80 focused hours");
  });

  it("tightens the band for under-2k budgets", () => {
    const sketch = sketchScope({ ...emptyBrief(), service: "web-app", budget: "under-2k" });
    expect(sketch.hoursBand).toContain("Tight band");
    expect(sketch.assumption).toContain("USD 2k");
  });

  it("notes extra QA room for 8k-plus budgets", () => {
    const sketch = sketchScope({ ...emptyBrief(), service: "audit", budget: "8k-plus" });
    expect(sketch.assumption).toContain("Higher budget");
  });
});

describe("scoreCopy", () => {
  it("handles empty input", () => {
    const report = scoreCopy("   ");
    expect(report.words).toBe(0);
    expect(report.readingEase).toBeNull();
    expect(report.grade).toBe("Empty");
  });

  it("scores simple prose as readable", () => {
    const report = scoreCopy("The cat sat on the mat. It was a good mat. We all liked the mat.");
    expect(report.words).toBeGreaterThan(0);
    expect(report.sentences).toBe(3);
    expect(report.readingEase).not.toBeNull();
    expect(["Easy", "Plain"]).toContain(report.grade);
  });

  it("flags filler words and very long sentences", () => {
    const longSentence = Array.from({ length: 35 }, (_, i) => `word${i}`).join(" ");
    const report = scoreCopy(`I just really think this is basically fine. ${longSentence}.`);
    expect(report.fillers).toEqual(expect.arrayContaining(["just", "really", "basically"]));
    expect(report.longSentences.length).toBe(1);
  });
});
