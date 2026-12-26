import { beforeEach, describe, expect, it } from "vitest";
import {
  deployLinks,
  getGitHubToken,
  listHistory,
  removeHistory,
  saveHistory,
  setGitHubToken,
  type HistoryItem,
} from "./builder";

const item = (id: string): HistoryItem => ({
  id,
  kind: "html",
  prompt: `prompt ${id}`,
  createdAt: new Date().toISOString(),
  html: `<h1>${id}</h1>`,
});

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("generation history", () => {
  it("returns an empty list when nothing is stored", () => {
    expect(listHistory()).toEqual([]);
  });

  it("returns an empty list when storage holds invalid JSON", () => {
    localStorage.setItem("builder_history_v1", "not-json{");
    expect(listHistory()).toEqual([]);
  });

  it("prepends new items and replaces items with the same id", () => {
    saveHistory(item("a"));
    saveHistory(item("b"));
    saveHistory({ ...item("a"), prompt: "updated" });
    const history = listHistory();
    expect(history.map((h) => h.id)).toEqual(["a", "b"]);
    expect(history[0].prompt).toBe("updated");
  });

  it("caps history at eight entries", () => {
    for (let i = 0; i < 12; i++) saveHistory(item(`id-${i}`));
    expect(listHistory()).toHaveLength(8);
  });

  it("drops oldest entries when the size budget is exceeded", () => {
    const big = "x".repeat(900_000);
    saveHistory({ ...item("big-1"), html: big });
    saveHistory({ ...item("big-2"), html: big });
    saveHistory({ ...item("big-3"), html: big });
    const history = listHistory();
    expect(history.length).toBeLessThan(3);
    expect(history[0].id).toBe("big-3");
  });

  it("removes a single entry by id", () => {
    saveHistory(item("a"));
    saveHistory(item("b"));
    removeHistory("a");
    expect(listHistory().map((h) => h.id)).toEqual(["b"]);
  });
});

describe("GitHub token storage", () => {
  it("round-trips the token via sessionStorage", () => {
    expect(getGitHubToken()).toBe("");
    setGitHubToken("secret-token");
    expect(getGitHubToken()).toBe("secret-token");
    setGitHubToken("");
    expect(getGitHubToken()).toBe("");
  });
});

describe("deployLinks", () => {
  it("lists generic hand-off links without a repo", () => {
    const links = deployLinks(null);
    expect(links.map((l) => l.id)).toContain("vercel");
    expect(links.find((l) => l.id === "vercel")?.href).toBe("https://vercel.com/new");
  });

  it("builds one-click import URLs from a repo URL", () => {
    const links = deployLinks("https://github.com/octo/demo");
    expect(links.find((l) => l.id === "vercel")?.href).toContain("repository-url=");
    expect(links.find((l) => l.id === "netlify")?.href).toContain(
      `repository=${encodeURIComponent("octo/demo")}`,
    );
    expect(links.find((l) => l.id === "replit")?.href).toBe(
      "https://replit.com/github/octo/demo",
    );
  });
});
