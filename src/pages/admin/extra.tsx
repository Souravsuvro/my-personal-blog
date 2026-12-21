import React, { useMemo, useState } from "react";
import type {
  Backlink,
  BlogPost,
  GrowthLead,
  SwotAnalysis,
} from "../../lib/cms-types";
import {
  deleteRow,
  saveRow,
  tdCls,
  thCls,
  useTable,
} from "./sections";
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

const AREAS = [
  "technology",
  "software engineering",
  "digital marketing",
  "UX/UI design",
  "ads design",
  "AI models",
];

/* ---------------- Blog posts ---------------- */

const emptyPost = {
  title: "",
  slug: "",
  excerpt: "",
  content_html: "",
  categories: "",
  tags: "",
  read_time: 5,
  status: "draft" as BlogPost["status"],
  cover_image: "",
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function AdminBlogPosts({ onMessage }: CrudProps) {
  const { rows, loading, reload } = useTable<BlogPost>("blog_posts");
  const [form, setForm] = useState(emptyPost);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [genTopic, setGenTopic] = useState("");
  const [genArea, setGenArea] = useState(AREAS[0]);
  const [genBusy, setGenBusy] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  const filtered = useMemo(
    () => (filter === "all" ? rows : rows.filter((r) => r.status === filter)),
    [rows, filter],
  );

  const edit = (p: BlogPost) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content_html: p.content_html,
      categories: p.categories.join(", "),
      tags: p.tags.join(", "),
      read_time: p.read_time,
      status: p.status,
      cover_image: p.cover_image ?? "",
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const err = await saveRow("blog_posts", {
      ...(editingId ? { id: editingId } : {}),
      title: form.title.trim(),
      slug: form.slug.trim() || slugify(form.title),
      excerpt: form.excerpt,
      content_html: form.content_html,
      categories: form.categories.split(",").map((s) => s.trim()).filter(Boolean),
      tags: form.tags.split(",").map((s) => s.trim()).filter(Boolean),
      read_time: Number(form.read_time) || 5,
      status: form.status,
      cover_image: form.cover_image || null,
      published_at:
        form.status === "published" ? new Date().toISOString() : null,
    });
    setBusy(false);
    onMessage(err);
    if (!err) {
      setForm(emptyPost);
      setEditingId(null);
      void reload();
    }
  };

  const setStatus = async (p: BlogPost, status: BlogPost["status"]) => {
    const err = await saveRow("blog_posts", {
      id: p.id,
      status,
      published_at: status === "published" ? new Date().toISOString() : p.published_at,
    });
    onMessage(err);
    if (!err) void reload();
  };

  const generate = async () => {
    if (!genTopic.trim() && !genArea) return;
    setGenBusy(true);
    onMessage(null);
    try {
      const res = await fetch("/api/generate-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: genTopic, area: genArea }),
      });
      const data = (await res.json()) as { post?: Record<string, unknown>; error?: string };
      if (!res.ok || !data.post) throw new Error(data.error ?? "Generation failed");
      const p = data.post;
      const err = await saveRow("blog_posts", {
        title: String(p.title ?? ""),
        slug: String(p.slug ?? "") || slugify(String(p.title ?? "untitled")),
        excerpt: String(p.excerpt ?? ""),
        content_html: String(p.content_html ?? ""),
        categories: Array.isArray(p.categories) ? p.categories : [],
        tags: Array.isArray(p.tags) ? p.tags : [],
        read_time: Number(p.read_time) || 5,
        status: "draft",
      });
      onMessage(err ?? "Draft generated — review then approve/publish.");
      if (!err) {
        setGenTopic("");
        void reload();
      }
    } catch (e) {
      onMessage(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setGenBusy(false);
    }
  };

  const remove = async (id: string) => {
    const err = await deleteRow("blog_posts", id);
    onMessage(err);
    if (!err) void reload();
  };

  return (
    <div className="space-y-6">
      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
          Generate a draft with AI
        </h3>
        <div className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
          <Field label="Topic (optional if area chosen)">
            <input
              className={inputCls}
              placeholder="e.g. Programmatic SEO for SaaS blogs"
              value={genTopic}
              onChange={(e) => setGenTopic(e.target.value)}
            />
          </Field>
          <Field label="Interest area">
            <select className={inputCls} value={genArea} onChange={(e) => setGenArea(e.target.value)}>
              {AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </Field>
          <div className="flex items-end">
            <button
              type="button"
              className={btnPrimary}
              disabled={genBusy || (!genTopic.trim() && !genArea)}
              onClick={() => void generate()}
            >
              {genBusy ? "Generating…" : "Generate draft"}
            </button>
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Drafts land in the table below as <code>draft</code> — review, edit, then approve or publish.
        </p>
      </div>

      <form onSubmit={submit} className={cardCls}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
          {editingId ? "Edit post" : "New post"}
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Title">
            <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </Field>
          <Field label="Slug">
            <input className={inputCls} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto from title" />
          </Field>
          <Field label="Excerpt">
            <input className={inputCls} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
          </Field>
          <Field label="Cover image URL">
            <input className={inputCls} type="url" value={form.cover_image} onChange={(e) => setForm({ ...form, cover_image: e.target.value })} placeholder="https://" />
          </Field>
          <Field label="Categories (comma-separated)">
            <input className={inputCls} value={form.categories} onChange={(e) => setForm({ ...form, categories: e.target.value })} />
          </Field>
          <Field label="Tags (comma-separated)">
            <input className={inputCls} value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          </Field>
          <Field label="Read time (minutes)">
            <input className={inputCls} type="number" min="1" max="60" value={form.read_time} onChange={(e) => setForm({ ...form, read_time: Number(e.target.value) })} />
          </Field>
          <Field label="Status">
            <select className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as BlogPost["status"] })}>
              <option value="draft">Draft</option>
              <option value="approved">Approved</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </Field>
          <Field label="Content (HTML)" className="md:col-span-2">
            <textarea className={inputCls} rows={14} value={form.content_html} onChange={(e) => setForm({ ...form, content_html: e.target.value })} />
          </Field>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{editingId ? "Save changes" : "Create post"}</button>
          {editingId && (
            <button type="button" className={btnGhost} onClick={() => { setEditingId(null); setForm(emptyPost); }}>Cancel</button>
          )}
        </div>
      </form>

      <div className="flex flex-wrap gap-2">
        {["all", "draft", "approved", "published", "archived"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={
              filter === s
                ? "rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white"
                : "rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-gray-700 dark:text-slate-300"
            }
          >
            {s}
          </button>
        ))}
      </div>

      <div className={cardCls + " overflow-x-auto p-0"}>
        {loading ? (
          <p className="p-5 text-sm text-slate-500">Loading…</p>
        ) : filtered.length === 0 ? (
          <div className="p-5"><EmptyState>No posts{filter !== "all" ? ` with status "${filter}"` : ""} yet.</EmptyState></div>
        ) : (
          <table className="w-full min-w-[720px]">
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr><th className={thCls}>Title</th><th className={thCls}>Status</th><th className={thCls}>Date</th><th className={thCls}></th></tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                  <td className={tdCls}>
                    <div className="font-medium text-slate-900 dark:text-white">{p.title}</div>
                    <div className="text-xs text-slate-500">/{p.slug} · {p.read_time} min · {p.categories.join(", ")}</div>
                  </td>
                  <td className={tdCls}><StatusPill value={p.status} /></td>
                  <td className={tdCls}>{(p.published_at ?? p.created_at).slice(0, 10)}</td>
                  <td className={tdCls + " text-right whitespace-nowrap"}>
                    {p.status === "draft" && (
                      <button className={btnGhost + " mr-1"} onClick={() => void setStatus(p, "approved")}>Approve</button>
                    )}
                    {p.status === "approved" && (
                      <button className={btnPrimary + " mr-1"} onClick={() => void setStatus(p, "published")}>Publish</button>
                    )}
                    {p.status === "published" && (
                      <a className={btnGhost + " mr-1 inline-block"} href={`/blog/${p.slug}`} target="_blank" rel="noreferrer">View</a>
                    )}
                    <button className={btnGhost + " mr-1"} onClick={() => edit(p)}>Edit</button>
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

/* ---------------- Backlinks ---------------- */

const emptyBacklink = {
  domain: "",
  page_url: "",
  anchor_text: "",
  target_url: "",
  status: "prospect" as Backlink["status"],
  domain_rating: "",
  contact_email: "",
  contact_name: "",
  notes: "",
};

export function AdminBacklinks({ onMessage }: CrudProps) {
  const { rows, loading, reload } = useTable<Backlink>("backlinks");
  const [form, setForm] = useState(emptyBacklink);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const stats = useMemo(() => {
    const live = rows.filter((r) => r.status === "live").length;
    const pipeline = rows.filter((r) => ["prospect", "contacted", "negotiating"].includes(r.status)).length;
    const domains = new Set(rows.filter((r) => r.status === "live").map((r) => r.domain)).size;
    return { live, pipeline, domains, total: rows.length };
  }, [rows]);

  const edit = (b: Backlink) => {
    setEditingId(b.id);
    setForm({
      domain: b.domain,
      page_url: b.page_url ?? "",
      anchor_text: b.anchor_text ?? "",
      target_url: b.target_url,
      status: b.status,
      domain_rating: b.domain_rating != null ? String(b.domain_rating) : "",
      contact_email: b.contact_email ?? "",
      contact_name: b.contact_name ?? "",
      notes: b.notes,
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const err = await saveRow("backlinks", {
      ...(editingId ? { id: editingId } : {}),
      domain: form.domain.trim(),
      page_url: form.page_url || null,
      anchor_text: form.anchor_text || null,
      target_url: form.target_url || `https://${form.domain.trim()}`,
      status: form.status,
      domain_rating: form.domain_rating ? Number(form.domain_rating) : null,
      contact_email: form.contact_email || null,
      contact_name: form.contact_name || null,
      notes: form.notes,
      last_contact_at: form.status === "contacted" || form.status === "negotiating" ? new Date().toISOString() : null,
    });
    setBusy(false);
    onMessage(err);
    if (!err) {
      setForm(emptyBacklink);
      setEditingId(null);
      void reload();
    }
  };

  const remove = async (id: string) => {
    const err = await deleteRow("backlinks", id);
    onMessage(err);
    if (!err) void reload();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Live links", stats.live],
          ["Referring domains", stats.domains],
          ["In pipeline", stats.pipeline],
          ["Total tracked", stats.total],
        ].map(([label, val]) => (
          <div key={label as string} className={cardCls + " p-4"}>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{val}</p>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className={cardCls}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
          {editingId ? "Edit backlink" : "New backlink / prospect"}
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Domain">
            <input className={inputCls} value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })} placeholder="example.com" required />
          </Field>
          <Field label="Page URL">
            <input className={inputCls} type="url" value={form.page_url} onChange={(e) => setForm({ ...form, page_url: e.target.value })} placeholder="https://" />
          </Field>
          <Field label="Anchor text">
            <input className={inputCls} value={form.anchor_text} onChange={(e) => setForm({ ...form, anchor_text: e.target.value })} />
          </Field>
          <Field label="Target URL on your site">
            <input className={inputCls} type="url" value={form.target_url} onChange={(e) => setForm({ ...form, target_url: e.target.value })} placeholder="https://" />
          </Field>
          <Field label="Status">
            <select className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Backlink["status"] })}>
              <option value="prospect">Prospect</option>
              <option value="contacted">Contacted</option>
              <option value="negotiating">Negotiating</option>
              <option value="live">Live</option>
              <option value="lost">Lost</option>
            </select>
          </Field>
          <Field label="Domain rating (est.)">
            <input className={inputCls} type="number" min="0" max="100" value={form.domain_rating} onChange={(e) => setForm({ ...form, domain_rating: e.target.value })} />
          </Field>
          <Field label="Contact name">
            <input className={inputCls} value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} />
          </Field>
          <Field label="Contact email">
            <input className={inputCls} type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} />
          </Field>
          <Field label="Notes">
            <input className={inputCls} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </Field>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={busy} className={btnPrimary}>{editingId ? "Save changes" : "Add prospect"}</button>
          {editingId && (
            <button type="button" className={btnGhost} onClick={() => { setEditingId(null); setForm(emptyBacklink); }}>Cancel</button>
          )}
        </div>
      </form>

      <div className={cardCls + " overflow-x-auto p-0"}>
        {loading ? (
          <p className="p-5 text-sm text-slate-500">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="p-5"><EmptyState>No backlinks tracked yet.</EmptyState></div>
        ) : (
          <table className="w-full min-w-[720px]">
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr><th className={thCls}>Domain</th><th className={thCls}>Anchor</th><th className={thCls}>DR</th><th className={thCls}>Status</th><th className={thCls}></th></tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                  <td className={tdCls}>
                    <div className="font-medium text-slate-900 dark:text-white">{b.domain}</div>
                    {b.contact_email && <div className="text-xs text-slate-500">{b.contact_email}</div>}
                  </td>
                  <td className={tdCls}>{b.anchor_text ?? "—"}</td>
                  <td className={tdCls}>{b.domain_rating ?? "—"}</td>
                  <td className={tdCls}><StatusPill value={b.status} /></td>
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

/* ---------------- SWOT analyses ---------------- */

export function AdminSwot({ onMessage }: CrudProps) {
  void onMessage;
  const { rows, loading } = useTable<SwotAnalysis>("swot_analyses");
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className={cardCls + " overflow-x-auto p-0"}>
      {loading ? (
        <p className="p-5 text-sm text-slate-500">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="p-5"><EmptyState>No SWOT analyses yet — they appear when visitors use /swot.</EmptyState></div>
      ) : (
        <table className="w-full min-w-[720px]">
          <thead className="border-b border-slate-200 dark:border-white/10">
            <tr><th className={thCls}>Business</th><th className={thCls}>Type / Location</th><th className={thCls}>Contact</th><th className={thCls}>Date</th><th className={thCls}></th></tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <React.Fragment key={s.id}>
                <tr className="border-b border-slate-100 dark:border-white/5">
                  <td className={tdCls}>
                    <div className="font-medium text-slate-900 dark:text-white">{s.business_name}</div>
                    <div className="text-xs text-slate-500">{s.stage}</div>
                  </td>
                  <td className={tdCls}>{s.business_type || "—"}{s.location ? ` · ${s.location}` : ""}</td>
                  <td className={tdCls}>{s.contact_email ?? "—"}</td>
                  <td className={tdCls}>{s.created_at.slice(0, 10)}</td>
                  <td className={tdCls + " text-right"}>
                    <button className={btnGhost} onClick={() => setOpen(open === s.id ? null : s.id)}>
                      {open === s.id ? "Hide" : "View"}
                    </button>
                  </td>
                </tr>
                {open === s.id && (
                  <tr className="border-b border-slate-100 dark:border-white/5">
                    <td colSpan={5} className="px-3 py-3">
                      <pre className="max-h-96 overflow-auto rounded-lg bg-slate-900 p-4 text-xs text-slate-100 dark:bg-black">
                        {JSON.stringify(s.result, null, 2)}
                      </pre>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ---------------- Growth leads ---------------- */

export function AdminLeads({ onMessage }: CrudProps) {
  void onMessage;
  const { rows, loading } = useTable<GrowthLead>("growth_leads");

  return (
    <div className={cardCls + " overflow-x-auto p-0"}>
      {loading ? (
        <p className="p-5 text-sm text-slate-500">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="p-5"><EmptyState>No leads captured yet.</EmptyState></div>
      ) : (
        <table className="w-full min-w-[560px]">
          <thead className="border-b border-slate-200 dark:border-white/10">
            <tr><th className={thCls}>Email</th><th className={thCls}>Source</th><th className={thCls}>Date</th></tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                <td className={tdCls}>{l.email}</td>
                <td className={tdCls}>{l.source || "—"}</td>
                <td className={tdCls}>{l.created_at.slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
