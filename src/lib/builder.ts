/**
 * Client-side helpers for the AI site builder.
 * GitHub uses a user-supplied Personal Access Token (kept in sessionStorage,
 * never sent to our servers). Deploy buttons are hand-off links to each
 * platform's import flow.
 */

export interface GeneratedSite {
  html: string;
  prompt: string;
  createdAt: string;
}

export async function generateSite(prompt: string): Promise<GeneratedSite> {
  const res = await fetch("/api/generate-site", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error || `Generation failed (${res.status})`);
  }
  const data = (await res.json()) as { html: string };
  return { html: data.html, prompt, createdAt: new Date().toISOString() };
}

export interface GeneratedApp {
  files: Record<string, string>;
  prompt: string;
  createdAt: string;
}

export async function generateApp(prompt: string, backend: boolean): Promise<GeneratedApp> {
  const res = await fetch("/api/generate-app", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, backend }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error || `Generation failed (${res.status})`);
  }
  const data = (await res.json()) as { files: Record<string, string> };
  return { files: data.files, prompt, createdAt: new Date().toISOString() };
}

export async function zipFiles(files: Record<string, string>): Promise<Blob> {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  for (const [path, content] of Object.entries(files)) {
    zip.file(path, content);
  }
  return zip.generateAsync({ type: "blob" });
}

export interface SupabaseProvision {
  ref: string;
  status: string;
  url?: string;
  anonKey?: string | null;
}

export async function provisionSupabase(
  action: "create" | "status",
  opts: { name?: string; ref?: string },
): Promise<SupabaseProvision> {
  const res = await fetch("/api/provision-supabase", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...opts }),
  });
  const data = (await res.json().catch(() => null)) as
    | (SupabaseProvision & { error?: string })
    | null;
  if (!res.ok || !data) {
    throw new Error(data?.error || `Provisioning failed (${res.status})`);
  }
  return data;
}

/* ---------------- Generation history (localStorage) ---------------- */

export interface HistoryItem {
  id: string;
  kind: "html" | "react";
  prompt: string;
  createdAt: string;
  html?: string;
  files?: Record<string, string>;
}

const HISTORY_KEY = "builder_history_v1";
const HISTORY_MAX = 8;
const HISTORY_MAX_BYTES = 2_000_000;

export function listHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(item: HistoryItem): void {
  try {
    const existing = listHistory().filter((h) => h.id !== item.id);
    const next = [item, ...existing].slice(0, HISTORY_MAX);
    // Drop oldest entries until under the size budget
    while (JSON.stringify(next).length > HISTORY_MAX_BYTES && next.length > 1) {
      next.pop();
    }
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    /* quota — ignore */
  }
}

export function removeHistory(id: string): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(listHistory().filter((h) => h.id !== id)));
  } catch {
    /* ignore */
  }
}

export async function openInStackBlitz(files: Record<string, string>, title: string): Promise<void> {
  const { default: sdk } = await import("@stackblitz/sdk");
  await sdk.openProject(
    {
      title: title.slice(0, 60) || "generated-app",
      files,
      template: "node",
    },
    { openFile: "src/App.tsx", view: "preview" },
  );
}

const GITHUB_TOKEN_KEY = "builder_github_token";

export function getGitHubToken(): string {
  try {
    return sessionStorage.getItem(GITHUB_TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}

export function setGitHubToken(token: string): void {
  try {
    if (token) sessionStorage.setItem(GITHUB_TOKEN_KEY, token);
    else sessionStorage.removeItem(GITHUB_TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

async function gh<T>(path: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(body?.message || `GitHub API error ${res.status}`);
  }
  return (await res.json()) as T;
}

export interface PushResult {
  repoUrl: string;
  owner: string;
  repo: string;
  created: boolean;
}

/** Create (or reuse) a repo and push files. Returns repo info. */
export async function pushFilesToGitHub(
  token: string,
  repoName: string,
  files: Record<string, string>,
): Promise<PushResult> {
  const me = await gh<{ login: string }>("/user", token);
  const owner = me.login;
  const name = repoName.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "-") || "ai-site";

  let created = false;
  try {
    await gh(`/repos/${owner}/${name}`, token);
  } catch {
    await gh("/user/repos", token, {
      method: "POST",
      body: JSON.stringify({
        name,
        private: false,
        description: "Generated with the AI site builder",
        auto_init: true,
      }),
    });
    created = true;
  }

  for (const [path, content] of Object.entries(files)) {
    if (path.includes("..")) continue;
    const encoded = btoa(unescape(encodeURIComponent(content)));
    let sha: string | undefined;
    try {
      const existing = await gh<{ sha: string }>(
        `/repos/${owner}/${name}/contents/${path}`,
        token,
      );
      sha = existing.sha;
    } catch {
      /* new file */
    }
    await gh(`/repos/${owner}/${name}/contents/${path}`, token, {
      method: "PUT",
      body: JSON.stringify({
        message: `Add ${path}`,
        content: encoded,
        ...(sha ? { sha } : {}),
      }),
    });
  }

  return { repoUrl: `https://github.com/${owner}/${name}`, owner, repo: name, created };
}

export function deployLinks(repoUrl: string | null): {
  id: string;
  label: string;
  href: string;
  hint: string;
}[] {
  if (!repoUrl) {
    return [
      {
        id: "vercel",
        label: "Vercel",
        href: "https://vercel.com/new",
        hint: "Import the GitHub repo (or drag-and-drop the downloaded HTML).",
      },
      {
        id: "netlify",
        label: "Netlify",
        href: "https://app.netlify.com/start",
        hint: "Import the GitHub repo, or drop the HTML file onto the deploy page.",
      },
      {
        id: "replit",
        label: "Replit",
        href: "https://replit.com",
        hint: "Create a Repl → Import from GitHub → pick your repo.",
      },
      {
        id: "supabase",
        label: "Supabase backend",
        href: "https://supabase.com/dashboard",
        hint: "Create a project, then add the generated site as a frontend. Use the anon key only in client code.",
      },
      {
        id: "hostingbd",
        label: "Shared hosting (cPanel)",
        href: "",
        hint: "Download the HTML file and upload it via cPanel File Manager or FTP to public_html.",
      },
    ];
  }
  const repoSlug = repoUrl.replace("https://github.com/", "");
  return [
    {
      id: "vercel",
      label: "Deploy to Vercel",
      href: `https://vercel.com/new/clone?repository-url=${encodeURIComponent(repoUrl)}`,
      hint: "One-click import of your GitHub repo.",
    },
    {
      id: "netlify",
      label: "Deploy to Netlify",
      href: `https://app.netlify.com/start/deploy?repository=${encodeURIComponent(repoSlug)}`,
      hint: "Netlify clones the repo and publishes instantly.",
    },
    {
      id: "replit",
      label: "Open in Replit",
      href: `https://replit.com/github/${repoSlug}`,
      hint: "Imports the repo into a Repl you can run and remix.",
    },
    {
      id: "supabase",
      label: "Add Supabase backend",
      href: "https://supabase.com/dashboard/new",
      hint: "Create a project, then wire the anon key into your app for database/auth/storage.",
    },
    {
      id: "hostingbd",
      label: "Shared hosting (cPanel)",
      href: "",
      hint: "Download the HTML and upload to public_html via cPanel File Manager or FTP.",
    },
  ];
}
