import OpenAI from "openai";
import type { Config } from "@netlify/functions";

const SYSTEM = `You are an expert full-stack engineer generating a complete Vite + React + TypeScript + Tailwind CSS web app.

Output requirements:
- Respond with JSON ONLY, no markdown: {"files": {"<path>": "<file content>", ...}}
- Paths are relative to the project root. Include at minimum:
  package.json, index.html, vite.config.ts, tsconfig.json, tsconfig.node.json,
  src/main.tsx, src/App.tsx, src/index.css
- Use React 18, react-router-dom for any extra routes, Tailwind CSS v3 (tailwind.config.js + postcss.config.js).
- Scripts in package.json: "dev": "vite", "build": "tsc && vite build", "preview": "vite preview".
- Dependencies must be real npm packages with caret versions. Keep the dep list minimal.
- Include a responsive nav, hero, and the sections the user requests. Semantic HTML, accessible labels.
- Images: use https://picsum.photos/seed/<slug>/<w>/<h> placeholders.
- Forms: front-end only with a success state unless the user asks for a backend.
- Keep it under ~15 files. Do not include node_modules, dist, or lockfiles.`;

const BACKEND_FILES: Record<string, string> = {
  "supabase/schema.sql": `-- Form submissions table for generated apps
create table if not exists public.form_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text,
  email text not null,
  message text,
  payload jsonb not null default '{}'::jsonb
);

alter table public.form_submissions enable row level security;

-- Anyone may submit a form; only the anon key is needed client-side.
drop policy if exists "public insert submissions" on public.form_submissions;
create policy "public insert submissions" on public.form_submissions
  for insert with check (true);

drop policy if exists "admin read submissions" on public.form_submissions;
create policy "admin read submissions" on public.form_submissions
  for select using (auth.role() = 'authenticated');
`,
  ".env.example": `VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
`,
  "src/lib/supabase.ts": `import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase =
  url && anonKey ? createClient(url, anonKey) : null;

export async function submitForm(fields: {
  name?: string;
  email: string;
  message?: string;
  payload?: Record<string, unknown>;
}) {
  if (!supabase) return { ok: false, error: "backend_not_configured" };
  const { error } = await supabase.from("form_submissions").insert({
    name: fields.name ?? null,
    email: fields.email,
    message: fields.message ?? null,
    payload: fields.payload ?? {},
  });
  return error ? { ok: false, error: error.message } : { ok: true };
}
`,
};

const MAX_PROMPT = 2000;
const MAX_FILES = 20;
const MAX_FILE_BYTES = 60_000;
const SAFE_PATH = /^[a-zA-Z0-9_\-./]+$/;

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function sanitizeFiles(raw: unknown, withBackend: boolean): Record<string, string> | null {
  if (!raw || typeof raw !== "object") return null;
  const files = (raw as { files?: unknown }).files;
  if (!files || typeof files !== "object" || Array.isArray(files)) return null;

  const out: Record<string, string> = {};
  for (const [path, content] of Object.entries(files as Record<string, unknown>)) {
    if (Object.keys(out).length >= MAX_FILES) break;
    if (!SAFE_PATH.test(path) || path.includes("..")) continue;
    if (typeof content !== "string" || content.length > MAX_FILE_BYTES) continue;
    out[path] = content;
  }

  const required = ["package.json", "index.html", "src/main.tsx", "src/App.tsx"];
  if (!required.every((r) => r in out)) return null;

  if (withBackend) {
    for (const [path, content] of Object.entries(BACKEND_FILES)) {
      if (!(path in out)) out[path] = content;
    }
    const pkgPath = "package.json";
    try {
      const pkg = JSON.parse(out[pkgPath]) as { dependencies?: Record<string, string> };
      pkg.dependencies = pkg.dependencies ?? {};
      if (!("@supabase/supabase-js" in pkg.dependencies)) {
        pkg.dependencies["@supabase/supabase-js"] = "^2.119.2";
      }
      out[pkgPath] = JSON.stringify(pkg, null, 2);
    } catch {
      /* keep model's package.json */
    }
  }
  return out;
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let prompt = "";
  let withBackend = false;
  try {
    const payload = (await req.json()) as { prompt?: unknown; backend?: unknown };
    prompt = typeof payload.prompt === "string" ? payload.prompt.trim().slice(0, MAX_PROMPT) : "";
    withBackend = payload.backend === true;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (!prompt) return json({ error: "Describe the app you want to build." }, 400);

  const backendNote = withBackend
    ? "\n\nThe project MUST include a Supabase-backed contact/lead form: import { submitForm } from './lib/supabase' (or '../lib/supabase') and call it on submit, showing success/error states."
    : "";

  try {
    const openai = new OpenAI();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      max_tokens: 16000,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `Build this app:\n\n${prompt}${backendNote}` },
      ],
    });

    let parsed: unknown;
    try {
      parsed = JSON.parse(completion.choices[0]?.message?.content ?? "{}");
    } catch {
      return json({ error: "Model returned invalid JSON" }, 502);
    }
    const files = sanitizeFiles(parsed, withBackend);
    if (!files) return json({ error: "Model output failed validation" }, 502);
    return json({ files });
  } catch (err) {
    console.error("generate-app AI error:", err);
    return json({ error: "AI gateway unavailable" }, 503);
  }
};

export const config: Config = {
  path: "/api/generate-app",
  method: ["POST", "OPTIONS"],
};
