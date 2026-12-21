import { useEffect, useState } from "react";
import { blogPosts, type BlogPost as StaticBlogPost } from "../data/blogPosts";
import { listPublishedBlogPosts, getPublishedBlogPostBySlug } from "./cms";
import type { BlogPost as CmsBlogPost } from "./cms-types";
import { fetchUnsplashImage, getUnsplashQueryForTopic } from "../utils/unsplashService";

const author = {
  name: "Sourav Suvra",
  avatar: "/images/sourav.png",
};

function cmsIdToNumber(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return -(Math.abs(h) % 1_000_000) - 1;
}

export function cmsToStaticPost(p: CmsBlogPost): StaticBlogPost {
  const hasCover = typeof p.cover_image === "string" && p.cover_image.length > 0;
  return {
    id: cmsIdToNumber(p.id),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    coverImage: hasCover
      ? (p.cover_image as string)
      : () => fetchUnsplashImage(getUnsplashQueryForTopic(p.title)),
    readTime: p.read_time,
    publishedDate: (p.published_at ?? p.created_at).slice(0, 10),
    author,
    categories: p.categories.length ? p.categories : ["Technology"],
    tags: p.tags,
    isFeatured: false,
  };
}

export function useMergedBlogPosts(): StaticBlogPost[] {
  const [posts, setPosts] = useState<StaticBlogPost[]>(blogPosts);

  useEffect(() => {
    let cancelled = false;
    void listPublishedBlogPosts().then((cms) => {
      if (cancelled || cms.length === 0) return;
      const staticSlugs = new Set(blogPosts.map((p) => p.slug));
      const merged = [
        ...blogPosts,
        ...cms.filter((p) => !staticSlugs.has(p.slug)).map(cmsToStaticPost),
      ].sort(
        (a, b) =>
          new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime(),
      );
      setPosts(merged);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return posts;
}

export function useCmsPostBySlug(slug: string | undefined) {
  const [post, setPost] = useState<CmsBlogPost | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setChecked(false);
    setPost(null);
    void getPublishedBlogPostBySlug(slug).then((p) => {
      if (cancelled) return;
      setPost(p);
      setChecked(true);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { post, checked };
}
