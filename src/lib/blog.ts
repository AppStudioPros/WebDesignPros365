import { cache } from "react";
import type { PortableTextBlock } from "sanity";
import { BLOG_POSTS, type BlogPost } from "@/data/blog-posts";
import { client } from "@/lib/sanity";

export type PublishedBlogPost = BlogPost & {
  body?: PortableTextBlock[];
  imageAlt?: string;
  publishedAt?: string;
};

type CmsPost = {
  title: string;
  slug: string;
  excerpt?: string;
  content: PortableTextBlock[];
  mainImage?: string;
  imageAlt?: string;
  publishedAt: string;
  readTime?: number;
  category?: string;
};

export const getPublishedBlogPosts = cache(async (): Promise<PublishedBlogPost[]> => {
  const posts = new Map<string, PublishedBlogPost>(BLOG_POSTS.map((post) => [post.slug, post]));
  try {
    const published = await client.withConfig({ useCdn: false, perspective: "published" }).fetch<CmsPost[]>(
      `*[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)
        && defined(publishedAt) && dateTime(publishedAt) <= dateTime(now())] {
        title, "slug": slug.current, excerpt, content,
        "mainImage": mainImage.asset->url, "imageAlt": mainImage.alt,
        publishedAt, readTime, category
      }`,
      {},
      { next: { revalidate: 60, tags: ["blog-posts"] } }
    );
    for (const post of published) {
      posts.set(post.slug, {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt || "",
        meta: post.excerpt || "",
        category: post.category || "Blog",
        date: new Date(post.publishedAt).toLocaleDateString("en-US", {
          year: "numeric", month: "long", day: "numeric", timeZone: "America/Denver",
        }),
        publishedAt: post.publishedAt,
        readTime: `${post.readTime || 5} min read`,
        mainImage: post.mainImage,
        imageAlt: post.imageAlt,
        content: "",
        body: post.content,
      });
    }
  } catch (error) {
    console.error("Unable to load published CMS blog posts", error instanceof Error ? error.message : "Unknown error");
  }
  return [...posts.values()];
});
