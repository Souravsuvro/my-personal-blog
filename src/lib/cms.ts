import { getSupabase, isSupabaseConfigured } from "./supabase";
import type {
  Backlink,
  BlogPost,
  Client,
  ContentBlock,
  GrowthLead,
  Order,
  Product,
  Review,
  SwotAnalysis,
} from "./cms-types";

/**
 * CMS data access. Public reads only return published rows (enforced by RLS).
 * All helpers return [] / null when Supabase is not configured so pages can
 * fall back to static content.
 */

export async function listPublishedProducts(): Promise<Product[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) {
    console.warn("cms: listPublishedProducts", error.message);
    return [];
  }
  return (data as Product[]) ?? [];
}

export async function listPublishedReviews(): Promise<Review[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("reviews")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) {
    console.warn("cms: listPublishedReviews", error.message);
    return [];
  }
  return (data as Review[]) ?? [];
}

export async function listPublishedClients(): Promise<Client[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("clients")
    .select("*")
    .eq("published", true)
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (error) {
    console.warn("cms: listPublishedClients", error.message);
    return [];
  }
  return (data as Client[]) ?? [];
}

export async function listPublishedContentBlocks(
  placement?: ContentBlock["placement"],
): Promise<ContentBlock[]> {
  const sb = getSupabase();
  if (!sb) return [];
  let query = sb
    .from("content_blocks")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  if (placement) query = query.eq("placement", placement);
  const { data, error } = await query;
  if (error) {
    console.warn("cms: listPublishedContentBlocks", error.message);
    return [];
  }
  return (data as ContentBlock[]) ?? [];
}

export async function getPublishedProduct(id: string): Promise<Product | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();
  if (error) {
    console.warn("cms: getPublishedProduct", error.message);
    return null;
  }
  return (data as Product) ?? null;
}

export async function recordOrder(input: {
  product_id?: string | null;
  customer_email: string;
  amount_cents: number;
  currency?: string;
  provider?: string;
  provider_ref?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const sb = getSupabase();
  if (!sb) return { ok: false, error: "supabase_not_configured" };
  const { error } = await sb.from("orders").insert({
    product_id: input.product_id ?? null,
    customer_email: input.customer_email,
    amount_cents: input.amount_cents,
    currency: input.currency ?? "USD",
    provider: input.provider ?? null,
    provider_ref: input.provider_ref ?? null,
    status: "pending",
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

/** Published CMS blog posts — public reads are RLS-limited to status='published'. */
export async function listPublishedBlogPosts(): Promise<BlogPost[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("blog_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) {
    console.warn("cms: listPublishedBlogPosts", error.message);
    return [];
  }
  return (data as BlogPost[]) ?? [];
}

export async function getPublishedBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) {
    console.warn("cms: getPublishedBlogPostBySlug", error.message);
    return null;
  }
  return (data as BlogPost) ?? null;
}

export { isSupabaseConfigured };
export type { Backlink, BlogPost, GrowthLead, Order, SwotAnalysis };
