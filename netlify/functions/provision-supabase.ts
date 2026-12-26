import type { Config } from "@netlify/functions";

/**
 * Provisions a Supabase project via the Management API.
 *
 * Requires env var SUPABASE_ACCESS_TOKEN (personal access token from
 * https://supabase.com/dashboard/account/tokens). Optional: SUPABASE_ORG_ID,
 * SUPABASE_REGION (default us-east-1).
 *
 * POST { action: "create", name, region? }        -> { ref, status }
 * POST { action: "status", ref }                  -> { status, url?, anonKey? }
 *
 * Project creation is async on Supabase's side; the client polls "status"
 * until the project is ACTIVE_HEALTHY, then we fetch the anon key and run
 * the starter schema (form_submissions table).
 */

const MGMT = "https://api.supabase.com/v1";
const STARTER_SCHEMA = `
create table if not exists public.form_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text,
  email text not null,
  message text,
  payload jsonb not null default '{}'::jsonb
);
alter table public.form_submissions enable row level security;
drop policy if exists "public insert submissions" on public.form_submissions;
create policy "public insert submissions" on public.form_submissions
  for insert with check (true);
`;

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function mgmtHeaders(token: string) {
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

async function mgmt<T>(path: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${MGMT}${path}`, {
    ...init,
    headers: { ...mgmtHeaders(token), ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Supabase Management API ${res.status}: ${text.slice(0, 200)}`);
  }
  return (await res.json()) as T;
}

function dbPass(): string {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let out = "";
  for (let i = 0; i < 24; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

async function resolveOrgId(token: string): Promise<string> {
  const envOrg = process.env.SUPABASE_ORG_ID;
  if (envOrg) return envOrg;
  const orgs = await mgmt<{ id: string }[]>("/organizations", token);
  if (!orgs.length) throw new Error("No Supabase organizations found for this token");
  return orgs[0].id;
}

async function getProjectStatus(ref: string, token: string): Promise<string> {
  const p = await mgmt<{ status?: string }>(`/projects/${ref}`, token);
  return p.status ?? "UNKNOWN";
}

async function getAnonKey(ref: string, token: string): Promise<string | null> {
  const keys = await mgmt<{ name?: string; api_key?: string }[]>(
    `/projects/${ref}/api-keys`,
    token,
  );
  const anon =
    keys.find((k) => k.name === "anon") ??
    keys.find((k) => k.name === "publishable");
  return anon?.api_key ?? null;
}

async function runSchema(ref: string, token: string): Promise<void> {
  await mgmt(`/projects/${ref}/database/query`, token, {
    method: "POST",
    body: JSON.stringify({ query: STARTER_SCHEMA }),
  });
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const token = process.env.SUPABASE_ACCESS_TOKEN;
  if (!token) {
    return json(
      { error: "Supabase provisioning is not configured on this deployment (missing SUPABASE_ACCESS_TOKEN)." },
      503,
    );
  }

  let payload: { action?: string; name?: string; ref?: string; region?: string };
  try {
    payload = (await req.json()) as typeof payload;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  try {
    if (payload.action === "create") {
      const name = (payload.name ?? "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
      if (!name || name.length < 3) return json({ error: "Project name must be at least 3 chars (a-z, 0-9, -)." }, 400);
      const orgId = await resolveOrgId(token);
      const region = payload.region || process.env.SUPABASE_REGION || "us-east-1";
      const project = await mgmt<{ id?: string; ref?: string; status?: string }>("/projects", token, {
        method: "POST",
        body: JSON.stringify({
          name,
          organization_id: orgId,
          db_pass: dbPass(),
          region,
          plan: "free",
        }),
      });
      const ref = project.ref ?? project.id;
      if (!ref) return json({ error: "Supabase did not return a project ref" }, 502);
      return json({ ref, status: project.status ?? "COMING_UP" });
    }

    if (payload.action === "status") {
      const ref = (payload.ref ?? "").trim();
      if (!ref) return json({ error: "ref required" }, 400);
      const status = await getProjectStatus(ref, token);
      if (status !== "ACTIVE_HEALTHY") {
        return json({ ref, status });
      }
      const [anonKey] = await Promise.all([getAnonKey(ref, token)]);
      await runSchema(ref, token).catch(() => {});
      return json({
        ref,
        status: "ready",
        url: `https://${ref}.supabase.co`,
        anonKey,
      });
    }

    return json({ error: "Unknown action" }, 400);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "Provisioning failed" }, 502);
  }
};

export const config: Config = {
  path: "/api/provision-supabase",
  method: ["POST", "OPTIONS"],
};
