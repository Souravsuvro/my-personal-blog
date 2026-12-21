import React, { useCallback, useEffect, useState } from "react";
import { getSupabase } from "../../lib/supabase";
import type {
  Client,
  ContentBlock,
  Order,
  Product,
  Review,
} from "../../lib/cms-types";
import { formatPrice } from "../../lib/cms-types";
import {
  btnDanger,
  btnGhost,
  btnPrimary,
  cardCls,
  EmptyState,
  Field,
  inputCls,
  StatusPill,
} from "./ui";

type CrudProps = { onMessage: (msg: string | null) => void };

export function useTable<T extends { id: string }>(table: string) {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) {
      setLoading(false);
      return;
    }
    const { data, error } = await sb.from(table).select("*");
    if (!error) setRows((data as T[]) ?? []);
    setLoading(false);
  }, [table]);
  useEffect(() => {
    void reload();
  }, [reload]);
  return { rows, loading, reload, setRows };
}

export async function saveRow(
  table: string,
  row: Record<string, unknown>,
): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return "Supabase is not configured.";
  const hasId = typeof row.id === "string" && row.id.length > 0;
  const payload = { ...row };
  delete payload.created_at;
  delete payload.updated_at;
  const { error } = hasId
    ? await sb.from(table).update(payload).eq("id", row.id as string)
    : await sb.from(table).insert(payload);
  return error ? error.message : null;
}

export async function deleteRow(table: string, id: string): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return "Supabase is not configured.";
  const { error } = await sb.from(table).delete().eq("id", id);
  return error ? error.message : null;
}

export const thCls =
  "px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400";
export const tdCls = "px-3 py-2 text-sm text-slate-700 dark:text-slate-200";

/* ---------------- Products ---------------- */

const emptyProduct = {
  title: "",
  description: "",
  price: "0",
  currency: "USD",
  kind: "digital" as Product["kind"],
  checkout_url: "",
  image_url: "",
  featured: false,
  status: "draft" as Product["status"],
};

