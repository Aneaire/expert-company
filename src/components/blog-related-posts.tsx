"use client";

import Link from "next/link";
import { Clock } from "lucide-react";

interface RelatedPost {
  slug: string;
  title: string;
  description?: string;
  readingTime?: number;
  featuredImage?: string;
}

interface BlogRelatedPostsProps {
  posts: RelatedPost[];
}

export function BlogRelatedPosts({ posts }: BlogRelatedPostsProps) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="my-16 md:my-20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">More to Read</p>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
            Related Posts
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group bg-background p-6 hover:bg-surface transition-colors duration-[var(--duration-fast)] flex flex-col"
            >
              {post.featuredImage && (
                <div className="relative h-48 overflow-hidden mb-4 -mx-6 -mt-6">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}

              <h3 className="font-display text-lg font-bold text-foreground mb-3 line-clamp-2 group-hover:text-brand transition-colors duration-[var(--duration-fast)]">
                {post.title}
              </h3>

              {post.description && (
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">
                  {post.description}
                </p>
              )}

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {post.readingTime && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readingTime} min read
                  </div>
                )}
                <span className="text-brand font-semibold">Read Post</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
