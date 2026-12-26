import React, { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import ContentPage from "../components/ContentPage";
import {
  deployLinks,
  generateApp,
  generateSite,
  getGitHubToken,
  listHistory,
  openInStackBlitz,
  provisionSupabase,
  pushFilesToGitHub,
  removeHistory,
  saveHistory,
  setGitHubToken,
  zipFiles,
  type GeneratedApp,
  type GeneratedSite,
  type HistoryItem,
  type PushResult,
  type SupabaseProvision,
} from "../lib/builder";
import { btnGhost, btnPrimary, cardCls, inputCls } from "./admin/ui";

const SUGGESTIONS = [
  "Landing page for a coffee shop with menu, gallery, and reservation form",
  "Portfolio site for a photographer with masonry gallery and contact form",
  "SaaS pricing page with FAQ accordion and email signup",
  "Restaurant website with online menu, opening hours, and map embed",
  "Event landing page with countdown timer and ticket CTA",
];

type Stack = "html" | "react";
type Result =
  | { kind: "html"; site: GeneratedSite }
  | { kind: "react"; app: GeneratedApp };

const Builder: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [stack, setStack] = useState<Stack>("html");
  const [withBackend, setWithBackend] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [generating, setGenerating] = useState(false);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [ghToken, setGhToken] = useState(getGitHubToken);
  const [repoName, setRepoName] = useState("");
  const [pushing, setPushing] = useState(false);
  const [pushResult, setPushResult] = useState<PushResult | null>(null);

  const [sbProject, setSbProject] = useState("");
  const [sbProvision, setSbProvision] = useState<SupabaseProvision | null>(null);
  const [sbBusy, setSbBusy] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [stackBlitzBusy, setStackBlitzBusy] = useState(false);

  const html = result?.kind === "html" ? result.site.html : null;
  const files = result?.kind === "react" ? result.app.files : null;
  const fileList = files ? Object.keys(files) : [];
  const [openFile, setOpenFile] = useState<string | null>(null);
  const shownFile = openFile && files?.[openFile] ? openFile : fileList[0] ?? null;

  useEffect(() => {
    setHistory(listHistory());
  }, []);

  const links = useMemo(() => deployLinks(pushResult?.repoUrl ?? null), [pushResult]);

  const generate = async () => {
    if (!prompt.trim() || generating) return;
    setGenerating(true);
    setPushResult(null);
    setSbProvision(null);
    setOpenFile(null);
    try {
      if (stack === "html") {
        const site = await generateSite(prompt.trim());
        setResult({ kind: "html", site });
        saveHistory({
          id: crypto.randomUUID(),
          kind: "html",
          prompt: site.prompt,
          createdAt: site.createdAt,
          html: site.html,
        });
      } else {
        const app = await generateApp(prompt.trim(), withBackend);
        setResult({ kind: "react", app });
        saveHistory({
          id: crypto.randomUUID(),
          kind: "react",
          prompt: app.prompt,
          createdAt: app.createdAt,
          files: app.files,
        });
      }
      setHistory(listHistory());
      setTab("preview");
      toast.success(stack === "html" ? "Site generated" : "App generated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setGenerating(false);
    }
  };

  const copyCode = async () => {
    const text = html ?? (shownFile && files ? files[shownFile] : "");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Copy failed");
    }
  };

  const download = async () => {
    if (result?.kind === "html") {
      const blob = new Blob([result.site.html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "index.html";
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    if (result?.kind === "react") {
      const blob = await zipFiles(result.app.files);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "generated-app.zip";
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const restore = (item: HistoryItem) => {
    if (item.kind === "html" && item.html) {
      setResult({
        kind: "html",
        site: { html: item.html, prompt: item.prompt, createdAt: item.createdAt },
      });
    } else if (item.kind === "react" && item.files) {
      setResult({
        kind: "react",
        app: { files: item.files, prompt: item.prompt, createdAt: item.createdAt },
      });
    } else {
      return;
    }
    setOpenFile(null);
    setPushResult(null);
    setTab("preview");
  };

  const deleteHistoryItem = (id: string) => {
    removeHistory(id);
    setHistory(listHistory());
  };

  const openStackBlitz = async () => {
    if (result?.kind !== "react") return;
    setStackBlitzBusy(true);
    try {
      await openInStackBlitz(result.app.files, result.app.prompt);
      toast.success("Opening live preview in StackBlitz…");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not open StackBlitz");
    } finally {
      setStackBlitzBusy(false);
    }
  };

  const pushToGitHub = async () => {
    if (!result || !ghToken.trim()) {
      toast.error("Add a GitHub personal access token first");
      return;
    }
    const toPush =
      result.kind === "html"
        ? { "index.html": result.site.html }
        : result.app.files;
    setPushing(true);
    setGitHubToken(ghToken.trim());
    try {
      const out = await pushFilesToGitHub(ghToken.trim(), repoName || "ai-generated-site", toPush);
      setPushResult(out);
      toast.success(out.created ? "Repo created and files pushed" : "Files pushed to repo");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "GitHub push failed");
    } finally {
      setPushing(false);
    }
  };

  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  const provision = async () => {
    const name = sbProject.trim();
    if (!name) {
      toast.error("Enter a project name");
      return;
    }
    setSbBusy(true);
    try {
      const created = await provisionSupabase("create", { name });
      setSbProvision(created);
      toast.success(`Provisioning ${created.ref}…`);
      stopPolling();
      pollRef.current = setInterval(async () => {
        try {
          const status = await provisionSupabase("status", { ref: created.ref });
          setSbProvision(status);
          if (status.status === "ready") {
            stopPolling();
            toast.success("Supabase project ready — schema applied");
          } else if (status.status === "UNKNOWN" || status.status === "INACTIVE") {
            stopPolling();
            toast.error(`Project ${status.status.toLowerCase()} — check Supabase dashboard`);
          }
        } catch (err) {
          stopPolling();
          toast.error(err instanceof Error ? err.message : "Status check failed");
        }
      }, 10000);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Provisioning failed");
    } finally {
      setSbBusy(false);
    }
  };

  const envSnippet = sbProvision?.url && sbProvision?.anonKey
    ? `VITE_SUPABASE_URL=${sbProvision.url}\nVITE_SUPABASE_ANON_KEY=${sbProvision.anonKey}`
    : "";

  return (
    <ContentPage
      title="AI Site Builder"
      path="/builder"
      description="Describe an app and get production-ready code: a single-file HTML site or a full React + Vite + Tailwind project with optional Supabase backend. Preview, download, push to GitHub, and deploy anywhere."
      keywords="AI website builder, generate website, React generator, Supabase provisioning, deploy to Vercel Netlify"
    >
      <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
        <div className="space-y-4">
          <div className={cardCls}>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              What should it do?
            </label>
            <textarea
              className={inputCls + " min-h-[130px]"}
              placeholder="e.g. A booking site for my salon with services, pricing, and a contact form backed by Supabase…"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <div className="mt-3">
              <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-slate-500">Output</p>
              <div className="flex gap-2">
                {(
                  [
                    ["html", "Single HTML file"],
                    ["react", "React app (zip)"],
                  ] as [Stack, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStack(id)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                      stack === id
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/40 dark:text-indigo-300"
                        : "border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-gray-700 dark:text-slate-300 dark:hover:bg-gray-800"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {stack === "react" && (
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={withBackend}
                  onChange={(e) => setWithBackend(e.target.checked)}
                />
                Include Supabase backend (form submissions table + client)
              </label>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setPrompt(s)}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-700 dark:text-slate-300"
                >
                  {s.length > 44 ? `${s.slice(0, 44)}…` : s}
                </button>
              ))}
            </div>
            <button
              onClick={() => void generate()}
              disabled={generating || !prompt.trim()}
              className={btnPrimary + " mt-4 w-full"}
            >
              {generating ? "Generating…" : "Generate"}
            </button>
            {generating && (
              <p className="mt-2 text-center text-xs text-slate-500">
                AI is writing the code — React apps can take a minute.
              </p>
            )}
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Export & deploy</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className={btnGhost} onClick={() => void copyCode()} disabled={!result}>
                {files ? "Copy file" : "Copy HTML"}
              </button>
              <button className={btnGhost} onClick={() => void download()} disabled={!result}>
                {stack === "react" ? "Download .zip" : "Download index.html"}
              </button>
              {files && (
                <button
                  className={btnGhost}
                  onClick={() => void openStackBlitz()}
                  disabled={stackBlitzBusy}
                >
                  {stackBlitzBusy ? "Opening…" : "Live preview (StackBlitz)"}
                </button>
              )}
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {stack === "html"
                ? "Single self-contained HTML — upload to cPanel public_html, Netlify Drop, or Vercel directly."
                : "Full Vite project zip — run npm install && npm run dev locally, or push to GitHub and import anywhere."}
            </p>
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Push to GitHub</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Creates a public repo and commits every generated file. Token stays in this browser
              session only.
            </p>
            <input
              className={inputCls + " mt-3"}
              type="password"
              placeholder="GitHub personal access token (repo scope)"
              value={ghToken}
              onChange={(e) => setGhToken(e.target.value)}
            />
            <input
              className={inputCls + " mt-2"}
              placeholder="Repo name (optional)"
              value={repoName}
              onChange={(e) => setRepoName(e.target.value)}
            />
            <button
              className={btnPrimary + " mt-3 w-full"}
              onClick={() => void pushToGitHub()}
              disabled={!result || pushing || !ghToken.trim()}
            >
              {pushing ? "Pushing…" : "Create repo & push"}
            </button>
            {pushResult && (
              <a
                href={pushResult.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-center text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
              >
                {pushResult.repoUrl} →
              </a>
            )}
          </div>

          <div className={cardCls}>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Provision Supabase backend</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Creates a free Supabase project, applies the form-submissions schema, and returns
              your env vars. Requires AI Gateway + Supabase access token on the deployment.
            </p>
            <div className="mt-3 flex gap-2">
              <input
                className={inputCls}
                placeholder="Project name (e.g. salon-site)"
                value={sbProject}
                onChange={(e) => setSbProject(e.target.value)}
              />
              <button
                className={btnPrimary + " shrink-0"}
                onClick={() => void provision()}
                disabled={sbBusy || !sbProject.trim()}
              >
                {sbBusy ? "…" : "Create"}
              </button>
            </div>
            {sbProvision && (
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs dark:bg-gray-900">
                <p className="font-medium text-slate-700 dark:text-slate-200">
                  {sbProvision.ref} — {sbProvision.status}
                </p>
                {envSnippet && (
                  <>
                    <pre className="mt-2 overflow-x-auto rounded bg-slate-900 p-2 text-[11px] text-green-300">
                      {envSnippet}
                    </pre>
                    <button className={btnGhost + " mt-2"} onClick={() => void navigator.clipboard.writeText(envSnippet).then(() => toast.success("Env vars copied"))}>
                      Copy env vars
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {history.length > 0 && (
            <div className={cardCls}>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">History</h3>
              <ul className="mt-3 space-y-2">
                {history.map((h) => (
                  <li key={h.id} className="flex items-start justify-between gap-2">
                    <button
                      onClick={() => restore(h)}
                      className="flex-1 text-left text-xs text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300"
                    >
                      <span className="font-medium">
                        {h.kind === "html" ? "HTML" : "React"} ·{" "}
                        {new Date(h.createdAt).toLocaleString()}
                      </span>
                      <span className="mt-0.5 block truncate text-slate-400 dark:text-slate-500">
                        {h.prompt}
                      </span>
                    </button>
                    <button
                      onClick={() => deleteHistoryItem(h.id)}
                      className="text-xs text-slate-400 hover:text-red-500"
                      aria-label="Delete history item"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={cardCls}>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Deploy anywhere</h3>
            <ul className="mt-3 space-y-3">
              {links.map((l) =>
                l.href ? (
                  <li key={l.id}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
                    >
                      {l.label} →
                    </a>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{l.hint}</p>
                  </li>
                ) : (
                  <li key={l.id}>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{l.label}</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{l.hint}</p>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className={cardCls + " overflow-hidden p-0"}>
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2 dark:border-white/10">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <div className="flex items-center gap-1">
              {files && fileList.length > 0 && (
                <select
                  value={shownFile ?? ""}
                  onChange={(e) => {
                    setOpenFile(e.target.value);
                    setTab("code");
                  }}
                  className="max-w-[220px] rounded-md border border-slate-200 bg-white px-2 py-1 text-xs dark:border-gray-700 dark:bg-gray-900"
                >
                  {fileList.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              )}
              {(["preview", "code"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    tab === t
                      ? "bg-indigo-600 text-white"
                      : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-gray-800"
                  }`}
                >
                  {t === "preview" ? "Preview" : "Code"}
                </button>
              ))}
            </div>
          </div>
          {result ? (
            result.kind === "html" ? (
              tab === "preview" ? (
                <iframe
                  title="Generated site preview"
                  sandbox="allow-scripts allow-forms"
                  srcDoc={result.site.html}
                  className="h-[70vh] w-full bg-white"
                />
              ) : (
                <pre className="max-h-[70vh] overflow-auto bg-slate-950 p-4 text-xs text-slate-200">
                  <code>{result.site.html}</code>
                </pre>
              )
            ) : (
              tab === "preview" ? (
                <div className="flex h-[70vh] flex-col items-center justify-center gap-3 p-8 text-center">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    React apps can't be previewed here — download the zip or push to GitHub and run{" "}
                    <code>npm install && npm run dev</code>.
                  </p>
                  <p className="text-xs text-slate-500">
                    {fileList.length} files generated{withBackend ? " (with Supabase backend)" : ""}
                  </p>
                </div>
              ) : (
                <pre className="max-h-[70vh] overflow-auto bg-slate-950 p-4 text-xs text-slate-200">
                  <code>{shownFile && files ? files[shownFile] : ""}</code>
                </pre>
              )
            )
          ) : (
            <div className="flex h-[50vh] items-center justify-center p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Your generated project will appear here. Describe what you want on the left and hit{" "}
              <strong>Generate</strong>.
            </div>
          )}
        </div>
      </div>
    </ContentPage>
  );
};

export default Builder;
