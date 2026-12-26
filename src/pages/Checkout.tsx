import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ContentPage from "../components/ContentPage";
import { getPublishedProduct, isSupabaseConfigured, recordOrder } from "../lib/cms";
import type { Product } from "../lib/cms-types";
import { formatPrice } from "../lib/cms-types";
import { PROFILE } from "../data/siteLinks";
import { btnGhost, btnPrimary, cardCls, inputCls } from "./admin/ui";

type Stage = "loading" | "form" | "done" | "error";

const Checkout: React.FC = () => {
  const [params] = useSearchParams();
  const productId = params.get("product") ?? "";
  const [product, setProduct] = useState<Product | null>(null);
  const [stage, setStage] = useState<Stage>("loading");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void getPublishedProduct(productId).then((p) => {
      if (cancelled) return;
      setProduct(p);
      setStage(p ? "form" : "error");
      if (!p) setError("Product not found or not published.");
    });
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setBusy(true);
    setError("");

    if (product.checkout_url) {
      window.location.href = product.checkout_url;
      return;
    }

    const result = await recordOrder({
      product_id: product.id,
      customer_email: email.trim(),
      amount_cents: product.price_cents,
      currency: product.currency,
      provider: "manual",
    });
    setBusy(false);

    if (result.ok || !isSupabaseConfigured) {
      // Supabase not configured → still show the manual flow; the owner
      // follows up by email.
      setStage("done");
    } else {
      setError(result.error ?? "Could not record the order.");
      setStage("error");
    }
  };

  const mailto = product
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Order: ${product.title}`)}&body=${encodeURIComponent(
        `Hi, I'd like to order "${product.title}" (${formatPrice(product.price_cents, product.currency)}).\nName: ${name}\nEmail: ${email}`,
      )}`
    : "#";

  return (
    <ContentPage
      title="Checkout"
      path="/checkout"
      description="Complete your order for a digital product or service."
    >
      {stage === "loading" && <p className="text-sm text-slate-500">Loading product…</p>}

      {stage === "error" && (
        <div className={cardCls}>
          <p className="text-sm text-red-600 dark:text-red-400">{error || "Something went wrong."}</p>
          <Link to="/products" className="mt-3 inline-block text-sm font-medium text-indigo-600 dark:text-indigo-300">
            ← Back to products
          </Link>
        </div>
      )}

      {stage === "form" && product && (
        <div className="grid gap-8 md:grid-cols-2">
          <div className={cardCls}>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{product.title}</h2>
            <p className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-300">
              {product.kind === "free" ? "Free" : formatPrice(product.price_cents, product.currency)}
            </p>
            {product.description && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {product.description}
              </p>
            )}
          </div>

          <form onSubmit={placeOrder} className={cardCls + " space-y-4"}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Your details
            </h3>
            <input
              className={inputCls}
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              className={inputCls}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
            <button type="submit" disabled={busy} className={btnPrimary + " w-full"}>
              {busy
                ? "Processing…"
                : product.checkout_url
                  ? "Continue to secure checkout"
                  : `Place order — ${product.kind === "free" ? "Free" : formatPrice(product.price_cents, product.currency)}`}
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {product.checkout_url
                ? "You'll be redirected to the secure payment page."
                : "After ordering, payment instructions (bKash / bank transfer / invoice) will be sent to your email."}
            </p>
          </form>
        </div>
      )}

      {stage === "done" && product && (
        <div className={cardCls + " text-center"}>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Order received</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Thanks{name ? `, ${name}` : ""}! Your order for <strong>{product.title}</strong> is
            logged. Payment/delivery instructions will be sent to{" "}
            <strong>{email}</strong>.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href={mailto} className={btnPrimary}>
              Email me the details
            </a>
            <Link to="/products" className={btnGhost}>
              Back to products
            </Link>
          </div>
        </div>
      )}
    </ContentPage>
  );
};

export default Checkout;
