/** Row types mirroring supabase/schema.sql */

export type ProductKind = "digital" | "service" | "free";
export type ProductStatus = "draft" | "published" | "archived";
export type ReviewPlatform = "google" | "upwork" | "direct" | "other";
export type ContentPlacement = "home" | "footer" | "global";
export type OrderStatus = "pending" | "paid" | "refunded" | "cancelled";

export interface Product {
  id: string;
  title: string;
  description: string;
  price_cents: number;
  currency: string;
  kind: ProductKind;
  checkout_url: string | null;
  image_url: string | null;
  featured: boolean;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  name: string;
  company: string | null;
  role: string | null;
  avatar_url: string | null;
  quote: string;
  platform: ReviewPlatform;
  project: string | null;
  sort_order: number;
  published: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  client_name: string;
  platform: ReviewPlatform;
  rating: number;
  title: string | null;
  body: string;
  project: string | null;
  source_url: string | null;
  published: boolean;
  created_at: string;
}

export interface ContentBlock {
  id: string;
  key: string;
  placement: ContentPlacement;
  heading: string;
  body: string;
  cta_label: string | null;
  cta_url: string | null;
  published: boolean;
  sort_order: number;
  updated_at: string;
}

export interface Order {
  id: string;
  product_id: string | null;
  customer_email: string;
  amount_cents: number;
  currency: string;
  status: OrderStatus;
  provider: string | null;
  provider_ref: string | null;
  created_at: string;
}

export type BlogPostStatus = "draft" | "approved" | "published" | "archived";
export type BacklinkStatus = "prospect" | "contacted" | "negotiating" | "live" | "lost";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content_html: string;
  cover_image: string | null;
  categories: string[];
  tags: string[];
  status: BlogPostStatus;
  read_time: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Backlink {
  id: string;
  domain: string;
  page_url: string | null;
  anchor_text: string | null;
  target_url: string;
  status: BacklinkStatus;
  domain_rating: number | null;
  contact_email: string | null;
  contact_name: string | null;
  notes: string;
  last_contact_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SwotAnalysis {
  id: string;
  business_name: string;
  business_type: string;
  description: string;
  location: string;
  stage: string;
  goals: string;
  result: Record<string, unknown>;
  contact_email: string | null;
  created_at: string;
}

export interface GrowthLead {
  id: string;
  email: string;
  source: string;
  payload: Record<string, unknown>;
  created_at: string;
}

export function formatPrice(cents: number, currency = "USD"): string {
  if (cents === 0) return "Free";
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
    }).format(cents / 100);
  } catch {
    return `${(cents / 100).toFixed(2)} ${currency}`;
  }
}