export function AdminProducts({ onMessage }: CrudProps) {
  const { rows, loading, reload } = useTable<Product>("products");
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const edit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      description: p.description,
      price: String(p.price_cents / 100),
      currency: p.currency,
      kind: p.kind,
      checkout_url: p.checkout_url ?? "",
      image_url: p.image_url ?? "",
      featured: p.featured,
      status: p.status,
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const err = await saveRow("products", {
      ...(editingId ? { id: editingId } : {}),
      title: form.title.trim(),
      description: form.description,
      price_cents: Math.round(parseFloat(form.price || "0") * 100),
      currency: form.currency || "USD",
      kind: form.kind,
      checkout_url: form.checkout_url || null,
      image_url: form.image_url || null,
      featured: form.featured,
      status: form.status,
    });
    setBusy(false);
    onMessage(err);
    if (!err) {
      setForm(emptyProduct);
      setEditingId(null);
      void reload();
    }
  };

  const remove = async (id: string) => {
    const err = await deleteRow("products", id);
    onMessage(err);
    if (!err) void reload();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className={cardCls}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
          {editingId ? "Edit product" : "New product"}
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Title">
            <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </Field>
          <Field label="Kind">
            <select className={inputCls} value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as Product["kind"] })}>
              <option value="digital">Digital</option>
              <option value="service">Service</option>
              <option value="free">Free</option>
            </select>
          </Field>
          <Field label="Price">
            <input className={inputCls} type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </Field>
          <Field label="Currency">
            <input className={inputCls} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value.toUpperCase() })} />
          </Field>
          <Field label="Checkout URL (Stripe/Gumroad/bKash/etc.)">
            <input className={inputCls} type="url" value={form.checkout_url} onChange={(e) => setForm({ ...form, checkout_url: e.target.value })} placeholder="https://" />
          </Field>
          <Field label="Image URL">
            <input className={inputCls} type="url" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://" />
          </Field>
          <Field label="Status">
            <select className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Product["status"] })}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </Field>
          <Field label="Description" className="md:col-span-2">
            <textarea className={inputCls} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
          <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
          Featured
        </label>
        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{editingId ? "Save changes" : "Create product"}</button>
          {editingId && (
            <button type="button" className={btnGhost} onClick={() => { setEditingId(null); setForm(emptyProduct); }}>Cancel</button>
          )}
        </div>
      </form>

      <div className={cardCls + " overflow-x-auto p-0"}>
        {loading ? (
          <p className="p-5 text-sm text-slate-500">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="p-5"><EmptyState>No products yet.</EmptyState></div>
        ) : (
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr><th className={thCls}>Title</th><th className={thCls}>Price</th><th className={thCls}>Kind</th><th className={thCls}>Status</th><th className={thCls}></th></tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                  <td className={tdCls}>{p.title}{p.featured ? " ★" : ""}</td>
                  <td className={tdCls}>{formatPrice(p.price_cents, p.currency)}</td>
                  <td className={tdCls}>{p.kind}</td>
                  <td className={tdCls}><StatusPill value={p.status} /></td>
                  <td className={tdCls + " text-right"}>
                    <button className={btnGhost + " mr-2"} onClick={() => edit(p)}>Edit</button>
                    <button className={btnDanger} onClick={() => void remove(p.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ---------------- Reviews ---------------- */

const emptyReview = {
  client_name: "",
  platform: "google" as Review["platform"],
  rating: 5,
  title: "",
  body: "",
  project: "",
  source_url: "",
  published: true,
};

export function AdminReviews({ onMessage }: CrudProps) {
  const { rows, loading, reload } = useTable<Review>("reviews");
  const [form, setForm] = useState(emptyReview);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const edit = (r: Review) => {
    setEditingId(r.id);
    setForm({
      client_name: r.client_name,
      platform: r.platform,
      rating: r.rating,
      title: r.title ?? "",
      body: r.body,
      project: r.project ?? "",
      source_url: r.source_url ?? "",
      published: r.published,
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const err = await saveRow("reviews", {
      ...(editingId ? { id: editingId } : {}),
      client_name: form.client_name.trim(),
      platform: form.platform,
      rating: Number(form.rating),
      title: form.title || null,
      body: form.body,
      project: form.project || null,
      source_url: form.source_url || null,
      published: form.published,
    });
    setBusy(false);
    onMessage(err);
    if (!err) {
      setForm(emptyReview);
      setEditingId(null);
      void reload();
    }
  };

  const remove = async (id: string) => {
    const err = await deleteRow("reviews", id);
    onMessage(err);
    if (!err) void reload();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className={cardCls}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
          {editingId ? "Edit review" : "New review"}
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Client name">
            <input className={inputCls} value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} required />
          </Field>
          <Field label="Platform">
            <select className={inputCls} value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value as Review["platform"] })}>
              <option value="google">Google</option>
              <option value="upwork">Upwork</option>
              <option value="direct">Direct</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Rating (1–5)">
            <input className={inputCls} type="number" min="1" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} />
          </Field>
          <Field label="Project">
            <input className={inputCls} value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} />
          </Field>
          <Field label="Source URL">
            <input className={inputCls} type="url" value={form.source_url} onChange={(e) => setForm({ ...form, source_url: e.target.value })} placeholder="https://" />
          </Field>
          <Field label="Body" className="md:col-span-2">
            <textarea className={inputCls} rows={3} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} required />
          </Field>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
          <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
          Published
        </label>
        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{editingId ? "Save changes" : "Add review"}</button>
          {editingId && (
            <button type="button" className={btnGhost} onClick={() => { setEditingId(null); setForm(emptyReview); }}>Cancel</button>
          )}
        </div>
      </form>

      <div className={cardCls + " overflow-x-auto p-0"}>
        {loading ? (
          <p className="p-5 text-sm text-slate-500">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="p-5"><EmptyState>No reviews yet. Add Google or Upwork testimonials here.</EmptyState></div>
        ) : (
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr><th className={thCls}>Client</th><th className={thCls}>Platform</th><th className={thCls}>Rating</th><th className={thCls}>Published</th><th className={thCls}></th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                  <td className={tdCls}>{r.client_name}{r.project ? ` — ${r.project}` : ""}</td>
                  <td className={tdCls}>{r.platform}</td>
                  <td className={tdCls}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</td>
                  <td className={tdCls}>{r.published ? "Yes" : "No"}</td>
                  <td className={tdCls + " text-right"}>
                    <button className={btnGhost + " mr-2"} onClick={() => edit(r)}>Edit</button>
                    <button className={btnDanger} onClick={() => void remove(r.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ---------------- Clients ---------------- */

const emptyClient = {
  name: "",
  company: "",
  role: "",
  avatar_url: "",
  quote: "",
  platform: "direct" as Client["platform"],
  project: "",
  sort_order: 0,
  published: true,
};

export function AdminClients({ onMessage }: CrudProps) {
  const { rows, loading, reload } = useTable<Client>("clients");
  const [form, setForm] = useState(emptyClient);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const edit = (c: Client) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      company: c.company ?? "",
      role: c.role ?? "",
      avatar_url: c.avatar_url ?? "",
      quote: c.quote,
      platform: c.platform,
      project: c.project ?? "",
      sort_order: c.sort_order,
      published: c.published,
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const err = await saveRow("clients", {
      ...(editingId ? { id: editingId } : {}),
      name: form.name.trim(),
      company: form.company || null,
      role: form.role || null,
      avatar_url: form.avatar_url || null,
      quote: form.quote,
      platform: form.platform,
      project: form.project || null,
      sort_order: Number(form.sort_order) || 0,
      published: form.published,
    });
    setBusy(false);
    onMessage(err);
    if (!err) {
      setForm(emptyClient);
      setEditingId(null);
      void reload();
    }
  };

  const remove = async (id: string) => {
    const err = await deleteRow("clients", id);
    onMessage(err);
    if (!err) void reload();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className={cardCls}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
          {editingId ? "Edit client" : "New client"}
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Name">
            <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </Field>
          <Field label="Company">
            <input className={inputCls} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </Field>
          <Field label="Role">
            <input className={inputCls} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          </Field>
          <Field label="Platform">
            <select className={inputCls} value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value as Client["platform"] })}>
              <option value="google">Google</option>
              <option value="upwork">Upwork</option>
              <option value="direct">Direct</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Avatar URL">
            <input className={inputCls} type="url" value={form.avatar_url} onChange={(e) => setForm({ ...form, avatar_url: e.target.value })} placeholder="https://" />
          </Field>
          <Field label="Project">
            <input className={inputCls} value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} />
          </Field>
          <Field label="Sort order">
            <input className={inputCls} type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} />
          </Field>
          <Field label="Quote" className="md:col-span-2">
            <textarea className={inputCls} rows={3} value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} required />
          </Field>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
          <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
          Published
        </label>
        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{editingId ? "Save changes" : "Add client"}</button>
          {editingId && (
            <button type="button" className={btnGhost} onClick={() => { setEditingId(null); setForm(emptyClient); }}>Cancel</button>
          )}
        </div>
      </form>

      <div className={cardCls + " overflow-x-auto p-0"}>
        {loading ? (
          <p className="p-5 text-sm text-slate-500">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="p-5"><EmptyState>No clients yet.</EmptyState></div>
        ) : (
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr><th className={thCls}>Name</th><th className={thCls}>Company</th><th className={thCls}>Platform</th><th className={thCls}>Published</th><th className={thCls}></th></tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                  <td className={tdCls}>{c.name}</td>
                  <td className={tdCls}>{c.company ?? "—"}</td>
                  <td className={tdCls}>{c.platform}</td>
                  <td className={tdCls}>{c.published ? "Yes" : "No"}</td>
                  <td className={tdCls + " text-right"}>
                    <button className={btnGhost + " mr-2"} onClick={() => edit(c)}>Edit</button>
                    <button className={btnDanger} onClick={() => void remove(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ---------------- Content blocks ---------------- */

const emptyBlock = {
  key: "",
  placement: "home" as ContentBlock["placement"],
  heading: "",
  body: "",
  cta_label: "",
  cta_url: "",
  published: true,
  sort_order: 0,
};

export function AdminContent({ onMessage }: CrudProps) {
  const { rows, loading, reload } = useTable<ContentBlock>("content_blocks");
  const [form, setForm] = useState(emptyBlock);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const edit = (b: ContentBlock) => {
    setEditingId(b.id);
    setForm({
      key: b.key,
      placement: b.placement,
      heading: b.heading,
      body: b.body,
      cta_label: b.cta_label ?? "",
      cta_url: b.cta_url ?? "",
      published: b.published,
      sort_order: b.sort_order,
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const err = await saveRow("content_blocks", {
      ...(editingId ? { id: editingId } : {}),
      key: form.key.trim(),
      placement: form.placement,
      heading: form.heading,
      body: form.body,
      cta_label: form.cta_label || null,
      cta_url: form.cta_url || null,
      published: form.published,
      sort_order: Number(form.sort_order) || 0,
    });
    setBusy(false);
    onMessage(err);
    if (!err) {
      setForm(emptyBlock);
      setEditingId(null);
      void reload();
    }
  };

  const remove = async (id: string) => {
    const err = await deleteRow("content_blocks", id);
    onMessage(err);
    if (!err) void reload();
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Content blocks render on the home page (placement “home”) and footer. Key must be unique, e.g.{" "}
        <code>announcement</code>, <code>hero-note</code>.
      </p>
      <form onSubmit={submit} className={cardCls}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
          {editingId ? "Edit block" : "New content block"}
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Key (unique)">
            <input className={inputCls} value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} required pattern="[a-z0-9-]+" />
          </Field>
          <Field label="Placement">
            <select className={inputCls} value={form.placement} onChange={(e) => setForm({ ...form, placement: e.target.value as ContentBlock["placement"] })}>
              <option value="home">Home</option>
              <option value="footer">Footer</option>
              <option value="global">Global</option>
            </select>
          </Field>
          <Field label="Heading">
            <input className={inputCls} value={form.heading} onChange={(e) => setForm({ ...form, heading: e.target.value })} />
          </Field>
          <Field label="Sort order">
            <input className={inputCls} type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} />
          </Field>
          <Field label="Body (plain text / markdown-ish)" className="md:col-span-2">
            <textarea className={inputCls} rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          </Field>
          <Field label="CTA label">
            <input className={inputCls} value={form.cta_label} onChange={(e) => setForm({ ...form, cta_label: e.target.value })} />
          </Field>
          <Field label="CTA URL">
            <input className={inputCls} value={form.cta_url} onChange={(e) => setForm({ ...form, cta_url: e.target.value })} />
          </Field>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
          <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
          Published
        </label>
        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{editingId ? "Save changes" : "Create block"}</button>
          {editingId && (
            <button type="button" className={btnGhost} onClick={() => { setEditingId(null); setForm(emptyBlock); }}>Cancel</button>
          )}
        </div>
      </form>

      <div className={cardCls + " overflow-x-auto p-0"}>
        {loading ? (
          <p className="p-5 text-sm text-slate-500">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="p-5"><EmptyState>No content blocks yet.</EmptyState></div>
        ) : (
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr><th className={thCls}>Key</th><th className={thCls}>Placement</th><th className={thCls}>Heading</th><th className={thCls}>Published</th><th className={thCls}></th></tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                  <td className={tdCls}><code>{b.key}</code></td>
                  <td className={tdCls}>{b.placement}</td>
                  <td className={tdCls}>{b.heading || "—"}</td>
                  <td className={tdCls}>{b.published ? "Yes" : "No"}</td>
                  <td className={tdCls + " text-right"}>
                    <button className={btnGhost + " mr-2"} onClick={() => edit(b)}>Edit</button>
                    <button className={btnDanger} onClick={() => void remove(b.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ---------------- Orders ---------------- */

export function AdminOrders({ onMessage }: CrudProps) {
  const { rows, loading, reload } = useTable<Order>("orders");
  const [busyId, setBusyId] = useState<string | null>(null);

  const setStatus = async (id: string, status: Order["status"]) => {
    setBusyId(id);
    const err = await saveRow("orders", { id, status });
    setBusyId(null);
    onMessage(err);
    if (!err) void reload();
  };

  return (
    <div className={cardCls + " overflow-x-auto p-0"}>
      {loading ? (
        <p className="p-5 text-sm text-slate-500">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="p-5"><EmptyState>No orders yet. Orders are created when a buyer checks out via a product link.</EmptyState></div>
      ) : (
        <table className="w-full min-w-[720px]">
          <thead className="border-b border-slate-200 dark:border-white/10">
            <tr><th className={thCls}>Date</th><th className={thCls}>Customer</th><th className={thCls}>Amount</th><th className={thCls}>Provider</th><th className={thCls}>Status</th><th className={thCls}></th></tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                <td className={tdCls}>{new Date(o.created_at).toLocaleDateString()}</td>
                <td className={tdCls}>{o.customer_email}</td>
                <td className={tdCls}>{formatPrice(o.amount_cents, o.currency)}</td>
                <td className={tdCls}>{o.provider ?? "—"}</td>
                <td className={tdCls}><StatusPill value={o.status} /></td>
                <td className={tdCls + " text-right"}>
                  {o.status === "pending" && (
                    <button className={btnGhost + " mr-2"} disabled={busyId === o.id} onClick={() => void setStatus(o.id, "paid")}>Mark paid</button>
                  )}
                  {o.status === "paid" && (
                    <button className={btnGhost + " mr-2"} disabled={busyId === o.id} onClick={() => void setStatus(o.id, "refunded")}>Refund</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
