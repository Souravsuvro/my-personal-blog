import type { Config } from "@netlify/functions";

/**
 * Studio Dashboard records API.
 *
 * Auth: Netlify Identity JWT from the `nf_jwt` cookie (or Authorization header),
 * verified against /.netlify/identity/user. Caller must have the "admin" role
 * in app_metadata.roles.
 *
 * Storage: Supabase `studio_records` table (service role, RLS bypassed — this
 * function is the only access path).
 *
 * Contract (matches public/studio/dashboard.js):
 *   GET    /api/studio/records            -> { clients: [], projects: [], sales: [] }
 *   POST   /api/studio/records?entity=X   body: {...fields} -> { ok, record }
 *   PATCH  /api/studio/records?entity=X&id=Y  body: {...fields} -> { ok, record }
 *   DELETE /api/studio/records?entity=X&id=Y -> { ok: true }
 */

const ENTITIES = new Set(["clients", "projects", "sales"]);

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function getToken(req: Request): string | null {
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice(7);
  const cookie = req.headers.get("cookie") ?? "";
  const m = cookie.match(/(?:^|;\s*)nf_jwt=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

async function verifyAdmin(req: Request): Promise<boolean> {
  const token = getToken(req);
  if (!token) return false;
  const origin = new URL(req.url).origin;
  try {
    const res = await fetch(`${origin}/.netlify/identity/user`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return false;
    const user = (await res.json()) as {
      app_metadata?: { roles?: unknown };
    };
    const roles = user.app_metadata?.roles;
    return Array.isArray(roles) && roles.includes("admin");
  } catch {
    return false;
  }
}

function supabaseHeaders() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

const SUPABASE_URL = () => (process.env.SUPABASE_URL ?? "").replace(/\/$/, "");

async function listAll(): Promise<Record<string, unknown[]>> {
  const out: Record<string, unknown[]> = { clients: [], projects: [], sales: [] };
  for (const entity of ENTITIES) {
    const res = await fetch(
      `${SUPABASE_URL()}/rest/v1/studio_records?entity=eq.${entity}&select=id,data&order=created_at.asc`,
      { headers: supabaseHeaders() },
    );
    if (!res.ok) throw new Error(`Supabase list failed: ${res.status}`);
    const rows = (await res.json()) as { id: string; data: Record<string, unknown> }[];
    out[entity] = rows.map((r) => ({ id: r.id, ...r.data }));
  }
  return out;
}

function normalizeBody(body: Record<string, unknown>) {
  const data = { ...body };
  // The sales form submits `amount` in major units; the UI expects amountCents.
  if (typeof data.amount === "string" || typeof data.amount === "number") {
    const n = Number(data.amount);
    if (Number.isFinite(n)) data.amountCents = Math.round(n * 100);
  }
  delete data.amount;
  return data;
}

async function createRecord(entity: string, body: Record<string, unknown>) {
  const res = await fetch(`${SUPABASE_URL()}/rest/v1/studio_records`, {
    method: "POST",
    headers: { ...supabaseHeaders(), Prefer: "return=representation" },
    body: JSON.stringify({ entity, data: normalizeBody(body) }),
  });
  if (!res.ok) throw new Error(`Supabase create failed: ${res.status}`);
  const rows = (await res.json()) as { id: string; data: Record<string, unknown> }[];
  const r = rows[0];
  return { ok: true, record: { id: r.id, ...r.data } };
}

async function updateRecord(entity: string, id: string, body: Record<string, unknown>) {
  const patch = normalizeBody(body);
  // Merge into existing data so partial updates don't drop fields.
  const get = await fetch(
    `${SUPABASE_URL()}/rest/v1/studio_records?id=eq.${id}&entity=eq.${entity}&select=data`,
    { headers: supabaseHeaders() },
  );
  const existing = ((await get.json()) as { data: Record<string, unknown> }[])[0]?.data ?? {};
  const res = await fetch(`${SUPABASE_URL()}/rest/v1/studio_records?id=eq.${id}&entity=eq.${entity}`, {
    method: "PATCH",
    headers: { ...supabaseHeaders(), Prefer: "return=representation" },
    body: JSON.stringify({ data: { ...existing, ...patch }, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Supabase update failed: ${res.status}`);
  const rows = (await res.json()) as { id: string; data: Record<string, unknown> }[];
  const r = rows[0];
  return { ok: true, record: r ? { id: r.id, ...r.data } : null };
}

async function deleteRecord(entity: string, id: string) {
  const res = await fetch(
    `${SUPABASE_URL()}/rest/v1/studio_records?id=eq.${id}&entity=eq.${entity}`,
    { method: "DELETE", headers: supabaseHeaders() },
  );
  if (!res.ok) throw new Error(`Supabase delete failed: ${res.status}`);
  return { ok: true };
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });

  if (!(await verifyAdmin(req))) {
    return json({ error: "Authentication required." }, 401);
  }

  const url = new URL(req.url);
  const entity = url.searchParams.get("entity") ?? "";
  const id = url.searchParams.get("id") ?? "";

  try {
    if (req.method === "GET") {
      return json(await listAll());
    }

    if (!ENTITIES.has(entity)) {
      return json({ error: "Unknown entity." }, 400);
    }

    if (req.method === "POST") {
      const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
      if (!body || typeof body !== "object") return json({ error: "Invalid body." }, 400);
      return json(await createRecord(entity, body), 201);
    }

    if (!id) return json({ error: "Missing record id." }, 400);

    if (req.method === "PATCH" || req.method === "PUT") {
      const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
      if (!body || typeof body !== "object") return json({ error: "Invalid body." }, 400);
      return json(await updateRecord(entity, id, body));
    }

    if (req.method === "DELETE") {
      return json(await deleteRecord(entity, id));
    }

    return json({ error: "Method not allowed." }, 405);
  } catch (err) {
    console.error("studio-records error:", err);
    return json({ error: "The workspace is unavailable. Try again shortly." }, 500);
  }
};

export const config: Config = {
  path: "/api/studio/records",
  method: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
};
