import React, { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabase, isSupabaseConfigured } from "../lib/supabase";
import SEO from "../components/SEO";
import {
  AdminClients,
  AdminContent,
  AdminOrders,
  AdminProducts,
  AdminReviews,
} from "./admin/sections";
import {
  AdminBacklinks,
  AdminBlogPosts,
  AdminLeads,
  AdminSwot,
} from "./admin/extra";
import { btnGhost, btnPrimary, cardCls, inputCls } from "./admin/ui";

type Tab =
  | "products"
  | "reviews"
  | "clients"
  | "content"
  | "orders"
  | "blog"
  | "backlinks"
  | "swot"
  | "leads";

const TABS: { id: Tab; label: string }[] = [
  { id: "products", label: "Products" },
  { id: "reviews", label: "Reviews" },
  { id: "clients", label: "Clients" },
  { id: "content", label: "Content" },
  { id: "blog", label: "Blog" },
  { id: "backlinks", label: "Backlinks" },
  { id: "swot", label: "SWOT" },
  { id: "leads", label: "Leads" },
  { id: "orders", label: "Orders" },
];

const Admin: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("products");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      setChecking(false);
      return;
    }
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !session) {
      setIsAdmin(false);
      return;
    }
    sb.from("admins")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle()
      .then(({ data }) => setIsAdmin(Boolean(data)));
  }, [session]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    setBusy(true);
    setAuthError(null);
    const { error } = await sb.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setAuthError(error.message);
  };

  const signOut = async () => {
    await getSupabase()?.auth.signOut();
    setIsAdmin(false);
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 pb-24 pt-28">
      <SEO
        title="Admin | Sourav Sarker Suvra"
        description="Portfolio CMS admin"
        url="/admin"
        noindex
      />
      <div className="mb-8 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">CMS Admin</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Products, reviews, clients, content blocks, and orders.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/studio/dashboard.html"
            className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            title="Suvra Studio dashboard"
          >
            Studio ↗
          </a>
          {session && (
            <button className={btnGhost} onClick={() => void signOut()}>
              Sign out
            </button>
          )}
        </div>
      </div>

      {!isSupabaseConfigured ? (
        <div className={cardCls}>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Supabase not configured</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>, then run{" "}
            <code>supabase/schema.sql</code> in your Supabase project.
          </p>
        </div>
      ) : checking ? (
        <p className="text-sm text-slate-500">Loading…</p>
      ) : !session ? (
        <form onSubmit={signIn} className={`${cardCls} mx-auto max-w-sm space-y-4`}>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Admin sign in</h2>
          <input
            className={inputCls}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className={inputCls}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {authError && <p className="text-sm text-red-600 dark:text-red-400">{authError}</p>}
          <button type="submit" disabled={busy} className={btnPrimary + " w-full"}>
            Sign in
          </button>
        </form>
      ) : !isAdmin ? (
        <div className={cardCls}>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Signed in as {session.user.email}, but this account is not in the <code>admins</code> table.
            Add your user id via Supabase SQL:{" "}
            <code>insert into public.admins (user_id) values ('{session.user.id}');</code>
          </p>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={
                  tab === t.id
                    ? "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white"
                    : "rounded-full border border-slate-300 px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50 dark:border-gray-700 dark:text-slate-300 dark:hover:bg-gray-800"
                }
              >
                {t.label}
              </button>
            ))}
          </div>
          {message && (
            <p
              className={`mb-4 rounded-lg px-3 py-2 text-sm ${
                message.startsWith("Error") || message.includes("failed")
                  ? "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300"
                  : "bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-300"
              }`}
            >
              {message}
            </p>
          )}
          {tab === "products" && <AdminProducts onMessage={setMessage} />}
          {tab === "reviews" && <AdminReviews onMessage={setMessage} />}
          {tab === "clients" && <AdminClients onMessage={setMessage} />}
          {tab === "content" && <AdminContent onMessage={setMessage} />}
          {tab === "blog" && <AdminBlogPosts onMessage={setMessage} />}
          {tab === "backlinks" && <AdminBacklinks onMessage={setMessage} />}
          {tab === "swot" && <AdminSwot onMessage={setMessage} />}
          {tab === "leads" && <AdminLeads onMessage={setMessage} />}
          {tab === "orders" && <AdminOrders onMessage={setMessage} />}
        </>
      )}
    </div>
  );
};

export default Admin;
